/**
 * Builds backend/database/seed.sql cleanly from sd_curriculum.js (60 SD Matematika topics)
 * and smp_sma_curriculum.js (40 SMP-SMA Matematika topics) => 100 Matematika topics total.
 */
const fs = require('fs');
const path = require('path');
const { TARGET_CONCEPTS_PER_GRADE } = require('./concepts');
const { SD_TOPICS, SD_MATERIALS, buildBaseSdQuestions } = require('./sd_curriculum');
const {
  SMP_SMA_TOPICS,
  SMP_SMA_MATERIALS,
  buildBaseSmpSmaQuestions,
} = require('./smp_sma_curriculum');

function createRng(seed = 20261215) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function sqlStr(val) {
  if (val === null || val === undefined) return 'NULL';
  const s = String(val)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "''")
    .replace(/\r/g, '')
    .replace(/\n/g, '\\n');
  return `'${s}'`;
}

function sqlJson(val) {
  if (val === null || val === undefined) return 'NULL';
  return sqlStr(JSON.stringify(val));
}

const grades = Array.from({ length: 12 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: num,
    level: num <= 6 ? 'SD' : num <= 9 ? 'SMP' : 'SMA',
    grade_number: num,
  };
});

const curricula = [
  { id: 1, code: 'KTSP', name: 'KTSP 2006', region_type: 'legacy' },
  { id: 2, code: 'K13', name: 'Kurikulum 2013', region_type: 'legacy' },
  { id: 3, code: 'MERDEKA', name: 'Kurikulum Merdeka', region_type: 'national' },
  { id: 4, code: 'SG_MATH', name: 'Singapore Math', region_type: 'international' },
  { id: 5, code: 'CAMBRIDGE', name: 'Cambridge International', region_type: 'international' },
  { id: 6, code: 'IB', name: 'International Baccalaureate', region_type: 'international' },
  { id: 7, code: 'COMMON_CORE', name: 'Common Core (US)', region_type: 'international' },
];

// Matematika-only platform
const subjects = [{ id: 1, name: 'Matematika', slug: 'matematika', icon_name: 'Calculator' }];

const users = [
  {
    id: 1,
    name: 'Admin Kurikulum',
    email: 'admin@pahamkilat.id',
    password_hash: '$2a$10$9l1wOhLPRvoZWNU491kV3O.mlO4G1WlV1maab9dDv3IcLYK6Cw4aC',
    role: 'admin',
  },
];

const topics = [...SD_TOPICS, ...SMP_SMA_TOPICS];
const materials = [...SD_MATERIALS, ...SMP_SMA_MATERIALS];

const rng = createRng(1010101);
const rawQuestions = [...buildBaseSdQuestions(rng), ...buildBaseSmpSmaQuestions(rng)];
const questions = rawQuestions.map((q, idx) => ({ id: idx + 1, ...q }));

// ---------------- ASSERTIONS BEFORE WRITING seed.sql ----------------
if (subjects.length !== 1) throw new Error('Platform must be Matematika-only (1 subject)');
if (topics.length !== 100) throw new Error(`Expected 100 topics, got ${topics.length}`);
if (materials.length !== 1355) throw new Error(`Expected 1355 materials, got ${materials.length}`);
if (questions.length !== 100) throw new Error(`Expected 100 flagship questions, got ${questions.length}`);

const coveredGrades = new Set();
const coveredCurricula = new Set();
for (const t of topics) {
  if (t.subject_id !== 1) throw new Error(`Topic ${t.id} must have subject_id=1`);
  for (const [cid, gid] of t.mappings) {
    coveredCurricula.add(cid);
    coveredGrades.add(gid);
  }
}
for (let g = 1; g <= 12; g++) {
  if (!coveredGrades.has(g)) throw new Error(`Grade ${g} is missing from topic_curricula!`);
}
for (let c = 1; c <= curricula.length; c++) {
  if (!coveredCurricula.has(c)) throw new Error(`Curriculum ${c} is missing from topic_curricula!`);
}

const conceptsByGrade = new Map();
for (const t of topics) {
  const tConcepts = materials.filter((m) => m.topic_id === t.id && m.type === 'concept');
  const tTricks = materials.filter((m) => m.topic_id === t.id && m.type === 'trick');
  const tQuestions = questions.filter((q) => q.topic_id === t.id);
  const expectedForTopic = TARGET_CONCEPTS_PER_GRADE[t.grade];
  if (tConcepts.length !== expectedForTopic) {
    throw new Error(
      `Topic ${t.id} (${t.title}, K${t.grade}) must have ${expectedForTopic} concept materials, got ${tConcepts.length}`
    );
  }
  conceptsByGrade.set(t.grade, (conceptsByGrade.get(t.grade) || 0) + tConcepts.length);
  for (const c of tConcepts) {
    if (!c.title || c.title.trim().length < 5) {
      throw new Error(`Topic ${t.id} concept title too short`);
    }
    if (!c.content_md || c.content_md.trim().length < 200) {
      throw new Error(`Topic ${t.id} concept "${c.title}" content_md too short (${(c.content_md || '').length})`);
    }
  }
  if (!tTricks.length) throw new Error(`Topic ${t.id} (${t.title}) missing trick material`);
  for (const tr of tTricks) {
    if (!tr.trick_condition) throw new Error(`Trick "${tr.title}" missing trick_condition`);
  }
  if (tQuestions.length < 1) {
    throw new Error(`Topic ${t.id} (${t.title}) needs >= 1 flagship question`);
  }
}
for (let g = 1; g <= 12; g++) {
  const cnt = conceptsByGrade.get(g) || 0;
  if (cnt < 100) {
    throw new Error(`Grade ${g} must have >= 100 concept materials, got ${cnt}`);
  }
}

for (const q of questions) {
  if (!Array.isArray(q.hints) || q.hints.length < 1) {
    throw new Error(`Question ${q.id} needs >= 1 hint`);
  }
  if (q.question_type === 'mcq') {
    if (!Array.isArray(q.options) || q.options.length < 4 || !q.options.includes(q.correct_answer)) {
      throw new Error(`Question ${q.id} MCQ mismatch: ${q.correct_answer}`);
    }
  }
  if (!q.standard_md || !q.trick_md) {
    throw new Error(`Question ${q.id} missing standard or trick solution`);
  }
}

// ---------------- BUILD SQL OUTPUT ----------------
const lines = [];
lines.push(
  `-- LintasAngka Seed Data (${topics.length} Topik Matematika [60 SD + 40 SMP-SMA], Kelas 1-12, ${questions.length} Soal Utama)`
);
lines.push('-- Idempotent seed: aman dijalankan ulang via `npm run db:setup`.');
lines.push('-- Akun Admin CMS: admin@pahamkilat.id / admin123 (Siswa mendaftar lewat /register).');
lines.push('');
lines.push('SET NAMES utf8mb4;');
lines.push('SET FOREIGN_KEY_CHECKS = 0;');
lines.push('');
lines.push('DELETE FROM user_attempts;');
lines.push('DELETE FROM question_solutions;');
lines.push('DELETE FROM questions;');
lines.push('DELETE FROM materials;');
lines.push('DELETE FROM topic_curricula;');
lines.push('DELETE FROM topics;');
lines.push('DELETE FROM users;');
lines.push('DELETE FROM subjects;');
lines.push('DELETE FROM curricula;');
lines.push('DELETE FROM grades;');
lines.push('');

lines.push('-- 1. Jenjang & Kelas (1 SD - 12 SMA)');
lines.push('INSERT INTO grades (id, level, grade_number) VALUES');
lines.push(
  grades.map((g) => `(${g.id}, ${sqlStr(g.level)}, ${g.grade_number})`).join(',\n') + ';'
);
lines.push('');

lines.push('-- 2. Kurikulum Lintas Negara & Era (7 Kurikulum)');
lines.push('INSERT INTO curricula (id, code, name, region_type) VALUES');
lines.push(
  curricula
    .map((c) => `(${c.id}, ${sqlStr(c.code)}, ${sqlStr(c.name)}, ${sqlStr(c.region_type)})`)
    .join(',\n') + ';'
);
lines.push('');

lines.push('-- 3. Mata Pelajaran (Khusus Matematika)');
lines.push('INSERT INTO subjects (id, name, slug, icon_name) VALUES');
lines.push(
  subjects
    .map((s) => `(${s.id}, ${sqlStr(s.name)}, ${sqlStr(s.slug)}, ${sqlStr(s.icon_name)})`)
    .join(',\n') + ';'
);
lines.push('');

lines.push('-- 4. Pengguna Admin CMS');
lines.push('INSERT INTO users (id, name, email, password_hash, role) VALUES');
lines.push(
  users
    .map(
      (u) =>
        `(${u.id}, ${sqlStr(u.name)}, ${sqlStr(u.email)}, ${sqlStr(u.password_hash)}, ${sqlStr(
          u.role
        )})`
    )
    .join(',\n') + ';'
);
lines.push('');

lines.push(`-- 5. Topik Matematika Lintas Kurikulum (${topics.length} Topik)`);
lines.push('INSERT INTO topics (id, subject_id, parent_topic_id, title, slug, description) VALUES');
lines.push(
  topics
    .map(
      (t) =>
        `(${t.id}, ${t.subject_id}, NULL, ${sqlStr(t.title)}, ${sqlStr(t.slug)}, ${sqlStr(
          t.description
        )})`
    )
    .join(',\n') + ';'
);
lines.push('');

lines.push('-- 6. Pemetaan Topic -> Curricula & Grades');
const tcTuples = [];
for (const t of topics) {
  for (const [cid, gid] of t.mappings) {
    tcTuples.push(`(${t.id}, ${cid}, ${gid})`);
  }
}
lines.push('INSERT INTO topic_curricula (topic_id, curriculum_id, grade_id) VALUES');
lines.push(tcTuples.join(',\n') + ';');
lines.push('');

lines.push(`-- 7. Materi Konsep & Trik Cepat (${materials.length} Materi)`);
lines.push('INSERT INTO materials (id, topic_id, type, title, content_md, trick_condition, order_index) VALUES');
lines.push(
  materials
    .map(
      (m, idx) =>
        `(${idx + 1}, ${m.topic_id}, ${sqlStr(m.type)}, ${sqlStr(m.title)}, ${sqlStr(
          m.content_md
        )}, ${sqlStr(m.trick_condition)}, ${m.order_index})`
    )
    .join(',\n') + ';'
);
lines.push('');

lines.push(`-- 8. Bank Soal Utama (${questions.length} Soal Lengkap dengan Hints)`);
lines.push(
  'INSERT INTO questions (id, topic_id, curriculum_id, difficulty, question_type, question_style, body_md, options_json, correct_answer, hints_json) VALUES'
);
lines.push(
  questions
    .map(
      (q) =>
        `(${q.id}, ${q.topic_id}, ${q.curriculum_id}, ${sqlStr(q.difficulty)}, ${sqlStr(
          q.question_type
        )}, ${sqlStr(q.question_style || 'standard')}, ${sqlStr(q.body_md)}, ${sqlJson(
          q.options
        )}, ${sqlStr(q.correct_answer)}, ${sqlJson(q.hints)})`
    )
    .join(',\n') + ';'
);
lines.push('');

lines.push(`-- 9. Pembahasan Dual-Mode (${questions.length * 2} Pembahasan Standard vs Trick)`);
lines.push('INSERT INTO question_solutions (question_id, method_type, steps_md, estimated_seconds) VALUES');
const solTuples = [];
for (const q of questions) {
  solTuples.push(`(${q.id}, 'standard', ${sqlStr(q.standard_md)}, ${q.standard_sec})`);
  solTuples.push(`(${q.id}, 'trick', ${sqlStr(q.trick_md)}, ${q.trick_sec})`);
}
lines.push(solTuples.join(',\n') + ';');
lines.push('');

lines.push('SET FOREIGN_KEY_CHECKS = 1;');
lines.push('');

const outPath = path.join(__dirname, 'seed.sql');
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(
  `✓ Generated ${outPath}: ${topics.length} topics, ${materials.length} materials, ${questions.length} questions, ${solTuples.length} solutions.`
);
