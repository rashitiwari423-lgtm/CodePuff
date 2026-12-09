import { PDF_WORLDS } from '../curriculumData.js';

/**
 * Normalizes question type aliases so future Class 1-2 content packs can use either
 * curriculumData keys ('multipleChoice', 'pathCoding', 'oddOneOut') or Phase 4 names.
 */
export function normalizeQuestionType(rawType) {
  switch (rawType) {
    case 'mathMCQ':
    case 'themedMCQ':
    case 'multipleChoice':
      return 'mathMCQ';
    case 'pathCoding':
    case 'coding':
      return 'pathCoding';
    case 'visualReasoning':
    case 'oddOneOut':
      return 'visualReasoning';
    default:
      return 'mathMCQ';
  }
}

export const ALL_QUESTIONS = PDF_WORLDS.flatMap((world) =>
  world.lessons.flatMap((lesson) =>
    (lesson.questions || []).map((q) => ({
      ...q,
      worldId: world.id,
      lessonId: lesson.id,
      normalizedType: normalizeQuestionType(q.type),
    }))
  )
);

export const MATH_QUESTIONS = ALL_QUESTIONS.filter(
  (q) => q.normalizedType === 'mathMCQ'
);

export const CODING_QUESTIONS = ALL_QUESTIONS.filter(
  (q) => q.normalizedType === 'pathCoding'
);

export const REASONING_QUESTIONS = ALL_QUESTIONS.filter(
  (q) => q.normalizedType === 'visualReasoning'
);
