import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Canonical Phase 8 Mood Model aligned with PDF Page 24:
 * - Question / Round flow: thinking -> excited | oops -> proud
 * - Room Care flow: happy -> bored -> grumpy -> sad -> sick
 * - Call speaking companion state: talking
 */
export const CANONICAL_MOOD_IDS = [
  'happy',
  'excited',
  'thinking',
  'oops',
  'proud',
  'bored',
  'grumpy',
  'sad',
  'sick',
];

export const CHARACTER_MOODS = {
  happy: {
    id: 'happy',
    label: 'Happy',
    category: 'room',
    speech: 'This room looks great!',
    motionClass: 'animate-puff-float-slow',
    soundEffect: null,
    pillBg: '#DCFCE7',
    pillText: '#15803D',
    roomPercent: 100,
  },
  excited: {
    id: 'excited',
    label: 'Excited',
    category: 'question',
    speech: 'Yay! You got it!',
    motionClass: 'animate-puff-pip-hop',
    soundEffect: 'correct',
    pillBg: '#FEF08A',
    pillText: '#854D0E',
    roomPercent: 100,
  },
  thinking: {
    id: 'thinking',
    label: 'Thinking',
    category: 'question',
    speech: "Let's think...",
    motionClass: 'animate-puff-pip-breathe',
    soundEffect: null,
    pillBg: '#E0E7FF',
    pillText: '#3730A3',
    roomPercent: null,
  },
  oops: {
    id: 'oops',
    label: 'Oops',
    category: 'question',
    speech: "Almost! Let's try again!",
    motionClass: 'animate-puff-gentle-wiggle',
    soundEffect: 'wrong',
    pillBg: '#FFE4E8',
    pillText: '#BE123C',
    roomPercent: null,
  },
  proud: {
    id: 'proud',
    label: 'Proud',
    category: 'question',
    speech: 'Look at you! Amazing!',
    motionClass: 'animate-puff-float-slow',
    soundEffect: 'levelComplete',
    pillBg: '#FEF3C7',
    pillText: '#B45309',
    roomPercent: 100,
  },
  bored: {
    id: 'bored',
    label: 'Bored',
    category: 'room',
    speech: "Let's tidy up a little.",
    motionClass: '',
    soundEffect: null,
    pillBg: '#FEF3C7',
    pillText: '#B45309',
    roomPercent: 80,
  },
  grumpy: {
    id: 'grumpy',
    label: 'Grumpy',
    category: 'room',
    speech: "Uh-oh... it's getting messy.",
    motionClass: '',
    soundEffect: null,
    pillBg: '#FFEDD5',
    pillText: '#C2410C',
    roomPercent: 60,
  },
  sad: {
    id: 'sad',
    label: 'Sad',
    category: 'room',
    speech: 'My room is so messy... help me?',
    motionClass: '',
    soundEffect: null,
    pillBg: '#DBEAFE',
    pillText: '#1D4ED8',
    roomPercent: 32,
  },
  sick: {
    id: 'sick',
    label: 'Sick',
    category: 'room',
    speech: "Achoo! I don't feel very well...",
    motionClass: '',
    soundEffect: null,
    pillBg: '#FCE7F3',
    pillText: '#BE123C',
    roomPercent: 12,
  },
  talking: {
    id: 'talking',
    label: 'Talking',
    category: 'call',
    speech: 'Listen closely!',
    motionClass: 'animate-puff-talking-bob',
    soundEffect: null,
    pillBg: '#EDE9FE',
    pillText: '#5B21B6',
    roomPercent: null,
  },
};

/**
 * Safely validates and resolves any requested mood with fallback to 'happy'.
 */
export function normalizeMood(rawMood) {
  if (rawMood === 'normal') return 'happy';
  if (rawMood && CHARACTER_MOODS[rawMood]) return rawMood;
  if (import.meta?.env?.DEV && rawMood) {
    console.warn(`[MoodEngine] Unknown character mood "${rawMood}", falling back to "happy".`);
  }
  return 'happy';
}

export function getMoodMeta(rawMood) {
  const id = normalizeMood(rawMood);
  return CHARACTER_MOODS[id] || CHARACTER_MOODS.happy;
}

/**
 * Centralized Question / Round mood resolver (PDF Page 24).
 */
export function resolveQuestionMood({ roundState, preferredAskingMood = 'thinking' } = {}) {
  if (roundState === 'correct') return 'excited';
  if (roundState === 'oops') return 'oops';
  if (roundState === 'complete') return 'proud';
  return normalizeMood(preferredAskingMood || 'thinking');
}

/**
 * Centralized Call Buddy state -> mood resolver (Phase 5 + Page 24).
 */
export function resolveCallMood(callState) {
  switch (callState) {
    case 'buddySpeaking':
      return 'talking';
    case 'listening':
    case 'processing':
      return 'thinking';
    case 'correct':
      return 'excited';
    case 'wrong':
      return 'oops';
    case 'ended':
      return 'proud';
    case 'calling':
    case 'connected':
    default:
      return 'happy';
  }
}

/**
 * Centralized Room Care condition -> mood progression resolver:
 * Happy (0 pending) -> Bored (1) -> Grumpy (2) -> Sad (3-4) -> Sick (5+).
 */
export function resolveRoomMood(pendingCount, isCelebratingAction = false) {
  if (isCelebratingAction) {
    return {
      ...CHARACTER_MOODS.excited,
      id: pendingCount <= 0 ? 'proud' : 'excited',
      pillBg: CHARACTER_MOODS.happy.pillBg,
      pillText: CHARACTER_MOODS.happy.pillText,
      percent: pendingCount <= 0 ? 100 : CHARACTER_MOODS[resolveRoomMood(pendingCount, false).id].roomPercent,
      speech: pendingCount <= 0 ? 'My room sparkles! Thank you! ✨' : 'Yay! That looks cleaner!',
    };
  }

  let moodKey = 'happy';
  if (pendingCount <= 0) moodKey = 'happy';
  else if (pendingCount === 1) moodKey = 'bored';
  else if (pendingCount === 2) moodKey = 'grumpy';
  else if (pendingCount <= 4) moodKey = 'sad';
  else moodKey = 'sick';

  const base = CHARACTER_MOODS[moodKey];
  return {
    ...base,
    percent: base.roomPercent,
    speech:
      moodKey === 'happy'
        ? 'Your room looks amazing! ✨'
        : base.speech,
  };
}

/**
 * Reusable stateful Mood Manager hook with automatic timer cleanup
 * for timed transient moods (e.g. Thinking -> Excited -> Thinking).
 */
export function useCharacterMood(initialMood = 'happy') {
  const [mood, setMoodState] = useState(() => normalizeMood(initialMood));
  const timerRef = useRef(null);

  const clearMoodTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearMoodTimer, [clearMoodTimer]);

  const setMood = useCallback(
    (nextMood) => {
      clearMoodTimer();
      setMoodState(normalizeMood(nextMood));
    },
    [clearMoodTimer]
  );

  const triggerTimedMood = useCallback(
    (tempMood, durationMs = 1200, revertMood = 'thinking') => {
      clearMoodTimer();
      setMoodState(normalizeMood(tempMood));
      timerRef.current = window.setTimeout(() => {
        setMoodState(normalizeMood(revertMood));
        timerRef.current = null;
      }, durationMs);
    },
    [clearMoodTimer]
  );

  return {
    mood,
    moodMeta: getMoodMeta(mood),
    setMood,
    triggerTimedMood,
  };
}
