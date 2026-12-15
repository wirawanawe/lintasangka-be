const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
const { getJwtSecret } = require('../middleware/auth');

function signToken(user) {
  return jwt.sign(
    { userId: user.id, role: user.role },
    getJwtSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function getUserStats(userId) {
  const [attemptStats] = await pool.execute(
    `SELECT COUNT(*) AS total_attempts,
            COALESCE(SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END), 0) AS correct_attempts
     FROM user_attempts
     WHERE user_id = ?`,
    [userId]
  );

  const [activeErrors] = await pool.execute(
    `SELECT COUNT(*) AS active_error_count
     FROM (
       SELECT ua.question_id,
              SUBSTRING_INDEX(GROUP_CONCAT(ua.is_correct ORDER BY ua.created_at DESC, ua.id DESC), ',', 1) AS latest_correct,
              SUM(CASE WHEN ua.is_correct = 0 THEN 1 ELSE 0 END) AS wrong_count
       FROM user_attempts ua
       WHERE ua.user_id = ?
       GROUP BY ua.question_id
       HAVING wrong_count > 0 AND latest_correct = '0'
     ) AS unresolved`,
    [userId]
  );

  return {
    total_attempts: Number(attemptStats[0]?.total_attempts || 0),
    correct_attempts: Number(attemptStats[0]?.correct_attempts || 0),
    active_error_count: Number(activeErrors[0]?.active_error_count || 0),
  };
}

async function register(req, res, next) {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Nama minimal 2 karakter.' });
    }
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Format email tidak valid.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password minimal 6 karakter.' });
    }

    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    if (existing.length) {
      return res.status(409).json({ error: 'Email sudah terdaftar. Silakan masuk.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES (?, ?, ?, 'student')`,
      [name, email, passwordHash]
    );

    const user = {
      id: result.insertId,
      name,
      email,
      role: 'student',
    };

    const token = signToken(user);
    return res.status(201).json({
      token,
      user: { ...user, stats: { total_attempts: 0, correct_attempts: 0, active_error_count: 0 } },
    });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email dan password wajib diisi.' });
    }

    const [rows] = await pool.execute(
      `SELECT id, name, email, password_hash, role, created_at
       FROM users
       WHERE email = ?
       LIMIT 1`,
      [email]
    );

    if (!rows.length) {
      return res.status(401).json({ error: 'Email atau password salah.' });
    }

    const found = rows[0];
    const valid = await bcrypt.compare(password, found.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Email atau password salah.' });
    }

    const user = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
      created_at: found.created_at,
    };

    const stats = await getUserStats(user.id);
    const token = signToken(user);

    return res.json({ token, user: { ...user, stats } });
  } catch (err) {
    return next(err);
  }
}

async function me(req, res, next) {
  try {
    const stats = await getUserStats(req.user.id);
    return res.json({
      user: {
        ...req.user,
        stats,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: 'Nama harus antara 2 hingga 120 karakter.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Format email tidak valid.' });
    }

    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE email = ? AND id <> ? LIMIT 1',
      [email, req.user.id]
    );
    if (existing.length) {
      return res.status(409).json({ error: 'Email sudah digunakan oleh akun lain.' });
    }

    await pool.execute(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, req.user.id]
    );

    const stats = await getUserStats(req.user.id);
    return res.json({
      message: 'Profil berhasil diperbarui.',
      user: {
        id: req.user.id,
        name,
        email,
        role: req.user.role,
        created_at: req.user.created_at,
        stats,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function changePassword(req, res, next) {
  try {
    const currentPassword = String(req.body?.current_password || '');
    const newPassword = String(req.body?.new_password || '');
    const confirmPassword =
      req.body?.confirm_password !== undefined ? String(req.body.confirm_password) : undefined;

    if (!currentPassword) {
      return res.status(400).json({ error: 'Password saat ini wajib diisi.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'Password baru minimal 6 karakter.' });
    }
    if (confirmPassword !== undefined && newPassword !== confirmPassword) {
      return res.status(400).json({ error: 'Konfirmasi password baru tidak cocok.' });
    }
    if (newPassword === currentPassword) {
      return res.status(400).json({ error: 'Password baru harus berbeda dari password saat ini.' });
    }

    const [rows] = await pool.execute(
      'SELECT password_hash FROM users WHERE id = ? LIMIT 1',
      [req.user.id]
    );
    if (!rows.length) {
      return res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
    }

    const valid = await bcrypt.compare(currentPassword, rows[0].password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Password saat ini salah.' });
    }

    const newHash = await bcrypt.hash(newPassword, 10);
    await pool.execute('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, req.user.id]);

    return res.json({ message: 'Password berhasil diperbarui.' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  register,
  login,
  me,
  updateProfile,
  changePassword,
};
