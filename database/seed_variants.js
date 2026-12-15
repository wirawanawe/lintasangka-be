/**
 * Parametric Variant Seeder for PahamKilat (Matematika SD-SMA)
 * Generates 1,000 unique, mathematically verified variants per grade (Kelas 1-12)
 * => 12,000 question variants + 24,000 dual solutions (standard & trick).
 *
 * Usage:
 *   npm run db:seed:variants
 *   or imported via setup.js
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mysql = require('mysql2/promise');
const { generateSdVariantsForGrade } = require('./sd_curriculum');
const { generateSmpSmaVariantsForGrade } = require('./smp_sma_curriculum');
const { buildAllVisualAndStoryQuestions } = require('./visual_story_questions');

function createRng(seed = 20261215) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function buildAll12000Variants() {
  const rng = createRng(20261215);
  const all = [];

  for (let grade = 1; grade <= 6; grade++) {
    const sdItems = generateSdVariantsForGrade(grade, rng);
    if (sdItems.length !== 1000) {
      throw new Error(`SD Grade ${grade} expected 1000 variants, got ${sdItems.length}`);
    }
    all.push(...sdItems);
  }

  for (let grade = 7; grade <= 12; grade++) {
    const smpSmaItems = generateSmpSmaVariantsForGrade(grade, rng);
    if (smpSmaItems.length !== 1000) {
      throw new Error(`SMP/SMA Grade ${grade} expected 1000 variants, got ${smpSmaItems.length}`);
    }
    all.push(...smpSmaItems);
  }

  for (const q of all) {
    if (!q.hints || q.hints.length < 1) {
      throw new Error(`Topic ${q.topic_id} variant missing hints`);
    }
    if (q.question_type === 'mcq' && (!q.options || !q.options.includes(q.correct_answer))) {
      throw new Error(`Topic ${q.topic_id} MCQ mismatch: ${q.correct_answer}`);
    }
    if (!q.standard_md || !q.trick_md) {
      throw new Error(`Topic ${q.topic_id} missing dual solution`);
    }
  }

  return all;
}

async function seedVariants(existingConnection = null) {
  const ownConn = !existingConnection;
  const conn =
    existingConnection ||
    (await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'pahamkilat',
      charset: 'utf8mb4',
    }));

  try {
    const standardVariants = buildAll12000Variants();
    const specialQuestions = buildAllVisualAndStoryQuestions();
    const variants = [...standardVariants, ...specialQuestions];
    console.log(
      `Menyiapkan ${variants.length} varian soal (${standardVariants.length} standar + ${specialQuestions.length} bergambar & cerita)...`
    );

    await conn.beginTransaction();

    // Remove previous generated variant rows (> 100) if re-running standalone so it stays idempotent
    await conn.query('DELETE FROM questions WHERE id > 100');
    await conn.query('ALTER TABLE questions AUTO_INCREMENT = 101');

    const BATCH_SIZE = 400;
    let insertedQuestions = 0;
    let insertedSolutions = 0;

    for (let i = 0; i < variants.length; i += BATCH_SIZE) {
      const chunk = variants.slice(i, i + BATCH_SIZE);
      const qValues = chunk.map((q) => [
        q.topic_id,
        q.curriculum_id,
        q.difficulty,
        q.question_type,
        q.question_style || 'standard',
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
      const solValues = [];
      for (let j = 0; j < chunk.length; j++) {
        const qId = firstId + j;
        solValues.push([qId, 'standard', chunk[j].standard_md, chunk[j].standard_sec]);
        solValues.push([qId, 'trick', chunk[j].trick_md, chunk[j].trick_sec]);
      }

      await conn.query(
        `INSERT INTO question_solutions (question_id, method_type, steps_md, estimated_seconds)
         VALUES ?`,
        [solValues]
      );

      insertedQuestions += chunk.length;
      insertedSolutions += solValues.length;
    }

    await conn.commit();
    console.log(
      `✓ Berhasil memasukkan ${insertedQuestions} varian soal dan ${insertedSolutions} pembahasan ganda.`
    );
    return { insertedQuestions, insertedSolutions };
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    if (ownConn) {
      await conn.end();
    }
  }
}

if (require.main === module) {
  seedVariants()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Gagal seeding varian soal:', err);
      process.exit(1);
    });
}

module.exports = { seedVariants, buildAll12000Variants };
