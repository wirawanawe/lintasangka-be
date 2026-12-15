const { pool } = require('../config/db');

async function getMeta(_req, res, next) {
  try {
    const [curricula] = await pool.execute(
      'SELECT id, code, name, region_type FROM curricula ORDER BY id ASC'
    );
    const [grades] = await pool.execute(
      'SELECT id, level, grade_number FROM grades ORDER BY grade_number ASC'
    );
    const [subjects] = await pool.execute(
      'SELECT id, name, slug, icon_name FROM subjects ORDER BY id ASC'
    );

    return res.json({ curricula, grades, subjects });
  } catch (err) {
    return next(err);
  }
}

async function getQuickBite(req, res, next) {
  try {
    const level = req.query.level ? String(req.query.level).toUpperCase() : null;
    const offset = Math.max(0, Number(req.query.offset || 0) || 0);

    const params = [];
    let levelFilter = '';
    if (level && ['SD', 'SMP', 'SMA'].includes(level)) {
      levelFilter = 'AND g.level = ?';
      params.push(level);
    }

    const [rows] = await pool.execute(
      `SELECT m.id, m.title, m.content_md, m.trick_condition,
              t.slug AS topic_slug, t.title AS topic_title,
              s.name AS subject_name,
              MIN(g.level) AS level,
              MIN(g.grade_number) AS grade_number
       FROM materials m
       JOIN topics t ON t.id = m.topic_id
       JOIN subjects s ON s.id = t.subject_id
       JOIN topic_curricula tc ON tc.topic_id = t.id
       JOIN grades g ON g.id = tc.grade_id
       WHERE m.type = 'trick' ${levelFilter}
       GROUP BY m.id, m.title, m.content_md, m.trick_condition, t.slug, t.title, s.name
       ORDER BY m.id ASC`,
      params
    );

    if (!rows.length) {
      return res.json({ quickBite: null, total_tricks: 0 });
    }

    const index = offset % rows.length;
    return res.json({
      quickBite: rows[index],
      index,
      total_tricks: rows.length,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getMeta,
  getQuickBite,
};
