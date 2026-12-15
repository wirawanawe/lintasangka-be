const { pool, parseJsonField } = require('../config/db');

function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

async function getOverview(req, res, next) {
  try {
    const qPage = Math.max(1, Number(req.query.qPage) || 1);
    const qLimit = Math.max(5, Math.min(100, Number(req.query.qLimit) || 25));
    const qOffset = (qPage - 1) * qLimit;
    const topicIdFilter = req.query.topicId ? Number(req.query.topicId) : null;
    const searchFilter = req.query.search ? String(req.query.search).trim() : '';

    const mPage = Math.max(1, Number(req.query.mPage) || 1);
    const mLimit = Math.max(5, Math.min(100, Number(req.query.mLimit) || 20));
    const mOffset = (mPage - 1) * mLimit;
    const mTopicIdFilter = req.query.mTopicId ? Number(req.query.mTopicId) : null;
    const mTypeFilter = ['concept', 'trick'].includes(String(req.query.mType || ''))
      ? String(req.query.mType)
      : '';
    const mSearchFilter = req.query.mSearch ? String(req.query.mSearch).trim() : '';

    const [topics] = await pool.execute(
      `SELECT t.id, t.subject_id, t.parent_topic_id, t.title, t.slug, t.description,
              s.name AS subject_name
       FROM topics t
       JOIN subjects s ON s.id = t.subject_id
       ORDER BY t.id DESC`
    );

    const [mappings] = await pool.execute(
      `SELECT tc.topic_id, tc.curriculum_id, tc.grade_id,
              c.code AS curriculum_code, g.level, g.grade_number
       FROM topic_curricula tc
       JOIN curricula c ON c.id = tc.curriculum_id
       JOIN grades g ON g.id = tc.grade_id`
    );

    const mapByTopic = new Map();
    for (const m of mappings) {
      if (!mapByTopic.has(m.topic_id)) mapByTopic.set(m.topic_id, []);
      mapByTopic.get(m.topic_id).push(m);
    }

    const enrichedTopics = topics.map((t) => ({
      ...t,
      mappings: mapByTopic.get(t.id) || [],
    }));

    const [[totalMRow]] = await pool.execute('SELECT COUNT(*) AS total_materials FROM materials');

    const mWhere = [];
    const mParams = [];
    if (mTopicIdFilter && Number.isInteger(mTopicIdFilter) && mTopicIdFilter > 0) {
      mWhere.push('m.topic_id = ?');
      mParams.push(mTopicIdFilter);
    }
    if (mTypeFilter) {
      mWhere.push('m.type = ?');
      mParams.push(mTypeFilter);
    }
    if (mSearchFilter) {
      mWhere.push('(m.title LIKE ? OR m.content_md LIKE ?)');
      mParams.push(`%${mSearchFilter}%`, `%${mSearchFilter}%`);
    }
    const mWhereSql = mWhere.length ? `WHERE ${mWhere.join(' AND ')}` : '';

    const [[filteredMRow]] = await pool.execute(
      `SELECT COUNT(*) AS filtered_total FROM materials m ${mWhereSql}`,
      mParams
    );

    const [materials] = await pool.query(
      `SELECT m.*, t.title AS topic_title
       FROM materials m
       JOIN topics t ON t.id = m.topic_id
       ${mWhereSql}
       ORDER BY m.topic_id ASC, m.type ASC, m.order_index ASC
       LIMIT ${mLimit} OFFSET ${mOffset}`,
      mParams
    );

    const [[totalQRow]] = await pool.execute('SELECT COUNT(*) AS total_questions FROM questions');

    const qWhere = [];
    const qParams = [];
    if (topicIdFilter && Number.isInteger(topicIdFilter) && topicIdFilter > 0) {
      qWhere.push('q.topic_id = ?');
      qParams.push(topicIdFilter);
    }
    if (searchFilter) {
      qWhere.push('q.body_md LIKE ?');
      qParams.push(`%${searchFilter}%`);
    }
    const qWhereSql = qWhere.length ? `WHERE ${qWhere.join(' AND ')}` : '';

    const [[filteredQRow]] = await pool.execute(
      `SELECT COUNT(*) AS filtered_total FROM questions q ${qWhereSql}`,
      qParams
    );

    const [questions] = await pool.query(
      `SELECT q.*, t.title AS topic_title, c.code AS curriculum_code
       FROM questions q
       JOIN topics t ON t.id = q.topic_id
       JOIN curricula c ON c.id = q.curriculum_id
       ${qWhereSql}
       ORDER BY q.id DESC
       LIMIT ${qLimit} OFFSET ${qOffset}`,
      qParams
    );

    const solByQuestion = new Map();
    if (questions.length) {
      const qIds = questions.map((q) => q.id);
      const idPlaceholders = qIds.map(() => '?').join(', ');
      const [solutions] = await pool.execute(
        `SELECT id, question_id, method_type, steps_md, estimated_seconds
         FROM question_solutions
         WHERE question_id IN (${idPlaceholders})`,
        qIds
      );
      for (const s of solutions) {
        if (!solByQuestion.has(s.question_id)) solByQuestion.set(s.question_id, {});
        solByQuestion.get(s.question_id)[s.method_type] = s;
      }
    }

    const enrichedQuestions = questions.map((q) => ({
      ...q,
      options: parseJsonField(q.options_json) || [],
      hints: parseJsonField(q.hints_json) || [],
      solutions: solByQuestion.get(q.id) || {},
    }));

    const [[userCount]] = await pool.execute('SELECT COUNT(*) AS total_users FROM users');
    const filteredTotal = Number(filteredQRow?.filtered_total || 0);
    const filteredMTotal = Number(filteredMRow?.filtered_total || 0);

    return res.json({
      stats: {
        topics_count: topics.length,
        materials_count: Number(totalMRow?.total_materials || 0),
        questions_count: Number(totalQRow?.total_questions || 0),
        users_count: Number(userCount?.total_users || 0),
      },
      topics: enrichedTopics,
      materials,
      materials_pagination: {
        page: mPage,
        limit: mLimit,
        total: filteredMTotal,
        total_pages: Math.max(1, Math.ceil(filteredMTotal / mLimit)),
      },
      questions: enrichedQuestions,
      questions_pagination: {
        page: qPage,
        limit: qLimit,
        total: filteredTotal,
        total_pages: Math.max(1, Math.ceil(filteredTotal / qLimit)),
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function createTopic(req, res, next) {
  const conn = await pool.getConnection();
  try {
    const subjectId = Number(req.body?.subject_id || 1);
    const parentTopicId = req.body?.parent_topic_id ? Number(req.body.parent_topic_id) : null;
    const title = String(req.body?.title || '').trim();
    const slug = toSlug(req.body?.slug || title);
    const description = String(req.body?.description || '').trim();
    const mappings = Array.isArray(req.body?.mappings) ? req.body.mappings : [];

    if (!title || !slug || !description) {
      return res.status(400).json({ error: 'Judul, slug, dan deskripsi topik wajib diisi.' });
    }
    if (!mappings.length) {
      return res.status(400).json({ error: 'Minimal pilih 1 pemetaan kurikulum & kelas.' });
    }

    await conn.beginTransaction();

    const [result] = await conn.execute(
      `INSERT INTO topics (subject_id, parent_topic_id, title, slug, description)
       VALUES (?, ?, ?, ?, ?)`,
      [subjectId, parentTopicId, title, slug, description]
    );
    const topicId = result.insertId;

    for (const m of mappings) {
      const curriculumId = Number(m.curriculum_id);
      const gradeId = Number(m.grade_id);
      if (curriculumId && gradeId) {
        await conn.execute(
          `INSERT IGNORE INTO topic_curricula (topic_id, curriculum_id, grade_id)
           VALUES (?, ?, ?)`,
          [topicId, curriculumId, gradeId]
        );
      }
    }

    await conn.commit();
    return res.status(201).json({ id: topicId, title, slug });
  } catch (err) {
    await conn.rollback();
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Slug topik sudah digunakan.' });
    }
    return next(err);
  } finally {
    conn.release();
  }
}

async function updateTopic(req, res, next) {
  const conn = await pool.getConnection();
  try {
    const topicId = Number(req.params.id);
    const subjectId = Number(req.body?.subject_id || 1);
    const parentTopicId = req.body?.parent_topic_id ? Number(req.body.parent_topic_id) : null;
    const title = String(req.body?.title || '').trim();
    const slug = toSlug(req.body?.slug || title);
    const description = String(req.body?.description || '').trim();
    const mappings = Array.isArray(req.body?.mappings) ? req.body.mappings : [];

    if (!topicId || !title || !slug || !description) {
      return res.status(400).json({ error: 'Data topik tidak lengkap.' });
    }

    await conn.beginTransaction();

    const [updateRes] = await conn.execute(
      `UPDATE topics
       SET subject_id = ?, parent_topic_id = ?, title = ?, slug = ?, description = ?
       WHERE id = ?`,
      [subjectId, parentTopicId, title, slug, description, topicId]
    );
    if (!updateRes.affectedRows) {
      await conn.rollback();
      return res.status(404).json({ error: 'Topik tidak ditemukan.' });
    }

    if (mappings.length) {
      await conn.execute('DELETE FROM topic_curricula WHERE topic_id = ?', [topicId]);
      for (const m of mappings) {
        const curriculumId = Number(m.curriculum_id);
        const gradeId = Number(m.grade_id);
        if (curriculumId && gradeId) {
          await conn.execute(
            `INSERT IGNORE INTO topic_curricula (topic_id, curriculum_id, grade_id)
             VALUES (?, ?, ?)`,
            [topicId, curriculumId, gradeId]
          );
        }
      }
    }

    await conn.commit();
    return res.json({ id: topicId, title, slug });
  } catch (err) {
    await conn.rollback();
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Slug topik sudah digunakan.' });
    }
    return next(err);
  } finally {
    conn.release();
  }
}

async function deleteTopic(req, res, next) {
  try {
    const topicId = Number(req.params.id);
    const [resDel] = await pool.execute('DELETE FROM topics WHERE id = ?', [topicId]);
    if (!resDel.affectedRows) {
      return res.status(404).json({ error: 'Topik tidak ditemukan.' });
    }
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
}

async function createMaterial(req, res, next) {
  try {
    const topicId = Number(req.body?.topic_id);
    const type = req.body?.type === 'trick' ? 'trick' : 'concept';
    const title = String(req.body?.title || '').trim();
    const contentMd = String(req.body?.content_md || '').trim();
    const trickCondition = type === 'trick' ? String(req.body?.trick_condition || '').trim() : null;
    const orderIndex = Number(req.body?.order_index || 1);

    if (!topicId || !title || !contentMd) {
      return res.status(400).json({ error: 'Topik, judul, dan isi materi wajib diisi.' });
    }
    if (type === 'trick' && !trickCondition) {
      return res.status(400).json({ error: 'Trik Cepat wajib menyertakan kotak peringatan Syarat Berlaku.' });
    }

    const [result] = await pool.execute(
      `INSERT INTO materials (topic_id, type, title, content_md, trick_condition, order_index)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [topicId, type, title, contentMd, trickCondition, orderIndex]
    );

    return res.status(201).json({ id: result.insertId });
  } catch (err) {
    return next(err);
  }
}

async function updateMaterial(req, res, next) {
  try {
    const id = Number(req.params.id);
    const topicId = Number(req.body?.topic_id);
    const type = req.body?.type === 'trick' ? 'trick' : 'concept';
    const title = String(req.body?.title || '').trim();
    const contentMd = String(req.body?.content_md || '').trim();
    const trickCondition = type === 'trick' ? String(req.body?.trick_condition || '').trim() : null;
    const orderIndex = Number(req.body?.order_index || 1);

    if (!id || !topicId || !title || !contentMd) {
      return res.status(400).json({ error: 'Data materi tidak lengkap.' });
    }
    if (type === 'trick' && !trickCondition) {
      return res.status(400).json({ error: 'Trik Cepat wajib menyertakan Syarat Berlaku.' });
    }

    const [result] = await pool.execute(
      `UPDATE materials
       SET topic_id = ?, type = ?, title = ?, content_md = ?, trick_condition = ?, order_index = ?
       WHERE id = ?`,
      [topicId, type, title, contentMd, trickCondition, orderIndex, id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Materi tidak ditemukan.' });
    }
    return res.json({ id, updated: true });
  } catch (err) {
    return next(err);
  }
}

async function deleteMaterial(req, res, next) {
  try {
    const id = Number(req.params.id);
    const [result] = await pool.execute('DELETE FROM materials WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Materi tidak ditemukan.' });
    }
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
}

async function createQuestion(req, res, next) {
  const conn = await pool.getConnection();
  try {
    const topicId = Number(req.body?.topic_id);
    const curriculumId = Number(req.body?.curriculum_id);
    const difficulty = ['easy', 'medium', 'hard'].includes(req.body?.difficulty)
      ? req.body.difficulty
      : 'medium';
    const questionType = req.body?.question_type === 'short_answer' ? 'short_answer' : 'mcq';
    const bodyMd = String(req.body?.body_md || '').trim();
    const options = Array.isArray(req.body?.options)
      ? req.body.options.map((o) => String(o).trim()).filter(Boolean)
      : [];
    const correctAnswer = String(req.body?.correct_answer || '').trim();
    const hints = Array.isArray(req.body?.hints)
      ? req.body.hints.map((h) => String(h).trim()).filter(Boolean)
      : [];

    const standardSteps = String(req.body?.standard_steps_md || '').trim();
    const standardSec = Math.max(5, Number(req.body?.standard_seconds || 60));
    const trickSteps = String(req.body?.trick_steps_md || '').trim();
    const trickSec = Math.max(3, Number(req.body?.trick_seconds || 15));

    if (!topicId || !curriculumId || !bodyMd || !correctAnswer || !standardSteps || !trickSteps) {
      return res.status(400).json({
        error: 'Topik, kurikulum, isi soal, kunci jawaban, serta pembahasan Konsep & Trik Cepat wajib diisi.',
      });
    }
    if (questionType === 'mcq' && options.length < 2) {
      return res.status(400).json({ error: 'Soal pilihan ganda minimal memiliki 2 opsi.' });
    }

    await conn.beginTransaction();

    const [qRes] = await conn.execute(
      `INSERT INTO questions (topic_id, curriculum_id, difficulty, question_type, body_md, options_json, correct_answer, hints_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        topicId,
        curriculumId,
        difficulty,
        questionType,
        bodyMd,
        questionType === 'mcq' ? JSON.stringify(options) : null,
        correctAnswer,
        JSON.stringify(hints),
      ]
    );
    const questionId = qRes.insertId;

    await conn.execute(
      `INSERT INTO question_solutions (question_id, method_type, steps_md, estimated_seconds)
       VALUES (?, 'standard', ?, ?), (?, 'trick', ?, ?)`,
      [questionId, standardSteps, standardSec, questionId, trickSteps, trickSec]
    );

    await conn.commit();
    return res.status(201).json({ id: questionId });
  } catch (err) {
    await conn.rollback();
    return next(err);
  } finally {
    conn.release();
  }
}

async function updateQuestion(req, res, next) {
  const conn = await pool.getConnection();
  try {
    const questionId = Number(req.params.id);
    const topicId = Number(req.body?.topic_id);
    const curriculumId = Number(req.body?.curriculum_id);
    const difficulty = ['easy', 'medium', 'hard'].includes(req.body?.difficulty)
      ? req.body.difficulty
      : 'medium';
    const questionType = req.body?.question_type === 'short_answer' ? 'short_answer' : 'mcq';
    const bodyMd = String(req.body?.body_md || '').trim();
    const options = Array.isArray(req.body?.options)
      ? req.body.options.map((o) => String(o).trim()).filter(Boolean)
      : [];
    const correctAnswer = String(req.body?.correct_answer || '').trim();
    const hints = Array.isArray(req.body?.hints)
      ? req.body.hints.map((h) => String(h).trim()).filter(Boolean)
      : [];

    const standardSteps = String(req.body?.standard_steps_md || '').trim();
    const standardSec = Math.max(5, Number(req.body?.standard_seconds || 60));
    const trickSteps = String(req.body?.trick_steps_md || '').trim();
    const trickSec = Math.max(3, Number(req.body?.trick_seconds || 15));

    if (!questionId || !topicId || !curriculumId || !bodyMd || !correctAnswer || !standardSteps || !trickSteps) {
      return res.status(400).json({ error: 'Data soal dan kedua pembahasan wajib lengkap.' });
    }

    await conn.beginTransaction();

    const [qRes] = await conn.execute(
      `UPDATE questions
       SET topic_id = ?, curriculum_id = ?, difficulty = ?, question_type = ?,
           body_md = ?, options_json = ?, correct_answer = ?, hints_json = ?
       WHERE id = ?`,
      [
        topicId,
        curriculumId,
        difficulty,
        questionType,
        bodyMd,
        questionType === 'mcq' ? JSON.stringify(options) : null,
        correctAnswer,
        JSON.stringify(hints),
      ]
    );
    if (!qRes.affectedRows) {
      await conn.rollback();
      return res.status(404).json({ error: 'Soal tidak ditemukan.' });
    }

    await conn.execute(
      `INSERT INTO question_solutions (question_id, method_type, steps_md, estimated_seconds)
       VALUES (?, 'standard', ?, ?), (?, 'trick', ?, ?)
       ON DUPLICATE KEY UPDATE steps_md = VALUES(steps_md), estimated_seconds = VALUES(estimated_seconds)`,
      [questionId, standardSteps, standardSec, questionId, trickSteps, trickSec]
    );

    await conn.commit();
    return res.json({ id: questionId, updated: true });
  } catch (err) {
    await conn.rollback();
    return next(err);
  } finally {
    conn.release();
  }
}

async function deleteQuestion(req, res, next) {
  try {
    const questionId = Number(req.params.id);
    const [result] = await pool.execute('DELETE FROM questions WHERE id = ?', [questionId]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Soal tidak ditemukan.' });
    }
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getOverview,
  createTopic,
  updateTopic,
  deleteTopic,
  createMaterial,
  updateMaterial,
  deleteMaterial,
  createQuestion,
  updateQuestion,
  deleteQuestion,
};
