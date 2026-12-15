require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { pingDatabase } = require('./config/db');

const authRoutes = require('./routes/auth');
const curriculumRoutes = require('./routes/curriculum');
const topicsRoutes = require('./routes/topics');
const quizRoutes = require('./routes/quiz');
const adminRoutes = require('./routes/admin');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:6660')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await pingDatabase();
    return res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    return res.status(503).json({ status: 'degraded', database: 'disconnected', error: err.message });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/curriculum', curriculumRoutes);
app.use('/api/topics', topicsRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/admin', adminRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint tidak ditemukan.' });
});

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    error: err.message || 'Terjadi kesalahan internal pada server.',
  });
});

if (require.main === module) {
  const port = Number(process.env.PORT || 6661);
  app.listen(port, () => {
    console.log(`LintasAngka Backend API berjalan di http://localhost:${port}`);
  });
}

module.exports = app;
