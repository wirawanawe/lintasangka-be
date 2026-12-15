const { generateSdVisualAndStory } = require('./visual_story_sd');
const { generateSmpSmaVisualAndStory } = require('./visual_story_smp_sma');

function extractDiagramJsonBlocks(md) {
  const blocks = [];
  const regex = /```diagram\s*\n([\s\S]*?)```/g;
  let match;
  while ((match = regex.exec(String(md || ''))) !== null) {
    blocks.push(match[1].trim());
  }
  return blocks;
}

function validateVisualAndStoryQuestions(items) {
  if (!Array.isArray(items) || items.length !== 1200) {
    throw new Error(
      `Expected 1200 visual+story questions, got ${Array.isArray(items) ? items.length : typeof items}`
    );
  }

  let visualCount = 0;
  let storyCount = 0;

  items.forEach((q, idx) => {
    if (!q || typeof q !== 'object') {
      throw new Error(`Item #${idx} bukan objek yang valid`);
    }
    if (!Number.isInteger(q.topic_id) || q.topic_id < 1 || q.topic_id > 100) {
      throw new Error(`Item #${idx} topic_id tidak valid: ${q.topic_id}`);
    }
    if (q.question_style === 'visual') {
      visualCount += 1;
      const diagrams = extractDiagramJsonBlocks(q.body_md);
      if (diagrams.length === 0) {
        throw new Error(`Visual item #${idx} (topic_id=${q.topic_id}) tidak memiliki blok diagram`);
      }
      for (const raw of diagrams) {
        try {
          JSON.parse(raw);
        } catch (err) {
          throw new Error(
            `Visual item #${idx} (topic_id=${q.topic_id}) memiliki JSON diagram invalid: ${err.message}`
          );
        }
      }
    } else if (q.question_style === 'story') {
      storyCount += 1;
    } else {
      throw new Error(`Item #${idx} question_style tidak valid: ${q.question_style}`);
    }

    if (q.question_type === 'mcq') {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        throw new Error(`MCQ item #${idx} (topic_id=${q.topic_id}) harus memiliki 4 opsi`);
      }
      const unique = new Set(q.options);
      if (unique.size !== 4) {
        throw new Error(
          `MCQ item #${idx} (topic_id=${q.topic_id}) memiliki opsi duplikat: ${JSON.stringify(q.options)}`
        );
      }
      if (!unique.has(q.correct_answer)) {
        throw new Error(
          `MCQ item #${idx} (topic_id=${q.topic_id}) kunci "${q.correct_answer}" tidak ada di opsi: ${JSON.stringify(q.options)}`
        );
      }
    }

    const texts = [q.body_md, q.correct_answer, q.standard_md, q.trick_md, ...(q.hints || [])];
    for (const t of texts) {
      const s = String(t ?? '');
      if (!s || /\bundefined\b/.test(s) || /\bNaN\b/.test(s)) {
        throw new Error(
          `Item #${idx} (topic_id=${q.topic_id}, style=${q.question_style}) mengandung teks kosong/undefined/NaN`
        );
      }
    }
  });

  if (visualCount !== 600 || storyCount !== 600) {
    throw new Error(`Expected 600 visual + 600 story, got ${visualCount} visual + ${storyCount} story`);
  }

  return items;
}

function buildAllVisualAndStoryQuestions() {
  const sd = generateSdVisualAndStory();
  const smpSma = generateSmpSmaVisualAndStory();
  return validateVisualAndStoryQuestions([...sd, ...smpSma]);
}

module.exports = {
  buildAllVisualAndStoryQuestions,
  validateVisualAndStoryQuestions,
  extractDiagramJsonBlocks,
};
