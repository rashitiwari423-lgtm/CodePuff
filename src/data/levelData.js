import { CENTRAL_LEVELS } from './levels.js';
import {
  runBeginnerProgram,
  simulatePipChallenge,
} from '../utils/codeInterpreter.js';

export { runBeginnerProgram, simulatePipChallenge };

export const TOTAL_LEVELS = CENTRAL_LEVELS.length;

/**
 * Reusable 1-to-3 star rating rule:
 * - 3 Stars: 1st attempt, no hint, no solution viewed
 * - 2 Stars: 2nd attempt (or hint used without viewing solution)
 * - 1 Star: 3+ attempts or solution viewed
 */
export function computeLevelStars({
  attempts = 1,
  hintUsed = false,
  solutionViewed = false,
}) {
  if (solutionViewed || attempts >= 3) return 1;
  if (attempts === 2 || hintUsed) return 2;
  return 3;
}

const CODE_LEVEL_VALIDATORS = {
  16: (code) => {
    const r1 = runBeginnerProgram(code, { a: 8, b: 12 });
    const r2 = runBeginnerProgram(code, { a: 19, b: 4 });
    return {
      passed: r1.ok && r2.ok && r1.outputs[0] === '12' && r2.outputs[0] === '19',
      feedback: r1.error || r2.error || (r1.outputs[0] ? `Got ${r1.outputs[0]} — expected 12.` : 'Make sure your code prints the larger value.'),
      trace: [
        { step: 1, label: 'Test (8, 12)', ok: r1.ok && r1.outputs[0] === '12' },
        { step: 2, label: 'Test (19, 4)', ok: r2.ok && r2.outputs[0] === '19' },
      ],
    };
  },
  17: (code) => {
    const r1 = runBeginnerProgram(code, { bridge: 3, tunnel: 5 });
    const r2 = runBeginnerProgram(code, { bridge: 8, tunnel: 2 });
    return {
      passed:
        r1.ok &&
        r2.ok &&
        r1.outputs[0] === 'Bridge' &&
        r2.outputs[0] === 'Tunnel',
      feedback: r1.error || r2.error || 'Check both if and else branches!',
      trace: [
        { step: 1, label: 'Route (3 vs 5)', ok: r1.ok && r1.outputs[0] === 'Bridge' },
        { step: 2, label: 'Route (8 vs 2)', ok: r2.ok && r2.outputs[0] === 'Tunnel' },
      ],
    };
  },
  18: (code) => {
    const r1 = runBeginnerProgram(code, { gems: [2, 8, 6, 3, 9] });
    const r2 = runBeginnerProgram(code, { gems: [1, 7, 10] });
    return {
      passed: r1.ok && r2.ok && r1.outputs[0] === '3' && r2.outputs[0] === '2',
      feedback: r1.error || r2.error || 'Count every gem > 5 inside your loop!',
      trace: [
        { step: 1, label: 'Chest #1 → 3', ok: r1.ok && r1.outputs[0] === '3' },
        { step: 2, label: 'Chest #2 → 2', ok: r2.ok && r2.outputs[0] === '2' },
      ],
    };
  },
  19: (code) => {
    const r1 = runBeginnerProgram(code, { scores: [3, 9, 4, 7] });
    const r2 = runBeginnerProgram(code, { scores: [2, 15, 6] });
    return {
      passed: r1.ok && r2.ok && r1.outputs[0] === '9' && r2.outputs[0] === '15',
      feedback: r1.error || r2.error || 'Use `if s > best:` to keep the largest value!',
      trace: [
        { step: 1, label: 'Max [3,9,4,7]', ok: r1.ok && r1.outputs[0] === '9' },
        { step: 2, label: 'Max [2,15,6]', ok: r2.ok && r2.outputs[0] === '15' },
      ],
    };
  },
  20: (code) => {
    const r1 = runBeginnerProgram(code, { nums: [2, 3, 4, 5, 6] });
    const r2 = runBeginnerProgram(code, { nums: [1, 8, 2, 7] });
    return {
      passed: r1.ok && r2.ok && r1.outputs[0] === '12' && r2.outputs[0] === '10',
      feedback: r1.error || r2.error || 'Remember even numbers satisfy `n % 2 == 0`!',
      trace: [
        { step: 1, label: 'Even Sum → 12', ok: r1.ok && r1.outputs[0] === '12' },
        { step: 2, label: 'Even Sum → 10', ok: r2.ok && r2.outputs[0] === '10' },
      ],
    };
  },
  21: (code) => {
    const r1 = runBeginnerProgram(code, { x: 5 });
    const r2 = runBeginnerProgram(code, { x: 2 });
    return {
      passed:
        r1.ok &&
        r2.ok &&
        r1.outputs[0] === 'Pass' &&
        r2.outputs.length === 0,
      feedback: r1.error || r2.error || 'Add the missing closing `)` right after `x == 5`!',
      trace: [
        { step: 1, label: 'Syntax Valid', ok: r1.ok },
        { step: 2, label: 'Prints "Pass"', ok: r1.ok && r1.outputs[0] === 'Pass' },
      ],
    };
  },
  22: (code) => {
    const r1 = runBeginnerProgram(code, { count: 0 });
    return {
      passed: r1.ok && r1.outputs[0] === '3',
      feedback: r1.error || 'Increment count inside the loop (`count = count + 1`)!',
      trace: [
        { step: 1, label: 'Loop Terminates', ok: r1.ok },
        { step: 2, label: 'Count == 3', ok: r1.ok && r1.outputs[0] === '3' },
      ],
    };
  },
  23: (code) => {
    const r1 = runBeginnerProgram(code);
    const r2 = runBeginnerProgram(`${code}\nprint(boost(20))`);
    return {
      passed:
        r1.ok &&
        r2.ok &&
        r1.outputs[0] === '15' &&
        r2.outputs[r2.outputs.length - 1] === '25',
      feedback: r1.error || r2.error || 'Update boost(n) so it returns `n + 5`!',
      trace: [
        { step: 1, label: 'boost(10) → 15', ok: r1.ok && r1.outputs[0] === '15' },
        { step: 2, label: 'boost(20) → 25', ok: r2.ok && r2.outputs[r2.outputs.length - 1] === '25' },
      ],
    };
  },
  24: (code) => {
    const r1 = runBeginnerProgram(code, { score: 12 });
    const r2 = runBeginnerProgram(code, { score: 4 });
    return {
      passed:
        r1.ok &&
        r2.ok &&
        r1.outputs[0] === 'Open' &&
        r2.outputs[0] === 'Locked',
      feedback: r1.error || r2.error || 'Check the sign: score should be `>= 10` to print "Open"!',
      trace: [
        { step: 1, label: 'score 12 → Open', ok: r1.ok && r1.outputs[0] === 'Open' },
        { step: 2, label: 'score 4 → Locked', ok: r2.ok && r2.outputs[0] === 'Locked' },
      ],
    };
  },
  25: (code) => {
    const r1 = runBeginnerProgram(code, { nums: [2, 5, 4, 1, 6] });
    const r2 = runBeginnerProgram(code, { nums: [10, 1, 4, 2] });
    return {
      passed: r1.ok && r2.ok && r1.outputs[0] === '15' && r2.outputs[0] === '14',
      feedback: r1.error || r2.error || 'Fix all 3 bugs: `n > 3`, `total + n`, and `print(total)`!',
      trace: [
        { step: 1, label: 'Boss Input #1', ok: r1.ok && r1.outputs[0] === '15' },
        { step: 2, label: 'Boss Input #2', ok: r2.ok && r2.outputs[0] === '14' },
      ],
    };
  },
};

export function evaluatePathPuzzle(question, steps = []) {
  const grid = question?.grid;
  if (!grid) {
    return { passed: false, trace: [], feedback: "Let's check the map! 🌟" };
  }
  const obstacleSet = new Set(
    (grid.obstacles || []).map((o) => `${o.r},${o.c}`)
  );
  const deltaMap = {
    UP: { dr: -1, dc: 0 },
    DOWN: { dr: 1, dc: 0 },
    LEFT: { dr: 0, dc: -1 },
    RIGHT: { dr: 0, dc: 1 },
  };

  let r = grid.start.r;
  let c = grid.start.c;
  const trace = [{ r, c, bonked: false }];
  let bonked = false;

  for (const dir of steps) {
    const d = deltaMap[dir];
    if (!d) continue;
    const nr = r + d.dr;
    const nc = c + d.dc;
    if (
      nr < 0 ||
      nr >= grid.rows ||
      nc < 0 ||
      nc >= grid.cols ||
      obstacleSet.has(`${nr},${nc}`)
    ) {
      bonked = true;
      trace.push({ r, c, bonked: true });
      break;
    }
    r = nr;
    c = nc;
    trace.push({ r, c, bonked: false });
  }

  const reachedGoal = !bonked && r === grid.goal.r && c === grid.goal.c;
  return {
    passed: reachedGoal,
    trace,
    feedback: reachedGoal
      ? 'Pip found the treasure! 💎'
      : bonked
        ? "Oops! There's a rock or edge there — let's try another way! 🌟"
        : question.hint || 'Add a few more arrow steps to reach the treasure! 💎',
  };
}

export function evaluateMathQuestion(question, selectedValue) {
  if (!question) {
    return { passed: false, feedback: "Let's try again! 🌟" };
  }
  if (question.type === 'path-puzzle' && Array.isArray(selectedValue)) {
    return evaluatePathPuzzle(question, selectedValue);
  }
  const normalizedSelected = String(selectedValue ?? '').trim().toLowerCase();
  const normalizedCorrect = String(question.correctAnswer ?? '').trim().toLowerCase();
  const passed = normalizedSelected === normalizedCorrect;

  return {
    passed,
    feedback: passed
      ? 'Great job! 🌟'
      : question.hint || "Almost! Let's look carefully. 🌸",
  };
}

// Build indexed map preserving existing consumer interface cleanly
export const LEVELS = Object.fromEntries(
  CENTRAL_LEVELS.map((lvl) => {
    const isInteractive = lvl.mode === 'math' || lvl.mode === 'activity';
    const validator = isInteractive
      ? (selected, questionIndex = 0) =>
          evaluateMathQuestion(
            lvl.questions?.[questionIndex] || { correctAnswer: lvl.answer, hint: lvl.hint },
            selected
          )
      : CODE_LEVEL_VALIDATORS[lvl.id]
        ? (code) => CODE_LEVEL_VALIDATORS[lvl.id](code)
        : (code) => simulatePipChallenge(code, lvl);

    return [
      lvl.id,
      {
        ...lvl,
        topic: lvl.concept,
        questionTitle: `Level ${lvl.levelInWorld} — ${lvl.title}`,
        questionPrompt: lvl.description,
        expectedAnswer: lvl.answer,
        rewards: {
          xp: lvl.reward.xp,
          coins: lvl.reward.coins,
          stars: lvl.stars,
        },
        solution: {
          why: lvl.solutionExplanation,
          lines: lvl.solutionLines,
          steps: lvl.solutionSteps,
        },
        validator,
      },
    ];
  })
);

export const LOGIC_GARDEN_LEVEL_1 = LEVELS[1];

export function getLevelById(rawLevelId) {
  const numericId = Number.parseInt(rawLevelId, 10);
  if (Number.isNaN(numericId) || !LEVELS[numericId]) {
    return LEVELS[1];
  }
  return LEVELS[numericId];
}

export function evaluateLevelChallenge(levelOrId, rawCode) {
  const level =
    typeof levelOrId === 'object' ? levelOrId : getLevelById(levelOrId);
  if (!level?.validator) {
    return { passed: false, feedback: 'Level validator unavailable' };
  }
  return level.validator(rawCode);
}

/**
 * Legacy helper kept for backward compatibility.
 */
export function evaluateMoveChallenge(rawCode, requiredMoves = 1) {
  const lines = (rawCode || '')
    .split('\n')
    .map((l) => l.replace(/(\/\/|#).*$/, '').trim())
    .filter(Boolean);
  const joined = lines.join('\n');
  const rangeMatch = joined.match(/range\(\s*(\d+)\s*\)|repeat\(\s*(\d+)\s*\)/);
  const forwards = (joined.match(/\bmove_forward\s*\(\s*\)/g) || []).length;
  const count = rangeMatch && forwards === 1
    ? Number.parseInt(rangeMatch[1] || rangeMatch[2], 10)
    : forwards;
  return { count, passed: count === requiredMoves };
}
