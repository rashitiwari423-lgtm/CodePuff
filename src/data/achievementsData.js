export const ACHIEVEMENT_CATEGORIES = [
  { id: 'all', label: 'All', icon: '⭐' },
  { id: 'learning', label: 'Learning', icon: '📚' },
  { id: 'exploring', label: 'Exploring', icon: '🌈' },
  { id: 'puzzle', label: 'Puzzle', icon: '🧩' },
  { id: 'creativity', label: 'Creativity', icon: '🎨' },
  { id: 'special', label: 'Special', icon: '🐰' },
];

export const ACHIEVEMENT_DEFINITIONS = [
  {
    id: 'first-steps',
    category: 'learning',
    title: 'First Sprout',
    description: 'Complete your first learning activity.',
    icon: '🌱',
    rewardStars: 1,
    rewardXp: 20,
    target: 1,
    getProgress: (stats) => stats.levelsCompleted,
  },
  {
    id: 'math-explorer',
    category: 'learning',
    title: 'Math Explorer',
    description: 'Complete 5 Math activities.',
    icon: '🔢',
    rewardStars: 2,
    rewardXp: 50,
    target: 5,
    getProgress: (stats) => stats.mathLevelsCompleted,
  },
  {
    id: 'word-wizard',
    category: 'learning',
    title: 'Word Wizard',
    description: 'Complete 5 English activities.',
    icon: '🔤',
    rewardStars: 3,
    rewardXp: 50,
    target: 5,
    getProgress: (stats) => stats.wordLevelsCompleted,
  },
  {
    id: 'world-traveler',
    category: 'exploring',
    title: 'World Traveler',
    description: 'Visit 3 WonderPuff worlds.',
    icon: '🌈',
    rewardStars: 3,
    rewardXp: 60,
    target: 3,
    getProgress: (stats) => stats.worldsExploredCount,
  },
  {
    id: 'puzzle-star',
    category: 'puzzle',
    title: 'Puzzle Star',
    description: 'Complete 5 puzzle activities.',
    icon: '🧩',
    rewardStars: 2,
    rewardXp: 50,
    target: 5,
    getProgress: (stats) => stats.puzzleLevelsCompleted,
  },
  {
    id: 'pips-best-friend',
    category: 'special',
    title: "Pip's Best Friend",
    description: 'Complete 10 activities with Pip.',
    icon: '🐰',
    rewardStars: 3,
    rewardXp: 100,
    target: 10,
    getProgress: (stats) => stats.levelsCompleted,
  },
  {
    id: 'creative-spark',
    category: 'creativity',
    title: 'Creative Spark',
    description: 'Complete 1 Creative Corner activity.',
    icon: '🎨',
    rewardStars: 2,
    rewardXp: 40,
    target: 1,
    getProgress: (stats) => stats.creativeLevelsCompleted,
  },
  {
    id: 'super-learner',
    category: 'special',
    title: 'Super Learner',
    description: 'Try 3 different subjects.',
    icon: '🏆',
    rewardStars: 5,
    rewardXp: 100,
    target: 3,
    getProgress: (stats) => stats.worldsExploredCount,
  },
];

/**
 * Computes live player statistics from Firestore profile + progress + boss docs.
 */
export function computePlayerStats({ profile, progress = {}, bossProgress = {} }) {
  const safeProgress = progress || {};
  const progressEntries = Object.values(safeProgress);
  const completedEntries = progressEntries.filter((p) => p?.completed);

  const levelsCompleted = completedEntries.length;
  const totalStars = completedEntries.reduce(
    (sum, p) => sum + (p.stars || 0),
    0
  );
  const hintsUsed = progressEntries.reduce(
    (sum, p) => sum + (p.hintsUsed || 0),
    0
  );
  const hasPerfectSolve = completedEntries.some(
    (p) => (p.hintsUsed || 0) === 0
  );
  const loopChallengesCompleted = completedEntries.filter(
    (p) => Number(p.levelId) >= 6 && Number(p.levelId) <= 10
  ).length;

  const isDone = (id) => Boolean(safeProgress[id]?.completed);
  const countRange = (minId, maxId) =>
    completedEntries.filter(
      (p) => Number(p.levelId) >= minId && Number(p.levelId) <= maxId
    ).length;

  const mathLevelsCompleted = countRange(1, 5);
  const wordLevelsCompleted = countRange(6, 10);
  const wonderLevelsCompleted = countRange(11, 15);
  const puzzleLevelsCompleted = countRange(16, 20);
  const creativeLevelsCompleted = countRange(21, 25);

  const mathCountingObjects = isDone(1) ? 10 : 0;
  const mathAdditionDone = (isDone(1) ? 1 : 0) + (isDone(3) ? 1 : 0);
  const patternPuzzlesCompleted =
    (isDone(5) ? 1 : 0) + (isDone(24) ? 1 : 0) + (isDone(20) ? 1 : 0);
  const worldsExploredCount = [
    mathLevelsCompleted > 0,
    wordLevelsCompleted > 0,
    wonderLevelsCompleted > 0,
    puzzleLevelsCompleted > 0,
    creativeLevelsCompleted > 0,
  ].filter(Boolean).length;

  const level = profile?.level ?? 1;
  const currentCoins = profile?.coins ?? 0;
  const totalCoinsEarned = Math.max(
    profile?.totalCoinsEarned || 0,
    currentCoins
  );
  const currentStreak = profile?.streakDays ?? (levelsCompleted > 0 ? 1 : 0);

  const bossMap = { ...(profile?.bossProgressMap || {}), ...(bossProgress || {}) };
  const bossesDefeated = Object.values(bossMap).filter((b) => b?.defeated).length;

  return {
    levelsCompleted,
    challengesSolved: levelsCompleted,
    totalStars,
    hintsUsed,
    hasPerfectSolve,
    loopChallengesCompleted,
    mathLevelsCompleted,
    wordLevelsCompleted,
    wonderLevelsCompleted,
    puzzleLevelsCompleted,
    creativeLevelsCompleted,
    mathCountingObjects,
    mathAdditionDone,
    patternPuzzlesCompleted,
    worldsExploredCount,
    level,
    totalCoinsEarned,
    currentStreak,
    bossesDefeated,
  };
}

/**
 * Resolves all achievements with live progress, 3 states
 * ('locked' | 'in_progress' | 'unlocked'), and persisted claim status.
 */
export function resolveAchievements({
  profile,
  progress = {},
  bossProgress = {},
  savedAchievements = {},
}) {
  const safeSaved = savedAchievements || {};
  const stats = computePlayerStats({ profile, progress, bossProgress });

  return ACHIEVEMENT_DEFINITIONS.map((def) => {
    const saved = safeSaved[def.id] || {};
    const rawProgress = Math.max(0, def.getProgress(stats));
    const clampedProgress = Math.min(def.target, rawProgress);
    const conditionMet = rawProgress >= def.target;

    const unlocked = Boolean(saved.unlocked) || conditionMet;
    const claimed = Boolean(saved.claimed);
    const state = unlocked
      ? 'unlocked'
      : clampedProgress > 0
        ? 'in_progress'
        : 'locked';

    const progressPercent = Math.min(
      100,
      Math.round((clampedProgress / def.target) * 100)
    );

    return {
      ...def,
      currentProgress: unlocked ? def.target : clampedProgress,
      progressPercent: unlocked ? 100 : progressPercent,
      unlocked,
      claimed,
      unlockedAt: saved.unlockedAt || null,
      state,
    };
  });
}

export function formatWorldLabel(worldId) {
  switch (worldId) {
    case 'loop-lake':
      return '🌳 Word Woods';
    case 'function-forest':
      return '🌱 Wonder World';
    case 'algorithm-castle':
      return '🧩 Puzzle Island';
    case 'bug-boss-arena':
      return '🎨 Creative Corner';
    case 'magic-code-lab':
      return '💻 Magic Code Lab';
    case 'logic-garden':
    default:
      return '🌸 Math Valley';
  }
}
