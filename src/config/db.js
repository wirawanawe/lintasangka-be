const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'pahamkilat',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
});

/**
 * Verifies database connectivity via a lightweight query.
 * @returns {Promise<boolean>}
 */
async function pingDatabase() {
  const [rows] = await pool.query('SELECT 1 AS ok');
  return Boolean(rows?.[0]?.ok);
}

/**
 * Safely parses MySQL JSON columns that may arrive as string or already-parsed value.
 * @param {unknown} val
 * @returns {any}
 */
function parseJsonField(val) {
  if (val === null || val === undefined) return null;
  if (typeof val === 'string') {
    try {
      return JSON.parse(val);
    } catch {
      return null;
    }
  }
  return val;
}

module.exports = {
  pool,
  pingDatabase,
  parseJsonField,
};
