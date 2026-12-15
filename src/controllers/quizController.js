const { pool, parseJsonField } = require('../config/db');
const { decryptDynamicToken, generateDynamicBatch } = require('../services/dynamicQuizService');

function normalizeAnswer(value, questionType) {
  let s = String(value ?? '').trim().toLowerCase();
  if (questionType === 'short_answer') {
    // Support Indonesian decimal comma (e.g., "0,8" == "0.8") and collapse excess spaces
    s = s.replace(/\s+/g, '').replace(',', '.');
  } else {
    s = s.replace(/\s+/g, ' ');
  }
  return s;
}

function isAnswerMatch(userAnswer, correctAnswer, questionType) {
  const normalizedUser = normalizeAnswer(userAnswer, questionType);
  if (!normalizedUser) return false;
  // Support pipe-separated alternative valid answers if configured by CMS
  const validList = String(correctAnswer ?? '')
    .split('|')
    .map((item) => normalizeAnswer(item, questionType))
    .filter(Boolean);
  return validList.includes(normalizedUser);
}

async function generateDynamicQuiz(req, res, next) {
  try {
    const slug = String(req.body?.slug || '').trim();
    if (!slug) {
      return res.status(400).json({ error: 'Slug topik wajib diisi.' });
    }

    const limit = Math.max(1, Math.min(50, Number(req.body?.limit) || 15));
    const difficulty = ['easy', 'medium', 'hard'].includes(String(req.body?.difficulty || ''))
      ? String(req.body.difficulty)
      : null;
    const style = ['visual', 'story', 'standard'].includes(String(req.body?.style || ''))
      ? String(req.body.style)
      : null;
    const excludeBodies = Array.isArray(req.body?.exclude_bodies)
      ? req.body.exclude_bodies.map((s) => String(s)).slice(0, 100)
      : [];

    const [topicRows] = await pool.execute(
      'SELECT id, slug FROM topics WHERE slug = ? LIMIT 1',
      [slug]
    );
    if (!topicRows.length) {
      return res.status(404).json({ error: 'Topik tidak ditemukan.' });
    }
    const topicRow = topicRows[0];

    const [mappingRows] = await pool.execute(
      `SELECT DISTINCT c.id AS curriculum_id, c.code, c.name AS curriculum_name
       FROM topic_curricula tc
       JOIN curricula c ON c.id = tc.curriculum_id
       WHERE tc.topic_id = ?
       ORDER BY c.id ASC`,
      [topicRow.id]
    );

    const curriculaMap = new Map();
    for (const m of mappingRows) {
      curriculaMap.set(m.curriculum_id, {
        id: m.curriculum_id,
        code: m.code,
        name: m.curriculum_name,
      });
    }

    const dynamicQuestions = generateDynamicBatch({
      topicId: topicRow.id,
      topicSlug: topicRow.slug,
      curriculaMap,
      limit,
      difficulty,
      style,
      excludeBodies,
    });

    if (dynamicQuestions && dynamicQuestions.length > 0) {
      return res.json({ questions: dynamicQuestions, is_dynamic: true });
    }

    // Fallback untuk topik kustom buatan Admin CMS
    const filterClauses = [];
    const filterParams = [topicRow.id];
    if (difficulty) {
      filterClauses.push('q.difficulty = ?');
      filterParams.push(difficulty);
    }
    if (style) {
      filterClauses.push('q.question_style = ?');
      filterParams.push(style);
    }
    const filterWhere = filterClauses.length ? `AND ${filterClauses.join(' AND ')}` : '';

    const [rows] = await pool.query(
      `SELECT q.id, q.topic_id, q.curriculum_id, q.difficulty, q.question_type, q.question_style,
              q.body_md, q.options_json, q.hints_json,
              c.code AS curriculum_code, c.name AS curriculum_name
       FROM questions q
       JOIN curricula c ON c.id = q.curriculum_id
       WHERE q.topic_id = ? ${filterWhere}
       ORDER BY RAND()
       LIMIT ${limit}`,
      filterParams
    );

    const fallbackQuestions = rows.map((q) => ({
      id: q.id,
      topic_id: q.topic_id,
      curriculum_id: q.curriculum_id,
      curriculum_code: q.curriculum_code,
      curriculum_name: q.curriculum_name,
      difficulty: q.difficulty,
      question_type: q.question_type,
      question_style: q.question_style || 'standard',
      body_md: q.body_md,
      options: parseJsonField(q.options_json) || [],
      hints: parseJsonField(q.hints_json) || [],
      last_attempt: null,
    }));

    return res.json({ questions: fallbackQuestions, is_dynamic: false });
  } catch (err) {
    return next(err);
  }
}

async function resolveDynamicQuestionRow(payload) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [existing] = await conn.execute(
      'SELECT id, question_type, correct_answer FROM questions WHERE topic_id = ? AND body_md = ? LIMIT 1',
      [payload.topic_id, payload.body_md]
    );

    let resolvedId;
    if (existing.length) {
      resolvedId = existing[0].id;
    } else {
      const [ins] = await conn.execute(
        `INSERT INTO questions
         (topic_id, curriculum_id, difficulty, question_type, question_style, body_md, options_json, correct_answer, hints_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          payload.topic_id,
          payload.curriculum_id,
          payload.difficulty,
          payload.question_type,
          payload.question_style || 'standard',
          payload.body_md,
          payload.question_type === 'mcq' ? JSON.stringify(payload.options || []) : null,
          String(payload.correct_answer),
          JSON.stringify(payload.hints || []),
        ]
      );
      resolvedId = ins.insertId;

      await conn.execute(
        `INSERT INTO question_solutions (question_id, method_type, steps_md, estimated_seconds)
         VALUES (?, 'standard', ?, ?), (?, 'trick', ?, ?)`,
        [
          resolvedId,
          payload.standard_md || '',
          payload.standard_sec || 40,
          resolvedId,
          payload.trick_md || '',
          payload.trick_sec || 10,
        ]
      );
    }

    await conn.commit();
    return resolvedId;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function submitQuizAnswer(req, res, next) {
  try {
    const dynamicToken = req.body?.dynamic_token ? String(req.body.dynamic_token).trim() : null;
    const rawQuestionId = Number(req.body?.question_id || 0);
    const userAnswer = String(req.body?.user_answer ?? '').trim();
    const timeSpentSec = Math.max(0, Math.min(36000, Math.round(Number(req.body?.time_spent_sec || 0))));

    if ((!dynamicToken && rawQuestionId <= 0) || !userAnswer) {
      return res.status(400).json({ error: 'Identitas soal dan user_answer wajib diisi.' });
    }

    let questionId;
    let questionType;
    let correctAnswer;

    if (dynamicToken) {
      const payload = decryptDynamicToken(dynamicToken);
      questionType = payload.question_type;
      correctAnswer = String(payload.correct_answer);
      questionId = await resolveDynamicQuestionRow(payload);
    } else {
      const [questionRows] = await pool.execute(
        `SELECT id, topic_id, question_type, correct_answer
         FROM questions
         WHERE id = ?
         LIMIT 1`,
        [rawQuestionId]
      );

      if (!questionRows.length) {
        return res.status(404).json({ error: 'Soal tidak ditemukan.' });
      }
      questionId = questionRows[0].id;
      questionType = questionRows[0].question_type;
      correctAnswer = questionRows[0].correct_answer;
    }

    const isCorrect = isAnswerMatch(userAnswer, correctAnswer, questionType);

    await pool.execute(
      `INSERT INTO user_attempts (user_id, question_id, user_answer, is_correct, time_spent_sec)
       VALUES (?, ?, ?, ?, ?)`,
      [req.user.id, questionId, userAnswer, isCorrect ? 1 : 0, timeSpentSec]
    );

    const [solutionRows] = await pool.execute(
      `SELECT id, method_type, steps_md, estimated_seconds
       FROM question_solutions
       WHERE question_id = ?`,
      [questionId]
    );

    const standard = solutionRows.find((s) => s.method_type === 'standard') || null;
    const trick = solutionRows.find((s) => s.method_type === 'trick') || null;

    return res.json({
      question_id: questionId,
      is_correct: isCorrect,
      user_answer: userAnswer,
      correct_answer: correctAnswer,
      time_spent_sec: timeSpentSec,
      solutions: {
        standard,
        trick,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function getErrorBank(req, res, next) {
  try {
    const includeResolved = String(req.query.includeResolved || 'false') === 'true';

    // Never expose correct_answer before the student retries & submits!
    const [rows] = await pool.execute(
      `SELECT q.id AS question_id, q.topic_id, q.curriculum_id, q.difficulty, q.question_type,
              q.body_md, q.options_json, q.hints_json,
              t.title AS topic_title, t.slug AS topic_slug,
              c.code AS curriculum_code, c.name AS curriculum_name,
              MIN(g.level) AS level,
              MIN(g.grade_number) AS grade_number,
              agg.wrong_count,
              agg.total_attempts,
              agg.latest_correct,
              latest_ua.user_answer AS last_user_answer,
              latest_ua.created_at AS last_attempted_at
       FROM (
         SELECT ua.question_id,
                COUNT(*) AS total_attempts,
                SUM(CASE WHEN ua.is_correct = 0 THEN 1 ELSE 0 END) AS wrong_count,
                CAST(SUBSTRING_INDEX(GROUP_CONCAT(ua.is_correct ORDER BY ua.created_at DESC, ua.id DESC), ',', 1) AS UNSIGNED) AS latest_correct,
                CAST(SUBSTRING_INDEX(GROUP_CONCAT(ua.id ORDER BY ua.created_at DESC, ua.id DESC), ',', 1) AS UNSIGNED) AS latest_attempt_id
         FROM user_attempts ua
         WHERE ua.user_id = ?
         GROUP BY ua.question_id
         HAVING wrong_count > 0
       ) AS agg
       JOIN user_attempts latest_ua ON latest_ua.id = agg.latest_attempt_id
       JOIN questions q ON q.id = agg.question_id
       JOIN topics t ON t.id = q.topic_id
       JOIN curricula c ON c.id = q.curriculum_id
       LEFT JOIN topic_curricula tc ON tc.topic_id = t.id
       LEFT JOIN grades g ON g.id = tc.grade_id
       GROUP BY q.id, q.topic_id, q.curriculum_id, q.difficulty, q.question_type,
                q.body_md, q.options_json, q.hints_json, t.title, t.slug,
                c.code, c.name, agg.wrong_count, agg.total_attempts,
                agg.latest_correct, latest_ua.user_answer, latest_ua.created_at
       ORDER BY agg.latest_correct ASC, latest_ua.created_at DESC`,
      [req.user.id]
    );

    const mapped = rows.map((r) => ({
      question_id: r.question_id,
      topic_id: r.topic_id,
      topic_title: r.topic_title,
      topic_slug: r.topic_slug,
      curriculum_code: r.curriculum_code,
      curriculum_name: r.curriculum_name,
      level: r.level || 'SMP',
      grade_number: r.grade_number || 7,
      difficulty: r.difficulty,
      question_type: r.question_type,
      body_md: r.body_md,
      options: parseJsonField(r.options_json) || [],
      hints: parseJsonField(r.hints_json) || [],
      wrong_count: Number(r.wrong_count),
      total_attempts: Number(r.total_attempts),
      is_resolved: Boolean(r.latest_correct),
      last_user_answer: r.last_user_answer,
      last_attempted_at: r.last_attempted_at,
    }));

    const unresolvedCount = mapped.filter((item) => !item.is_resolved).length;
    const resolvedCount = mapped.filter((item) => item.is_resolved).length;
    const errors = includeResolved ? mapped : mapped.filter((item) => !item.is_resolved);

    return res.json({
      errors,
      unresolved_count: unresolvedCount,
      resolved_count: resolvedCount,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  generateDynamicQuiz,
  submitQuizAnswer,
  getErrorBank,
};
