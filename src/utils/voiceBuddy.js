import { ALL_QUESTIONS } from '../data/questions/questionBank.js';

/**
 * Spoken number & Class 1-2 keyword normalization tables for forgiving,
 * child-friendly voice answer evaluation.
 */
const NUMBER_WORD_MAP = {
  zero: '0',
  oh: '0',
  one: '1',
  won: '1',
  two: '2',
  to: '2',
  too: '2',
  three: '3',
  tree: '3',
  four: '4',
  for: '4',
  fore: '4',
  five: '5',
  six: '6',
  sicks: '6',
  seven: '7',
  eight: '8',
  ate: '8',
  nine: '9',
  ten: '10',
  eleven: '11',
  twelve: '12',
  thirteen: '13',
  fourteen: '14',
  fifteen: '15',
  sixteen: '16',
  seventeen: '17',
  eighteen: '18',
  nineteen: '19',
  twenty: '20',
};

const SPOKEN_FILLER_REGEX =
  /\b(i think|it is|its|it's|the answer is|answer is|equals|equal to|maybe|uh|um)\b/gi;

export function normalizeSpokenText(rawText) {
  const cleaned = String(rawText || '')
    .toLowerCase()
    .replace(/[.,!?;:'"()-]/g, ' ')
    .replace(SPOKEN_FILLER_REGEX, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const tokens = cleaned
    .split(' ')
    .filter(Boolean)
    .map((tok) => NUMBER_WORD_MAP[tok] || tok);

  return {
    cleaned,
    normalized: tokens.join(' '),
    tokens,
  };
}

/**
 * Builds voice-compatible prompts directly from the Phase 4 Question Engine
 * while supporting standalone voice questions too.
 */
export const CALL_BUDDY_PROMPTS = [
  {
    id: 'voice-math-1',
    type: 'voice',
    question: 'I see 3 apples here! How many more apples do we need to make 5?',
    expectedAnswers: ['2', 'two'],
    quickChoices: ['2', '3', '4'],
    visual: {
      kind: 'addMissing',
      emoji: '🍎',
      leftCount: 3,
      targetTotal: 5,
      equation: '3 + ? = 5',
    },
    praise: 'Awesome! 3 plus 2 equals 5!',
    hint: 'Count up from 3: 4, 5! Try saying 2.',
  },
  {
    id: 'voice-math-2',
    type: 'voice',
    question: 'Pip has 3 apples. How many more to make 7?',
    expectedAnswers: ['4', 'four'],
    quickChoices: ['3', '4', '5'],
    visual: {
      kind: 'addMissing',
      emoji: '🍎',
      leftCount: 3,
      targetTotal: 7,
      equation: '3 + ? = 7',
    },
    praise: 'Woohoo! 3 plus 4 is 7! You are a math star!',
    hint: 'Count from 3 up to 7 on your fingers!',
  },
  {
    id: 'voice-logic-1',
    type: 'voice',
    question: 'Which shape has 3 sides: a circle, a square, or a triangle?',
    expectedAnswers: ['triangle', 'green triangle'],
    quickChoices: ['Circle', 'Square', 'Triangle'],
    visual: null,
    praise: 'Yay! A triangle has 3 sides! Great thinking!',
    hint: 'Think of a slice of pizza with 3 corners!',
  },
];

export function resolveVoicePromptsForLesson(lessonId) {
  if (!lessonId) return CALL_BUDDY_PROMPTS;
  const fromLesson = ALL_QUESTIONS.filter(
    (q) =>
      q.lessonId === lessonId &&
      (q.normalizedType === 'mathMCQ' || q.normalizedType === 'visualReasoning')
  ).map((q) => {
    const matchedOpt = Array.isArray(q.options)
      ? q.options.find(
          (o) => typeof o === 'object' && String(o.id) === String(q.answer)
        )
      : null;

    const answerLabel = matchedOpt?.label || String(q.answer);
    const quickChoices = Array.isArray(q.options)
      ? q.options.slice(0, 4).map((o) => (typeof o === 'object' ? o.label || o.text || o.id : String(o)))
      : ['2', '3', '4'];

    return {
      id: q.id,
      type: 'voice',
      question: q.prompt,
      expectedAnswers: [String(q.answer), answerLabel].filter(Boolean),
      quickChoices,
      visual: q.visual || null,
      praise: `Woohoo! "${answerLabel}" is right!`,
      hint: 'Take a look at the picture and try one more time!',
    };
  });

  return fromLesson.length > 0 ? fromLesson : CALL_BUDDY_PROMPTS;
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

/**
 * Starts browser speech recognition cleanly on explicit user gesture only,
 * returning a safe handle to stop/cleanup listeners.
 */
export function startVoiceListener({ onResult, onError, onEnd }) {
  if (!isSpeechRecognitionSupported()) {
    onError?.('unsupported');
    return null;
  }

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new Recognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  recognition.onresult = (event) => {
    const alts = [];
    const firstResult = event?.results?.[0];
    if (firstResult) {
      for (let i = 0; i < firstResult.length; i += 1) {
        if (firstResult[i]?.transcript) alts.push(firstResult[i].transcript.trim());
      }
    }
    onResult?.(alts[0] || '', alts);
  };

  recognition.onerror = (event) => {
    const code = event?.error || 'unknown';
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      onError?.('permission_denied');
    } else if (code === 'no-speech') {
      onError?.('no_speech');
    } else {
      onError?.('listen_failed');
    }
  };

  recognition.onend = () => {
    onEnd?.();
  };

  try {
    recognition.start();
  } catch {
    onError?.('listen_failed');
    return null;
  }
  return recognition;
}

/**
 * Evaluates spoken transcript against expected answers or numeric equivalents.
 */
export function evaluateVoiceResponse(promptItem, rawTranscript, alternatives = []) {
  const candidates = [rawTranscript, ...alternatives].filter(Boolean);
  const expectedList = (
    promptItem?.expectedAnswers ||
    promptItem?.accepted ||
    (promptItem?.answer !== undefined ? [String(promptItem.answer)] : [])
  ).map((ans) => normalizeSpokenText(ans).normalized);

  for (const candidate of candidates) {
    const { normalized, tokens } = normalizeSpokenText(candidate);
    const hit = expectedList.some(
      (exp) =>
        exp &&
        (normalized === exp ||
          tokens.includes(exp) ||
          normalized.includes(exp))
    );
    if (hit) {
      return { matched: true, transcript: candidate };
    }
  }

  return { matched: false, transcript: rawTranscript };
}
