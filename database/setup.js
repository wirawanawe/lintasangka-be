require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { seedVariants } = require('./seed_variants');

async function setupDatabase() {
  const dbName = process.env.DB_NAME || 'pahamkilat';
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
    charset: 'utf8mb4',
  });

  try {
    console.log(`Menyiapkan database "${dbName}"...`);
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName.replace(/`/g, '')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    await connection.query(`USE \`${dbName.replace(/`/g, '')}\`;`);

    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    await connection.query(schemaSql);
    console.log('✓ schema.sql berhasil dijalankan.');

    const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
    await connection.query(seedSql);
    console.log('✓ seed.sql berhasil dijalankan.');

    await seedVariants(connection);
    console.log('Database PahamKilat siap digunakan!');
  } finally {
    await connection.end();
  }
}

setupDatabase().catch((err) => {
  console.error('Gagal setup database:', err.message);
  process.exit(1);
});
