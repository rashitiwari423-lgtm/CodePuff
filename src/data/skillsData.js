export const SKILL_DEFINITIONS = [
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    icon: '🧠',
    badgeLabel: 'Core',
    learnedPoints: ['break problems into steps', 'compare values & conditions', 'track totals & maximums'],
    learnedSummary:
      "You've learned how to break tricky coding puzzles into clear, step-by-step algorithms.",
    prerequisites: [],
    levels: [
      { id: 'ps-1', title: 'Algorithm 1: Larger Number', gameLevelId: 16, completed: false },
      { id: 'ps-2', title: 'Algorithm 2: Even or Odd', gameLevelId: 17, completed: false },
      { id: 'ps-3', title: 'Algorithm 3: Count > 5', gameLevelId: 18, completed: false },
      { id: 'ps-4', title: 'Algorithm 4: Find Maximum', gameLevelId: 19, completed: false },
      { id: 'ps-5', title: 'Algorithm 5: Even Sum', gameLevelId: 20, completed: false },
    ],
    starsEarned: 0,
    maxStars: 3,
    position: { x: 50, y: 15 },
  },
  {
    id: 'basics',
    name: 'Basics',
    icon: '💻',
    badgeLabel: '</>',
    learnedPoints: ['sequential commands', 'direction & turning', 'reaching puzzle goals'],
    learnedSummary:
      "You've mastered commands, sequences, and guiding Pip step by step!",
    prerequisites: [],
    levels: [
      { id: 'bas-1', title: 'Basics 1: Move Pip Forward', gameLevelId: 1, completed: false },
      { id: 'bas-2', title: 'Basics 2: Collect the Star', gameLevelId: 2, completed: false },
      { id: 'bas-3', title: 'Basics 3: Move Forward Twice', gameLevelId: 3, completed: false },
      { id: 'bas-4', title: 'Basics 4: Turn Around', gameLevelId: 4, completed: false },
      { id: 'bas-5', title: 'Basics 5: Final Garden Gate', gameLevelId: 5, completed: false },
    ],
    starsEarned: 0,
    maxStars: 3,
    position: { x: 26, y: 39 },
  },
  {
    id: 'loops',
    name: 'Loops',
    icon: '🔄',
    badgeLabel: '↻',
    learnedPoints: ['repeat actions cleanly', 'for loops with range()', 'while loops until goal'],
    learnedSummary:
      "You've learned how to repeat actions cleanly with for and while loops.",
    prerequisites: [],
    levels: [
      { id: 'loop-1', title: 'Loop 1: Repeat Move', gameLevelId: 6, completed: false },
      { id: 'loop-2', title: 'Loop 2: Three Stars', gameLevelId: 7, completed: false },
      { id: 'loop-3', title: 'Loop 3: Walk the Lake', gameLevelId: 8, completed: false },
      { id: 'loop-4', title: 'Loop 4: While Goal', gameLevelId: 9, completed: false },
      { id: 'loop-5', title: 'Loop 5: Lake Challenge', gameLevelId: 10, completed: false },
    ],
    starsEarned: 0,
    maxStars: 3,
    position: { x: 74, y: 39 },
  },
  {
    id: 'conditions',
    name: 'Conditions',
    icon: '🌿',
    badgeLabel: 'if',
    learnedPoints: ['if / else branches', 'modulo % even checks', 'boolean comparisons'],
    learnedSummary:
      "You've learned how to make smart branching decisions with if / else!",
    prerequisites: ['basics'],
    levels: [
      { id: 'cond-1', title: 'Condition 1: Choose Path', gameLevelId: 4, completed: false },
      { id: 'cond-2', title: 'Condition 2: Bigger Number', gameLevelId: 16, completed: false },
      { id: 'cond-3', title: 'Condition 3: Even or Odd', gameLevelId: 17, completed: false },
      { id: 'cond-4', title: 'Condition 4: Pass Condition', gameLevelId: 24, completed: false },
    ],
    starsEarned: 0,
    maxStars: 3,
    position: { x: 20, y: 66 },
  },
  {
    id: 'functions',
    name: 'Functions',
    icon: '✨',
    badgeLabel: 'f(x)',
    learnedPoints: ['define reusable spells', 'call functions cleanly', 'combine loops in functions'],
    learnedSummary:
      'Bundle your favorite steps into reusable coding spells!',
    prerequisites: ['basics', 'loops'],
    levels: [
      { id: 'fn-1', title: 'Function 1: First Spell', gameLevelId: 11, completed: false },
      { id: 'fn-2', title: 'Function 2: Movement Spell', gameLevelId: 12, completed: false },
      { id: 'fn-3', title: 'Function 3: Star Collector', gameLevelId: 13, completed: false },
      { id: 'fn-4', title: 'Function 4: Reusable Path', gameLevelId: 14, completed: false },
      { id: 'fn-5', title: 'Function 5: Forest Gate', gameLevelId: 15, completed: false },
    ],
    starsEarned: 0,
    maxStars: 3,
    position: { x: 50, y: 66 },
  },
  {
    id: 'arrays',
    name: 'Arrays',
    icon: '📚',
    badgeLabel: '[ ]',
    learnedPoints: ['iterate list elements', 'filter & count items', 'accumulate even sums'],
    learnedSummary:
      'Loop, filter, track max values, and accumulate array elements neatly!',
    prerequisites: ['loops'],
    levels: [
      { id: 'arr-1', title: 'Arrays 1: Count > 5', gameLevelId: 18, completed: false },
      { id: 'arr-2', title: 'Arrays 2: Find Maximum', gameLevelId: 19, completed: false },
      { id: 'arr-3', title: 'Arrays 3: Even Sum', gameLevelId: 20, completed: false },
    ],
    starsEarned: 0,
    maxStars: 3,
    position: { x: 80, y: 66 },
  },
  {
    id: 'dsa',
    name: 'DSA',
    icon: '🏆',
    badgeLabel: 'DSA',
    learnedPoints: ['spot syntax & bracket bugs', 'fix infinite while loops', 'debug multi-bug programs'],
    learnedSummary:
      'Spot syntax errors, infinite loops, logic bugs, and defeat the Bug Boss!',
    prerequisites: ['conditions', 'functions', 'arrays'],
    levels: [
      { id: 'dsa-1', title: 'Debug 1: Missing Bracket', gameLevelId: 21, completed: false },
      { id: 'dsa-2', title: 'Debug 2: Wrong Variable', gameLevelId: 22, completed: false },
      { id: 'dsa-3', title: 'Debug 3: Infinite Loop', gameLevelId: 23, completed: false },
      { id: 'dsa-4', title: 'Debug 4: Wrong Condition', gameLevelId: 24, completed: false },
      { id: 'dsa-5', title: 'Debug 5: FINAL BUG BOSS', gameLevelId: 25, completed: false },
    ],
    starsEarned: 0,
    maxStars: 3,
    position: { x: 50, y: 89 },
  },
];

// Visual tree connections [fromId, toId]
export const SKILL_CONNECTIONS = [
  ['problem-solving', 'basics'],
  ['problem-solving', 'loops'],
  ['basics', 'conditions'],
  ['basics', 'functions'],
  ['loops', 'functions'],
  ['loops', 'arrays'],
  ['conditions', 'dsa'],
  ['functions', 'dsa'],
  ['arrays', 'dsa'],
];

/**
 * Derives skills progress and stars directly from Firestore level progress docs
 * so Skills never duplicate or drift from real gameplay progress.
 */
export function deriveSkillsFromProgress(progress = {}) {
  const safeProgress = progress || {};
  return SKILL_DEFINITIONS.map((skill) => {
    const levels = skill.levels.map((lvl) => {
      const done = lvl.gameLevelId
        ? Boolean(safeProgress[lvl.gameLevelId]?.completed)
        : Boolean(lvl.completed);
      return { ...lvl, completed: done };
    });

    const completedCount = levels.filter((l) => l.completed).length;
    const total = levels.length || 1;
    const starsEarned =
      completedCount > 0
        ? Math.min(skill.maxStars, Math.ceil((completedCount / total) * skill.maxStars))
        : 0;
    const nextPlayable = levels.find((l) => !l.completed && l.gameLevelId);

    return {
      ...skill,
      levels,
      starsEarned,
      nextGameLevelId: nextPlayable?.gameLevelId ?? null,
    };
  });
}

/**
 * Resolves live progress percentages, unlock status, and overall mastery
 * from a skills list.
 */
export function resolveSkillTree(skills) {
  const byId = {};

  // First pass: compute each skill's own percentage
  skills.forEach((skill) => {
    const total = skill.levels.length || 1;
    const completedCount = skill.levels.filter((l) => l.completed).length;
    const progress = Math.round((completedCount / total) * 100);
    byId[skill.id] = {
      ...skill,
      completedCount,
      totalCount: total,
      progress,
      isCompleted: progress === 100,
    };
  });

  // Second pass: determine unlock status based on prerequisites
  const resolved = skills.map((skill) => {
    const current = byId[skill.id];
    const prereqsMet = skill.prerequisites.every(
      (reqId) => byId[reqId]?.isCompleted
    );
    const unlocked = prereqsMet || current.completedCount > 0;
    const status = current.isCompleted
      ? 'completed'
      : unlocked
        ? 'active'
        : 'locked';

    const missingPrereqs = skill.prerequisites
      .filter((reqId) => !byId[reqId]?.isCompleted)
      .map((reqId) => byId[reqId]?.name || reqId);

    return {
      ...current,
      unlocked,
      status,
      missingPrereqs,
    };
  });

  // Compute overall percentage across core coding track (Basics, Loops, Conditions, Functions, Arrays, DSA)
  const trackSkills = resolved.filter((s) => s.id !== 'problem-solving');
  const totalLevels = trackSkills.reduce((sum, s) => sum + s.totalCount, 0);
  const completedLevels = trackSkills.reduce(
    (sum, s) => sum + s.completedCount,
    0
  );
  const overallPercent =
    totalLevels > 0 ? Math.round((completedLevels / totalLevels) * 100) : 0;

  return {
    skills: resolved,
    overallPercent,
    trackSkills,
  };
}

/**
 * Marks the next uncompleted level of a skill as completed and updates stars.
 * Returns updated skills array + newly unlocked skill IDs.
 */
export function completeNextSkillLevel(skills, skillId) {
  const before = resolveSkillTree(skills);
  const beforeUnlocked = new Set(
    before.skills.filter((s) => s.unlocked).map((s) => s.id)
  );

  const updated = skills.map((skill) => {
    if (skill.id !== skillId) return skill;
    const nextIdx = skill.levels.findIndex((l) => !l.completed);
    if (nextIdx === -1) return skill;

    const nextLevels = skill.levels.map((lvl, i) =>
      i === nextIdx ? { ...lvl, completed: true } : lvl
    );
    const completedCount = nextLevels.filter((l) => l.completed).length;
    const nextStars = Math.min(
      skill.maxStars,
      Math.max(
        skill.starsEarned,
        Math.ceil((completedCount / nextLevels.length) * skill.maxStars)
      )
    );

    return {
      ...skill,
      levels: nextLevels,
      starsEarned: nextStars,
    };
  });

  const after = resolveSkillTree(updated);
  const newlyUnlocked = after.skills
    .filter((s) => s.unlocked && !beforeUnlocked.has(s.id))
    .map((s) => s.id);

  return { updatedSkills: updated, newlyUnlocked };
}

export function buildAchievements(resolvedSkills) {
  const byId = Object.fromEntries(resolvedSkills.map((s) => [s.id, s]));
  const totalStars = resolvedSkills.reduce((sum, s) => sum + s.starsEarned, 0);

  return [
    {
      id: 'first-blossom',
      title: 'Basics Graduate',
      description: 'Complete every Basics skill level.',
      icon: '🌸',
      unlocked: Boolean(byId['basics']?.isCompleted),
    },
    {
      id: 'loop-hero',
      title: 'Loop Explorer',
      description: 'Reach at least 60% mastery in Loops.',
      icon: '🔄',
      unlocked: (byId['loops']?.progress || 0) >= 60,
    },
    {
      id: 'star-collector',
      title: 'Star Collector',
      description: 'Earn 6 or more Skill Stars.',
      icon: '⭐',
      unlocked: totalStars >= 6,
    },
    {
      id: 'spell-crafter',
      title: 'Spell Crafter',
      description: 'Unlock Functions on the Skill Tree.',
      icon: '✨',
      unlocked: Boolean(byId['functions']?.unlocked),
    },
    {
      id: 'castle-master',
      title: 'CodePuff Master',
      description: 'Unlock the Algorithm & DSA crown.',
      icon: '🏆',
      unlocked: Boolean(byId['dsa']?.unlocked),
    },
  ];
}
