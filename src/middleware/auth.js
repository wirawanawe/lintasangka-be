const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

function getJwtSecret() {
  return process.env.JWT_SECRET || 'pahamkilat_dev_secret_change_in_production';
}

/**
 * Verifies Bearer JWT token and loads user info into req.user.
 */
async function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

    if (!token) {
      return res.status(401).json({ error: 'Token autentikasi diperlukan.' });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, getJwtSecret());
    } catch {
      return res.status(401).json({ error: 'Sesi tidak valid atau sudah kedaluwarsa. Silakan login kembali.' });
    }

    const [rows] = await pool.execute(
      `SELECT id, name, email, role, created_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [decoded.userId]
    );

    if (!rows.length) {
      return res.status(401).json({ error: 'Pengguna tidak ditemukan.' });
    }

    req.user = rows[0];
    return next();
  } catch (err) {
    return next(err);
  }
}

/**
 * Ensures authenticated user has admin role.
 */
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Akses ditolak. Khusus administrator.' });
  }
  return next();
}

module.exports = {
  authenticateToken,
  requireAdmin,
  getJwtSecret,
};
