/**
 * Non-destructive live MySQL synchronization for visual & story questions
 * and removal of demo@pahamkilat.id.
 *
 * Preserves admin@pahamkilat.id, 1,355 materials, and 12,100 standard questions.
 *
 * Usage:
 *   npm run db:sync:special
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mysql = require('mysql2/promise');
const { buildAllVisualAndStoryQuestions } = require('./visual_story_questions');

async function ensureQuestionStyleSchema(conn) {
  const [cols] = await conn.query(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME = 'questions'
       AND COLUMN_NAME = 'question_style'`
  );

  if (cols.length === 0) {
    console.log('Menambahkan kolom question_style ke tabel questions...');
    await conn.query(
      `ALTER TABLE questions
       ADD COLUMN question_style ENUM('standard', 'visual', 'story') NOT NULL DEFAULT 'standard' AFTER question_type`
    );
  }

  const [indexes] = await conn.query(
    `SELECT INDEX_NAME
     FROM INFORMATION_SCHEMA.STATISTICS
     WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME = 'questions'
       AND INDEX_NAME = 'idx_questions_topic_style'`
  );

  if (indexes.length === 0) {
    console.log('Menambahkan indeks idx_questions_topic_style ke tabel questions...');
    await conn.query(
      `ALTER TABLE questions
       ADD KEY idx_questions_topic_style (topic_id, question_style)`
    );
  }
}

async function syncVisualAndStory() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'pahamkilat',
    charset: 'utf8mb4',
  });

  try {
    await ensureQuestionStyleSchema(conn);

    const items = buildAllVisualAndStoryQuestions();
    console.log(`Memuat ${items.length} soal bergambar & soal cerita...`);

    await conn.beginTransaction();

    // Hapus akun demo jika masih ada di database aktif
    const [demoRows] = await conn.query(
      "SELECT id FROM users WHERE email = 'demo@pahamkilat.id'"
    );
    if (demoRows.length > 0) {
      const demoIds = demoRows.map((r) => r.id);
      await conn.query('DELETE FROM user_attempts WHERE user_id IN (?)', [demoIds]);
      await conn.query('DELETE FROM users WHERE id IN (?)', [demoIds]);
      console.log(`Akun demo@pahamkilat.id (id: ${demoIds.join(', ')}) dihapus.`);
    } else {
      console.log('Akun demo@pahamkilat.id tidak ditemukan (sudah bersih).');
    }

    // Hapus soal visual/story sebelumnya agar sinkronisasi bersifat idempoten
    await conn.query(
      `DELETE ua FROM user_attempts ua
       INNER JOIN questions q ON q.id = ua.question_id
       WHERE q.question_style IN ('visual', 'story')`
    );
    await conn.query(
      `DELETE qs FROM question_solutions qs
       INNER JOIN questions q ON q.id = qs.question_id
       WHERE q.question_style IN ('visual', 'story')`
    );
    const [delRes] = await conn.query(
      `DELETE FROM questions WHERE question_style IN ('visual', 'story')`
    );
    if (delRes.affectedRows > 0) {
      console.log(`Menghapus ${delRes.affectedRows} soal visual/cerita lama sebelum insert ulang.`);
    }

    const BATCH_SIZE = 300;
    let insertedQuestions = 0;
    let insertedSolutions = 0;

    for (let i = 0; i < items.length; i += BATCH_SIZE) {
      const chunk = items.slice(i, i + BATCH_SIZE);
      const qValues = chunk.map((q) => [
        q.topic_id,
        q.curriculum_id,
        q.difficulty,
        q.question_type,
        q.question_style,
        q.body_md,
        q.question_type === 'mcq' ? JSON.stringify(q.options) : null,
        q.correct_answer,
        JSON.stringify(q.hints),
      ]);

      const [res] = await conn.query(
        `INSERT INTO questions
         (topic_id, curriculum_id, difficulty, question_type, question_style, body_md, options_json, correct_answer, hints_json)
         VALUES ?`,
        [qValues]
      );

      const firstId = res.insertId;
      insertedQuestions += chunk.length;

      const sValues = [];
      for (let j = 0; j < chunk.length; j++) {
        const qId = firstId + j;
        sValues.push([qId, 'standard', chunk[j].standard_md, chunk[j].standard_sec]);
        sValues.push([qId, 'trick', chunk[j].trick_md, chunk[j].trick_sec]);
      }

      await conn.query(
        `INSERT INTO question_solutions
         (question_id, method_type, steps_md, estimated_seconds)
         VALUES ?`,
        [sValues]
      );
      insertedSolutions += sValues.length;
    }

    await conn.commit();
    console.log(
      `Sinkronisasi selesai: ${insertedQuestions} soal & ${insertedSolutions} pembahasan berhasil disimpan.`
    );
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    await conn.end();
  }
}

if (require.main === module) {
  syncVisualAndStory()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Gagal menyinkronkan soal visual & cerita:', err);
      process.exit(1);
    });
}

module.exports = { syncVisualAndStory, ensureQuestionStyleSchema };
