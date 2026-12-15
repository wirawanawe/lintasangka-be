/**
 * Non-destructive concept/materials sync script.
 * Replaces ONLY `materials` rows in MySQL with the 1,355 enriched materials
 * (1,255 Paham Konsep modules [>= 100/grade for Kelas 1-12] + 100 Trik Cepat)
 * in safe batches of 300 rows while preserving users, questions, solutions, and user_attempts intact.
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mysql = require('mysql2/promise');
const { SD_MATERIALS } = require('./sd_curriculum');
const { SMP_SMA_MATERIALS } = require('./smp_sma_curriculum');

async function syncConcepts() {
  const materials = [...SD_MATERIALS, ...SMP_SMA_MATERIALS];
  if (materials.length !== 1355) {
    throw new Error(
      `Expected 1355 total materials (1255 concept + 100 trick), got ${materials.length}`
    );
  }

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'pahamkilat',
    charset: 'utf8mb4',
  });

  try {
    await conn.beginTransaction();
    await conn.query('DELETE FROM materials');
    await conn.query('ALTER TABLE materials AUTO_INCREMENT = 1');

    const BATCH_SIZE = 300;
    for (let i = 0; i < materials.length; i += BATCH_SIZE) {
      const chunk = materials.slice(i, i + BATCH_SIZE);
      const values = chunk.map((m) => [
        m.topic_id,
        m.type,
        m.title,
        m.content_md,
        m.trick_condition,
        m.order_index,
      ]);

      await conn.query(
        `INSERT INTO materials (topic_id, type, title, content_md, trick_condition, order_index)
         VALUES ?`,
        [values]
      );
    }

    await conn.commit();
    const conceptCount = materials.filter((m) => m.type === 'concept').length;
    const trickCount = materials.filter((m) => m.type === 'trick').length;
    console.log(
      `✓ Sinkronisasi selesai: ${conceptCount} materi Paham Konsep + ${trickCount} Trik Cepat = ${materials.length} total materi.`
    );
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    await conn.end();
  }
}

syncConcepts().catch((err) => {
  console.error('Gagal sinkronisasi materi konsep:', err.message);
  process.exit(1);
});
