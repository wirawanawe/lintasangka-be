const crypto = require('crypto');
const { getJwtSecret } = require('../middleware/auth');
const { SD_TOPICS, generateOneVariant } = require('../../database/sd_curriculum');
const { SMP_SMA_TOPICS, generateOneSmpSmaVariant } = require('../../database/smp_sma_curriculum');
const { buildSdVisual, buildSdStory } = require('../../database/visual_story_sd');
const { buildSmpSmaVisual, buildSmpSmaStory } = require('../../database/visual_story_smp_sma');

const TOPIC_SPEC_BY_ID = new Map();
const TOPIC_SPEC_BY_SLUG = new Map();

for (const t of SD_TOPICS) {
  const entry = { topic: t, isSd: true };
  TOPIC_SPEC_BY_ID.set(t.id, entry);
  TOPIC_SPEC_BY_SLUG.set(t.slug, entry);
}

for (const t of SMP_SMA_TOPICS) {
  const entry = { topic: t, isSd: false };
  TOPIC_SPEC_BY_ID.set(t.id, entry);
  TOPIC_SPEC_BY_SLUG.set(t.slug, entry);
}

function getEncryptionKey() {
  return crypto.createHash('sha256').update(getJwtSecret()).digest();
}

function encryptDynamicToken(payload) {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const json = Buffer.from(JSON.stringify(payload), 'utf8');
  const encrypted = Buffer.concat([cipher.update(json), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return Buffer.concat([iv, authTag, encrypted]).toString('base64url');
}

function decryptDynamicToken(token) {
  try {
    const buf = Buffer.from(String(token || ''), 'base64url');
    if (buf.length < 29) {
      throw new Error('Token terlalu pendek');
    }
    const iv = buf.subarray(0, 12);
    const authTag = buf.subarray(12, 28);
    const ciphertext = buf.subarray(28);
    const key = getEncryptionKey();
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return JSON.parse(decrypted.toString('utf8'));
  } catch {
    const err = new Error('Token soal dinamis tidak valid atau rusak. Muat soal baru.');
    err.statusCode = 400;
    throw err;
  }
}

function cryptoRng() {
  return crypto.randomInt(0, 0x100000000) / 0x100000000;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickVisualOrStoryQuestions(spec, styleKind, targetCount, difficulty, batchBodies, avoidSet) {
  const builder = spec.isSd
    ? styleKind === 'visual'
      ? buildSdVisual
      : buildSdStory
    : styleKind === 'visual'
    ? buildSmpSmaVisual
    : buildSmpSmaStory;

  const candidates = shuffleArray([0, 1, 2, 3, 4, 5]).map((k) => builder(spec.topic, k, cryptoRng));

  const picked = [];
  const tryTake = (list, requireDiff, respectAvoid) => {
    for (const q of list) {
      if (picked.length >= targetCount) break;
      if (requireDiff && difficulty && q.difficulty !== difficulty) continue;
      if (batchBodies.has(q.body_md)) continue;
      if (respectAvoid && avoidSet.has(q.body_md)) continue;
      batchBodies.add(q.body_md);
      picked.push(q);
    }
  };

  tryTake(candidates, true, true);
  tryTake(candidates, true, false);
  if (difficulty && picked.length < targetCount) {
    tryTake(candidates, false, true);
    tryTake(candidates, false, false);
  }

  return picked;
}

function pickStandardQuestions(spec, targetCount, difficulty, batchBodies, avoidSet) {
  const gen = spec.isSd ? generateOneVariant : generateOneSmpSmaVariant;
  const picked = [];
  const diffOffset =
    difficulty === 'easy' ? 0 : difficulty === 'medium' ? 1 : difficulty === 'hard' ? 2 : null;

  const sampleOnce = () => {
    let idx = crypto.randomInt(0, 500000);
    if (diffOffset !== null) {
      idx = idx - (idx % 3) + diffOffset;
    }
    return gen(spec.topic, idx, cryptoRng);
  };

  for (let slot = 0; slot < targetCount; slot++) {
    let chosen = null;
    let fallbackUnique = null;

    for (let attempt = 0; attempt < 250; attempt++) {
      const q = sampleOnce();
      const diffMatches = !difficulty || q.difficulty === difficulty;
      if (batchBodies.has(q.body_md)) continue;

      if (!fallbackUnique && (!avoidSet.has(q.body_md) || attempt > 180)) {
        fallbackUnique = q;
      }

      if (diffMatches && (!avoidSet.has(q.body_md) || attempt > 180)) {
        chosen = q;
        break;
      }
    }

    const finalQ = chosen || fallbackUnique || sampleOnce();
    if (!batchBodies.has(finalQ.body_md) || chosen || fallbackUnique) {
      batchBodies.add(finalQ.body_md);
      picked.push({ ...finalQ, question_style: 'standard' });
    }
  }

  return picked;
}

/**
 * Menghasilkan batch soal dinamis real-time untuk 100 topik bawaan.
 * Mengembalikan null apabila topik berasal dari Admin CMS kustom.
 */
function generateDynamicBatch({
  topicId,
  topicSlug,
  curriculaMap,
  limit = 15,
  difficulty = null,
  style = null,
  excludeBodies = [],
}) {
  const spec = TOPIC_SPEC_BY_ID.get(Number(topicId)) || TOPIC_SPEC_BY_SLUG.get(String(topicSlug || ''));
  if (!spec) {
    return null;
  }

  const effectiveLimit = Math.max(1, Math.min(50, Number(limit) || 15));
  const batchBodies = new Set();
  const avoidSet = new Set(Array.isArray(excludeBodies) ? excludeBodies : []);

  let rawQuestions = [];
  if (style === 'visual' || style === 'story') {
    rawQuestions = pickVisualOrStoryQuestions(
      spec,
      style,
      Math.min(6, effectiveLimit),
      difficulty,
      batchBodies,
      avoidSet
    );
  } else if (style === 'standard') {
    rawQuestions = pickStandardQuestions(spec, effectiveLimit, difficulty, batchBodies, avoidSet);
  } else {
    const visualTarget = Math.min(6, Math.max(1, Math.round(effectiveLimit * 0.2)));
    const storyTarget = Math.min(6, Math.max(1, Math.round(effectiveLimit * 0.2)));
    const visualQs = pickVisualOrStoryQuestions(
      spec,
      'visual',
      visualTarget,
      difficulty,
      batchBodies,
      avoidSet
    );
    const storyQs = pickVisualOrStoryQuestions(
      spec,
      'story',
      storyTarget,
      difficulty,
      batchBodies,
      avoidSet
    );
    const remaining = Math.max(0, effectiveLimit - visualQs.length - storyQs.length);
    const standardQs = pickStandardQuestions(spec, remaining, difficulty, batchBodies, avoidSet);
    rawQuestions = shuffleArray([...visualQs, ...storyQs, ...standardQs]);
  }

  if (rawQuestions.length === 0) {
    return null;
  }

  const fallbackCurriculum = curriculaMap && curriculaMap.size > 0
    ? Array.from(curriculaMap.values())[0]
    : { id: 3, code: 'MERDEKA', name: 'Kurikulum Merdeka' };

  const baseId = (Date.now() % 100000000) * 100 + crypto.randomInt(0, 99);

  return rawQuestions.map((q, idx) => {
    const mappedCur =
      curriculaMap && curriculaMap.has(q.curriculum_id)
        ? curriculaMap.get(q.curriculum_id)
        : fallbackCurriculum;

    const secretPayload = {
      topic_id: Number(topicId) || spec.topic.id,
      curriculum_id: mappedCur.id,
      difficulty: q.difficulty || 'medium',
      question_type: q.question_type || 'mcq',
      question_style: q.question_style || 'standard',
      body_md: q.body_md,
      options: q.question_type === 'mcq' ? q.options || [] : null,
      correct_answer: String(q.correct_answer),
      hints: q.hints || [],
      standard_md: q.standard_md || '',
      standard_sec: Number(q.standard_sec) || 40,
      trick_md: q.trick_md || '',
      trick_sec: Number(q.trick_sec) || 10,
    };

    return {
      id: -(baseId + idx + 1),
      dynamic_token: encryptDynamicToken(secretPayload),
      is_dynamic: true,
      topic_id: secretPayload.topic_id,
      curriculum_id: mappedCur.id,
      curriculum_code: mappedCur.code,
      curriculum_name: mappedCur.name,
      difficulty: secretPayload.difficulty,
      question_type: secretPayload.question_type,
      question_style: secretPayload.question_style,
      body_md: secretPayload.body_md,
      options: secretPayload.question_type === 'mcq' ? secretPayload.options || [] : [],
      hints: secretPayload.hints,
      last_attempt: null,
    };
  });
}

module.exports = {
  encryptDynamicToken,
  decryptDynamicToken,
  generateDynamicBatch,
};
