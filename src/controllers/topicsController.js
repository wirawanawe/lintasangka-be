const { pool, parseJsonField } = require('../config/db');
const { generateDynamicBatch } = require('../services/dynamicQuizService');

async function listTopics(req, res, next) {
  try {
    const level = req.query.level ? String(req.query.level).toUpperCase() : null;
    const gradeId = req.query.gradeId ? Number(req.query.gradeId) : null;
    const subjectSlug = req.query.subjectSlug ? String(req.query.subjectSlug).trim() : null;
    const search = req.query.search ? String(req.query.search).trim() : null;
    const curriculaParam = req.query.curricula ? String(req.query.curricula).trim() : '';
    const curriculumCodes = curriculaParam
      ? curriculaParam.split(',').map((c) => c.trim().toUpperCase()).filter(Boolean)
      : [];

    const whereClauses = [];
    const params = [];

    if (level && ['SD', 'SMP', 'SMA'].includes(level)) {
      whereClauses.push(
        `EXISTS (
          SELECT 1 FROM topic_curricula tc2
          JOIN grades g2 ON g2.id = tc2.grade_id
          WHERE tc2.topic_id = t.id AND g2.level = ?
        )`
      );
      params.push(level);
    }

    if (gradeId && Number.isInteger(gradeId) && gradeId > 0) {
      whereClauses.push(
        `EXISTS (
          SELECT 1 FROM topic_curricula tc2
          WHERE tc2.topic_id = t.id AND tc2.grade_id = ?
        )`
      );
      params.push(gradeId);
    }

    if (curriculumCodes.length) {
      const placeholders = curriculumCodes.map(() => '?').join(', ');
      whereClauses.push(
        `EXISTS (
          SELECT 1 FROM topic_curricula tc2
          JOIN curricula c2 ON c2.id = tc2.curriculum_id
          WHERE tc2.topic_id = t.id AND c2.code IN (${placeholders})
        )`
      );
      params.push(...curriculumCodes);
    }

    if (subjectSlug) {
      whereClauses.push('s.slug = ?');
      params.push(subjectSlug);
    }

    if (search) {
      whereClauses.push('(t.title LIKE ? OR t.description LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }

    const whereSql = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

    const [topicRows] = await pool.execute(
      `SELECT t.id, t.subject_id, t.parent_topic_id, t.title, t.slug, t.description,
              s.name AS subject_name, s.slug AS subject_slug, s.icon_name AS subject_icon
       FROM topics t
       JOIN subjects s ON s.id = t.subject_id
       ${whereSql}
       ORDER BY t.id ASC`,
      params
    );

    if (!topicRows.length) {
      return res.json({ topics: [] });
    }

    const topicIds = topicRows.map((t) => t.id);
    const idPlaceholders = topicIds.map(() => '?').join(', ');

    const [mappingRows] = await pool.execute(
      `SELECT tc.topic_id,
              c.id AS curriculum_id, c.code, c.name AS curriculum_name, c.region_type,
              g.id AS grade_id, g.level, g.grade_number
       FROM topic_curricula tc
       JOIN curricula c ON c.id = tc.curriculum_id
       JOIN grades g ON g.id = tc.grade_id
       WHERE tc.topic_id IN (${idPlaceholders})
       ORDER BY g.grade_number ASC, c.id ASC`,
      topicIds
    );

    const [materialCounts] = await pool.execute(
      `SELECT topic_id,
              SUM(CASE WHEN type = 'concept' THEN 1 ELSE 0 END) AS concept_count,
              SUM(CASE WHEN type = 'trick' THEN 1 ELSE 0 END) AS trick_count
       FROM materials
       WHERE topic_id IN (${idPlaceholders})
       GROUP BY topic_id`,
      topicIds
    );

    const [questionStats] = await pool.execute(
      `SELECT q.topic_id,
              COUNT(DISTINCT q.id) AS total_questions,
              COUNT(DISTINCT CASE WHEN latest.latest_correct = '1' THEN q.id END) AS solved_questions
       FROM questions q
       LEFT JOIN (
         SELECT ua.question_id,
                SUBSTRING_INDEX(GROUP_CONCAT(ua.is_correct ORDER BY ua.created_at DESC, ua.id DESC), ',', 1) AS latest_correct
         FROM user_attempts ua
         WHERE ua.user_id = ?
         GROUP BY ua.question_id
       ) AS latest ON latest.question_id = q.id
       WHERE q.topic_id IN (${idPlaceholders})
       GROUP BY q.topic_id`,
      [req.user.id, ...topicIds]
    );

    const mappingsByTopic = new Map();
    for (const row of mappingRows) {
      if (!mappingsByTopic.has(row.topic_id)) {
        mappingsByTopic.set(row.topic_id, { curricula: new Map(), grades: new Map() });
      }
      const entry = mappingsByTopic.get(row.topic_id);
      entry.curricula.set(row.curriculum_id, {
        id: row.curriculum_id,
        code: row.code,
        name: row.curriculum_name,
        region_type: row.region_type,
      });
      entry.grades.set(row.grade_id, {
        id: row.grade_id,
        level: row.level,
        grade_number: row.grade_number,
      });
    }

    const materialMap = new Map(materialCounts.map((m) => [m.topic_id, m]));
    const questionMap = new Map(questionStats.map((q) => [q.topic_id, q]));

    const topics = topicRows.map((t) => {
      const mapped = mappingsByTopic.get(t.id);
      const mats = materialMap.get(t.id);
      const qStats = questionMap.get(t.id);

      const totalQuestions = Number(qStats?.total_questions || 0);
      const solvedQuestions = Number(qStats?.solved_questions || 0);
      const masteryPercent = totalQuestions > 0
        ? Math.round((solvedQuestions / totalQuestions) * 100)
        : 0;

      return {
        id: t.id,
        title: t.title,
        slug: t.slug,
        description: t.description,
        subject: {
          id: t.subject_id,
          name: t.subject_name,
          slug: t.subject_slug,
          icon_name: t.subject_icon,
        },
        curricula: mapped ? Array.from(mapped.curricula.values()) : [],
        grades: mapped ? Array.from(mapped.grades.values()) : [],
        concept_count: Number(mats?.concept_count || 0),
        trick_count: Number(mats?.trick_count || 0),
        questions_count: totalQuestions,
        solved_count: solvedQuestions,
        mastery_percent: masteryPercent,
      };
    });

    return res.json({ topics });
  } catch (err) {
    return next(err);
  }
}

async function getTopicBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim();

    const [topicRows] = await pool.execute(
      `SELECT t.id, t.subject_id, t.parent_topic_id, t.title, t.slug, t.description,
              s.name AS subject_name, s.slug AS subject_slug, s.icon_name AS subject_icon
       FROM topics t
       JOIN subjects s ON s.id = t.subject_id
       WHERE t.slug = ?
       LIMIT 1`,
      [slug]
    );

    if (!topicRows.length) {
      return res.status(404).json({ error: 'Topik tidak ditemukan.' });
    }

    const topicRow = topicRows[0];

    const [mappingRows] = await pool.execute(
      `SELECT c.id AS curriculum_id, c.code, c.name AS curriculum_name, c.region_type,
              g.id AS grade_id, g.level, g.grade_number
       FROM topic_curricula tc
       JOIN curricula c ON c.id = tc.curriculum_id
       JOIN grades g ON g.id = tc.grade_id
       WHERE tc.topic_id = ?
       ORDER BY g.grade_number ASC, c.id ASC`,
      [topicRow.id]
    );

    const curriculaMap = new Map();
    const gradesMap = new Map();
    for (const m of mappingRows) {
      curriculaMap.set(m.curriculum_id, {
        id: m.curriculum_id,
        code: m.code,
        name: m.curriculum_name,
        region_type: m.region_type,
      });
      gradesMap.set(m.grade_id, {
        id: m.grade_id,
        level: m.level,
        grade_number: m.grade_number,
      });
    }

    const [materialRows] = await pool.execute(
      `SELECT id, topic_id, type, title, content_md, trick_condition, order_index
       FROM materials
       WHERE topic_id = ?
       ORDER BY type ASC, order_index ASC, id ASC`,
      [topicRow.id]
    );

    const limit = Math.max(1, Math.min(50, Number(req.query.limit) || 15));
    const offset = Math.max(0, Number(req.query.offset) || 0);
    const difficulty = ['easy', 'medium', 'hard'].includes(String(req.query.difficulty || ''))
      ? String(req.query.difficulty)
      : null;
    const style = ['visual', 'story', 'standard'].includes(String(req.query.style || ''))
      ? String(req.query.style)
      : null;
    const shuffle = String(req.query.shuffle || 'false') === 'true';
    const mode = String(req.query.mode || 'dynamic').toLowerCase();

    const [[topicStats]] = await pool.execute(
      `SELECT COUNT(DISTINCT q.id) AS total_questions,
              COUNT(DISTINCT CASE WHEN latest.latest_correct = '1' THEN q.id END) AS solved_questions
       FROM questions q
       LEFT JOIN (
         SELECT ua.question_id,
                SUBSTRING_INDEX(GROUP_CONCAT(ua.is_correct ORDER BY ua.created_at DESC, ua.id DESC), ',', 1) AS latest_correct
         FROM user_attempts ua
         WHERE ua.user_id = ?
         GROUP BY ua.question_id
       ) AS latest ON latest.question_id = q.id
       WHERE q.topic_id = ?`,
      [req.user.id, topicRow.id]
    );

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

    const [[filteredRow]] = await pool.execute(
      `SELECT COUNT(*) AS filtered_total FROM questions q WHERE q.topic_id = ? ${filterWhere}`,
      filterParams
    );

    const [[styleCountRow]] = await pool.execute(
      `SELECT SUM(CASE WHEN question_style = 'visual' THEN 1 ELSE 0 END) AS visual_count,
              SUM(CASE WHEN question_style = 'story' THEN 1 ELSE 0 END) AS story_count,
              SUM(CASE WHEN question_style = 'standard' THEN 1 ELSE 0 END) AS standard_count
       FROM questions WHERE topic_id = ?`,
      [topicRow.id]
    );

    const dynamicQuestions =
      mode === 'dynamic'
        ? generateDynamicBatch({
            topicId: topicRow.id,
            topicSlug: topicRow.slug,
            curriculaMap,
            limit,
            difficulty,
            style,
          })
        : null;

    let questions = dynamicQuestions;
    let isDynamic = Array.isArray(dynamicQuestions) && dynamicQuestions.length > 0;
    const effectiveOffset = shuffle || isDynamic ? 0 : offset;

    if (!isDynamic) {
      const orderSql = shuffle
        ? 'ORDER BY RAND()'
        : "ORDER BY FIELD(q.question_style, 'visual', 'story', 'standard'), FIELD(q.difficulty, 'easy', 'medium', 'hard'), q.id ASC";

      // IMPORTANT: Never select or leak `correct_answer` here!
      const [questionRows] = await pool.query(
        `SELECT q.id, q.topic_id, q.curriculum_id, q.difficulty, q.question_type, q.question_style,
                q.body_md, q.options_json, q.hints_json,
                c.code AS curriculum_code, c.name AS curriculum_name,
                (
                  SELECT ua.is_correct
                  FROM user_attempts ua
                  WHERE ua.user_id = ? AND ua.question_id = q.id
                  ORDER BY ua.created_at DESC, ua.id DESC
                  LIMIT 1
                ) AS latest_is_correct,
                (
                  SELECT COUNT(*)
                  FROM user_attempts ua2
                  WHERE ua2.user_id = ? AND ua2.question_id = q.id
                ) AS attempts_count
         FROM questions q
         JOIN curricula c ON c.id = q.curriculum_id
         WHERE q.topic_id = ? ${filterWhere}
         ${orderSql}
         LIMIT ${limit} OFFSET ${effectiveOffset}`,
        [req.user.id, req.user.id, ...filterParams]
      );

      questions = questionRows.map((q) => ({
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
        last_attempt:
          q.attempts_count > 0
            ? { is_correct: Boolean(q.latest_is_correct), attempts_count: Number(q.attempts_count) }
            : null,
      }));
    }

    const totalQuestions = Number(topicStats?.total_questions || 0);
    const solvedCount = Number(topicStats?.solved_questions || 0);
    const filteredTotal = Number(filteredRow?.filtered_total || 0);
    const masteryPercent = totalQuestions > 0
      ? Math.round((solvedCount / totalQuestions) * 100)
      : 0;

    return res.json({
      topic: {
        id: topicRow.id,
        title: topicRow.title,
        slug: topicRow.slug,
        description: topicRow.description,
        subject: {
          id: topicRow.subject_id,
          name: topicRow.subject_name,
          slug: topicRow.subject_slug,
          icon_name: topicRow.subject_icon,
        },
        curricula: Array.from(curriculaMap.values()),
        grades: Array.from(gradesMap.values()),
        mastery_percent: masteryPercent,
        solved_count: solvedCount,
        questions_count: totalQuestions,
      },
      concepts: materialRows.filter((m) => m.type === 'concept'),
      tricks: materialRows.filter((m) => m.type === 'trick'),
      questions,
      is_dynamic: isDynamic,
      pagination: {
        total: totalQuestions,
        filtered_total: filteredTotal,
        limit,
        offset: effectiveOffset,
        has_more: !shuffle && !isDynamic && effectiveOffset + questions.length < filteredTotal,
      },
      style_counts: {
        visual: Number(styleCountRow?.visual_count || 0),
        story: Number(styleCountRow?.story_count || 0),
        standard: Number(styleCountRow?.standard_count || 0),
      },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listTopics,
  getTopicBySlug,
};
