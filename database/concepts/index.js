/**
 * Aggregator untuk seluruh 100 topik x target konsep per kelas:
 * - Kelas 1:  3 topik x 34 = 102 konsep
 * - Kelas 2:  8 topik x 13 = 104 konsep
 * - Kelas 3:  9 topik x 12 = 108 konsep
 * - Kelas 4: 14 topik x 8  = 112 konsep
 * - Kelas 5: 13 topik x 8  = 104 konsep
 * - Kelas 6: 13 topik x 8  = 104 konsep
 * - Kelas 7:  7 topik x 15 = 105 konsep
 * - Kelas 8:  6 topik x 17 = 102 konsep
 * - Kelas 9:  5 topik x 20 = 100 konsep
 * - Kelas 10: 7 topik x 15 = 105 konsep
 * - Kelas 11: 8 topik x 13 = 104 konsep
 * - Kelas 12: 7 topik x 15 = 105 konsep
 * Total: 1.255 materi Paham Konsep (100% >= 100 konsep di setiap kelas 1-12).
 */
const { SD_K1_K3_CONCEPTS } = require('./sd_k1_k3');
const { SD_K4_CONCEPTS } = require('./sd_k4');
const { SD_K5_K6_CONCEPTS } = require('./sd_k5_k6');
const { SMP_K7_K9_CONCEPTS } = require('./smp_k7_k9');
const { SMA_K10_K12_CONCEPTS } = require('./sma_k10_k12');
const { SUBTOPICS_SD_K1_K3 } = require('./subtopics_sd_k1_k3');
const { SUBTOPICS_SD_K4_K6 } = require('./subtopics_sd_k4_k6');
const { SUBTOPICS_SMP_SMA } = require('./subtopics_smp_sma');

const CONCEPTS_BY_SLUG = {
  ...SD_K1_K3_CONCEPTS,
  ...SD_K4_CONCEPTS,
  ...SD_K5_K6_CONCEPTS,
  ...SMP_K7_K9_CONCEPTS,
  ...SMA_K10_K12_CONCEPTS,
};

const SUBTOPICS_BY_SLUG = {
  ...SUBTOPICS_SD_K1_K3,
  ...SUBTOPICS_SD_K4_K6,
  ...SUBTOPICS_SMP_SMA,
};

const TARGET_CONCEPTS_PER_GRADE = {
  1: 34,
  2: 13,
  3: 12,
  4: 8,
  5: 8,
  6: 8,
  7: 15,
  8: 17,
  9: 20,
  10: 15,
  11: 13,
  12: 15,
};

const CURRICULUM_NAMES = {
  1: 'KTSP 2006',
  2: 'Kurikulum 2013',
  3: 'Kurikulum Merdeka',
  4: 'Singapore Math',
  5: 'Cambridge International',
  6: 'IB',
  7: 'Common Core (US)',
};

function createConceptRng(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function cleanCaseBody(rawBody) {
  return String(rawBody || '')
    .replace(/,\s*(?:soal|uji|seri|paket|varian)\s*#\d+\)/gi, ')')
    .replace(/\(independen,\s*(?:soal|uji|seri|paket|varian)\s*#\d+\)/gi, '(saling bebas)')
    .replace(/\s*\((?:paket|soal|seri|uji|varian)\s*#\d+\)/gi, '')
    .replace(/\s*\*\(Varian\s*#\d+\)\*/gi, '')
    .replace(/\s*\*\(K\d+-T\d+-\d+\)\*/gi, '')
    .replace(/\s*\*\(Tulis angkanya saja\)\*/gi, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([?!,])/g, '$1')
    .trim();
}

function getConceptMaterialsForTopic(topic, sampleVariantFn, topicTrickInfo = null) {
  const { id: topicId, slug, grade, curricula = [] } = topic;
  const targetCount = TARGET_CONCEPTS_PER_GRADE[grade];
  if (!targetCount) {
    throw new Error(`Grade ${grade} tidak terdaftar di TARGET_CONCEPTS_PER_GRADE`);
  }

  const coreModules = CONCEPTS_BY_SLUG[slug];
  if (!Array.isArray(coreModules) || coreModules.length !== 3) {
    throw new Error(
      `Konsep inti untuk topik "${slug}" (id=${topicId}) harus tepat 3 modul, ditemukan: ${
        Array.isArray(coreModules) ? coreModules.length : 'tidak ada'
      }`
    );
  }

  const expectedExtra = targetCount - 3;
  const subtopics = SUBTOPICS_BY_SLUG[slug];
  if (!Array.isArray(subtopics) || subtopics.length !== expectedExtra) {
    throw new Error(
      `Sub-konsep untuk topik "${slug}" (kelas ${grade}) harus tepat ${expectedExtra} entri, ditemukan: ${
        Array.isArray(subtopics) ? subtopics.length : 'tidak ada'
      }`
    );
  }

  if (typeof sampleVariantFn !== 'function') {
    throw new Error(`sampleVariantFn wajib disediakan untuk topik "${slug}"`);
  }

  const curriculaLabels =
    curricula.map((cid) => CURRICULUM_NAMES[cid] || `Kurikulum #${cid}`).join(' • ') ||
    'Kurikulum Merdeka';

  const topicTrickBlock = topicTrickInfo?.trick
    ? `\n\n---\n\n### ⚡ Trik Cepat Mengerjakan Soal\n\n${topicTrickInfo.trick}`
    : '';
  const topicTrickCondition = topicTrickInfo?.condition || null;

  const result = coreModules.map((mod, idx) => ({
    topic_id: topicId,
    type: 'concept',
    order_index: idx + 1,
    title: mod.title,
    content_md: `${mod.content_md}${topicTrickBlock}`,
    trick_condition: topicTrickCondition,
  }));

  subtopics.forEach(([subTitle, focusExplanation, takeawayNote], idx) => {
    const conceptRng = createConceptRng(topicId * 997 + idx * 31 + 17);
    const sample = sampleVariantFn(1500 + idx * 7, conceptRng);
    const cleanedBody = cleanCaseBody(sample.body_md);
    const hintsMd = (sample.hints || [])
      .map((h, hIdx) => `${hIdx + 1}. **Petunjuk ${hIdx + 1}:** ${h}`)
      .join('\n');
    const quickTrickMd = sample.trick_md
      ? `\n\n**⚡ Trik Cepat Mengerjakan (~${sample.trick_sec || 10} detik):**\n${sample.trick_md}`
      : '';

    const contentMd = [
      `### Fokus Konsep\n\n${focusExplanation}`,
      `### Bedah Kasus Terbimbing\n\n**Contoh Kasus:** ${cleanedBody}\n\n**Langkah Penyelesaian:**\n${hintsMd}\n\n**Uraian Matematis:**\n${sample.standard_md}${quickTrickMd}\n\n**Hasil Akhir:** **${sample.correct_answer}**`,
      `> **Catatan Penting & Poin Kunci:** ${takeawayNote}\n\n**Keselarasan Kurikulum (${curriculaLabels}):** Materi kelas ${grade} ini disusun agar selaras dipakai lintas standar nasional maupun internasional.`,
    ].join('\n\n');

    result.push({
      topic_id: topicId,
      type: 'concept',
      order_index: 4 + idx,
      title: subTitle,
      content_md: contentMd,
      trick_condition: topicTrickCondition,
    });
  });

  const seenTitles = new Set();
  for (const item of result) {
    if (/[\$\\]|[\t\r\n\f\b\v]/.test(item.title)) {
      throw new Error(`Judul konsep mengandung karakter terlarang ($/\\/kontrol) di "${slug}": ${item.title}`);
    }
    if (seenTitles.has(item.title)) {
      throw new Error(`Judul konsep duplikat di topik "${slug}": ${item.title}`);
    }
    seenTitles.add(item.title);
  }

  return result;
}

module.exports = {
  CONCEPTS_BY_SLUG,
  SUBTOPICS_BY_SLUG,
  TARGET_CONCEPTS_PER_GRADE,
  getConceptMaterialsForTopic,
};
