import { runBeginnerProgram } from '../utils/codeInterpreter.js';

/**
 * Centralized Bug Boss Battle Definitions.
 * Each boss holds 5 progressive debugging challenges covering variable errors,
 * wrong conditions, loops, functions, and final combined debugging.
 */
/**
 * Theme configurations enabling future bosses to reuse BossArena & BossCharacter.
 */
export const BOSS_THEMES = {
  nullbug: {
    id: 'nullbug',
    name: 'NullBug',
    badgeEmoji: '🐞',
    arenaName: 'BUG KINGDOM',
    arenaBg: 'from-[#2A1948] via-[#3A2263] to-[#23143C]',
    portalGlow: '#A855F7',
    crystalColor: '#D8B4FE',
    accentColor: '#EC549D',
  },
  loopbeast: {
    id: 'loopbeast',
    name: 'Loop Beast',
    badgeEmoji: '🌀',
    arenaName: 'LOOP CAVERN',
    arenaBg: 'from-[#16294D] via-[#1E3B6E] to-[#132240]',
    portalGlow: '#38BDF8',
    crystalColor: '#BAE6FD',
    accentColor: '#3B82F6',
  },
  functionwitch: {
    id: 'functionwitch',
    name: 'Function Witch',
    badgeEmoji: '🌲',
    arenaName: 'FUNCTION GLADE',
    arenaBg: 'from-[#1B3332] via-[#264B47] to-[#142927]',
    portalGlow: '#34D399',
    crystalColor: '#A7F3D0',
    accentColor: '#10B981',
  },
  algorithmking: {
    id: 'algorithmking',
    name: 'Algorithm King',
    badgeEmoji: '👑',
    arenaName: 'ALGORITHM CITADEL',
    arenaBg: 'from-[#2E1E4A] via-[#452B6E] to-[#24163B]',
    portalGlow: '#FBBF24',
    crystalColor: '#FDE68A',
    accentColor: '#A855F7',
  },
};

export const BOSSES = {
  nullbug: {
    id: 'nullbug',
    name: 'NullBug',
    badgeEmoji: '🐞',
    arenaName: 'BUG KINGDOM',
    title: 'BOSS BATTLE',
    subtitle: 'vs NullBug',
    tagline: 'Debug the code and defeat the bug!',
    introTitle: '🐞 NULLBUG APPEARED!',
    introQuote: 'This little bug has corrupted the Code Crystal!',
    introPrompt: 'Defeat NullBug by fixing the code.',
    theme: BOSS_THEMES.nullbug,
    requiredLevelId: 25,
    maxHp: 15,
    damagePerPhase: 3,
    rewards: {
      xp: 100,
      coins: 50,
      stars: 3,
      achievementTitle: 'Debugger Achievement',
    },
    phases: [
      {
        id: 'variable-error',
        number: 1,
        label: 'Variable error',
        panelTitle: 'Debug the Code!',
        description:
          'Pip is trying to print the value of x, but the code has a bug. Fix it so the program runs correctly.',
        starterCode: `int x = 10;\nSystem.out.println(y);`,
        answer: `int x = 10;\nSystem.out.println(x);`,
        bugToken: 'y',
        hint: "Check whether the variable you're printing actually exists.",
        why: 'Only variable `x` exists (`y` was never defined). Changing `y` to `x` prints 10 cleanly!',
        solutionLines: ['int x = 10;', 'System.out.println(x);'],
        solutionSteps: [
          { step: 1, label: 'Spot Bug', description: 'y is not defined anywhere', highlightLine: 1 },
          { step: 2, label: 'Use x', description: 'Replace y with x', highlightLine: 1 },
          { step: 3, label: 'Clean Hit!', description: 'Prints 10 & strikes NullBug!', highlightLine: 1 },
        ],
        validate: (code) => {
          const r1 = runBeginnerProgram(code, { x: 10 });
          const r2 = runBeginnerProgram(code, { x: 42 });
          return {
            passed: r1.ok && r2.ok && r1.outputs[0] === '10' && r2.outputs[0] === '42',
            feedback: r1.error || r2.error || 'Change `y` to `x` inside println()!',
          };
        },
      },
      {
        id: 'wrong-condition',
        number: 2,
        label: 'Wrong condition',
        panelTitle: 'Debug the Code!',
        description:
          'Pip should cast "Attack!" whenever hp is at least 10, not when hp < 10. Fix the condition bug!',
        starterCode: `int hp = 25;\nif (hp < 10) {\n    System.out.println("Attack!");\n}`,
        answer: `int hp = 25;\nif (hp >= 10) {\n    System.out.println("Attack!");\n}`,
        bugToken: '< 10',
        hint: 'Notice `<` checks if hp is LESS than 10 — flip the comparison sign to `>=`!',
        why: 'Changing `hp < 10` to `hp >= 10` lets Pip attack whenever hp is 10 or higher.',
        solutionLines: ['int hp = 25;', 'if (hp >= 10) {', '    System.out.println("Attack!");', '}'],
        solutionSteps: [
          { step: 1, label: 'Check Sign', description: 'hp < 10 is false for hp = 25', highlightLine: 1 },
          { step: 2, label: 'Flip Condition', description: 'Use hp >= 10', highlightLine: 1 },
          { step: 3, label: 'Strike!', description: 'Prints "Attack!" cleanly!', highlightLine: 2 },
        ],
        validate: (code) => {
          const r1 = runBeginnerProgram(code, { hp: 25 });
          const r2 = runBeginnerProgram(code, { hp: 5 });
          return {
            passed:
              r1.ok &&
              r2.ok &&
              r1.outputs[0] === 'Attack!' &&
              r2.outputs.length === 0,
            feedback: r1.error || r2.error || 'Update `<` to `>=` so 25 attacks and 5 skips!',
          };
        },
      },
      {
        id: 'loop-bug',
        number: 3,
        label: 'Loop bug',
        panelTitle: 'Debug the Code!',
        description:
          'This loop runs 3 times to add 3 hits onto `hits`, but currently adds 0 each turn! Fix the loop bug.',
        starterCode: `int hits = 0;\nfor (int i = 0; i < 3; i++) {\n    hits = hits + 0;\n}\nSystem.out.println(hits);`,
        answer: `int hits = 0;\nfor (int i = 0; i < 3; i++) {\n    hits = hits + 1;\n}\nSystem.out.println(hits);`,
        bugToken: '+ 0',
        hint: 'Adding 0 three times keeps `hits` at 0! Change `+ 0` to `+ 1`.',
        why: 'Each iteration adds 1 hit, so after 3 iterations `hits` becomes 3.',
        solutionLines: [
          'int hits = 0;',
          'for (int i = 0; i < 3; i++) {',
          '    hits = hits + 1;',
          '}',
          'System.out.println(hits);',
        ],
        solutionSteps: [
          { step: 1, label: 'Inspect Loop', description: 'hits + 0 stays 0 on all 3 turns', highlightLine: 2 },
          { step: 2, label: 'Add 1 Hit', description: 'Change + 0 to + 1', highlightLine: 2 },
          { step: 3, label: '3x Combo!', description: 'Prints 3!', highlightLine: 4 },
        ],
        validate: (code) => {
          const r1 = runBeginnerProgram(code);
          return {
            passed: r1.ok && r1.outputs[0] === '3',
            feedback: r1.error || 'Inside the loop, change `hits + 0` to `hits + 1`!',
          };
        },
      },
      {
        id: 'function-bug',
        number: 4,
        label: 'Function bug',
        panelTitle: 'Debug the Code!',
        description:
          'Function `power(n)` should add 5 bonus energy so `power(10)` prints `15`! Fix the math bug inside the function.',
        starterCode: `int power(int n) {\n    return n - 5;\n}\nSystem.out.println(power(10));`,
        answer: `int power(int n) {\n    return n + 5;\n}\nSystem.out.println(power(10));`,
        bugToken: 'n - 5',
        hint: 'Check line 2 inside `power(n)` — it subtracts 5 instead of adding 5!',
        why: 'Replacing `-` with `+` makes `power(10)` return `15` (and works for any number!).',
        solutionLines: ['int power(int n) {', '    return n + 5;', '}', 'System.out.println(power(10));'],
        solutionSteps: [
          { step: 1, label: 'Inspect Return', description: 'n - 5 returns 5 instead of 15', highlightLine: 1 },
          { step: 2, label: 'Fix Operator', description: 'Change return n - 5 to n + 5', highlightLine: 1 },
          { step: 3, label: 'Power Hit!', description: 'power(10) prints 15!', highlightLine: 3 },
        ],
        validate: (code) => {
          const r1 = runBeginnerProgram(code);
          const r2 = runBeginnerProgram(`${code}\nSystem.out.println(power(20));`);
          return {
            passed:
              r1.ok &&
              r2.ok &&
              r1.outputs[0] === '15' &&
              r2.outputs[r2.outputs.length - 1] === '25',
            feedback: r1.error || r2.error || 'Update `return n - 5` to `return n + 5`!',
          };
        },
      },
      {
        id: 'final-challenge',
        number: 5,
        label: 'Final debugging challenge',
        panelTitle: 'Debug the Code!',
        description:
          'Final Hit! Fix BOTH bugs (`atk < 5` condition AND misspelled `bonu`) so `atk + bonus` prints `12`!',
        starterCode: `int atk = 8;\nint bonus = 4;\nif (atk < 5) {\n    System.out.println(atk + bonu);\n}`,
        answer: `int atk = 8;\nint bonus = 4;\nif (atk >= 5) {\n    System.out.println(atk + bonus);\n}`,
        bugToken: 'bonu',
        hint: 'Fix two bugs: 1) change `< 5` to `>= 5` (or `> 5`), 2) spell `bonus` cleanly instead of `bonu`!',
        why: 'Fixing both the comparison operator and variable spelling fires Pip’s final 12-damage spell!',
        solutionLines: [
          'int atk = 8;',
          'int bonus = 4;',
          'if (atk >= 5) {',
          '    System.out.println(atk + bonus);',
          '}',
        ],
        solutionSteps: [
          { step: 1, label: 'Bug #1', description: 'Change atk < 5 to atk >= 5', highlightLine: 2 },
          { step: 2, label: 'Bug #2', description: 'Fix spelling bonu → bonus', highlightLine: 3 },
          { step: 3, label: 'KNOCKOUT!', description: 'Prints 12 & defeats NullBug!', highlightLine: 3 },
        ],
        validate: (code) => {
          const r1 = runBeginnerProgram(code, { atk: 8, bonus: 4 });
          const r2 = runBeginnerProgram(code, { atk: 2, bonus: 4 });
          return {
            passed:
              r1.ok &&
              r2.ok &&
              r1.outputs[0] === '12' &&
              r2.outputs.length === 0,
            feedback: r1.error || r2.error || 'Fix both `< 5` (use `>= 5`) and `bonu` (`bonus`)!',
          };
        },
      },
    ],
  },
};

export function getBossById(bossId = 'nullbug') {
  return BOSSES[bossId] || BOSSES.nullbug;
}
