export const ACHIEVEMENT_DEFINITIONS = [
  {
    id: 'first-steps',
    title: 'First Steps',
    description: 'Complete your first coding challenge.',
    icon: '🌱',
    rewardXp: 20,
    target: 1,
    getProgress: (stats) => stats.levelsCompleted,
  },
  {
    id: 'problem-solver',
    title: 'Problem Solver',
    description: 'Complete 5 coding challenges.',
    icon: '🧠',
    rewardXp: 50,
    target: 5,
    getProgress: (stats) => stats.levelsCompleted,
  },
  {
    id: 'loop-master',
    title: 'Loop Master',
    description: 'Complete 5 loop challenges.',
    icon: '🔁',
    rewardXp: 75,
    target: 5,
    getProgress: (stats) => stats.loopChallengesCompleted,
  },
  {
    id: 'perfect-coder',
    title: 'Perfect Coder',
    description: 'Complete a level without using a hint.',
    icon: '💯',
    rewardXp: 100,
    target: 1,
    getProgress: (stats) => (stats.hasPerfectSolve ? 1 : 0),
  },
  {
    id: 'pips-best-friend',
    title: "Pip's Best Friend",
    description: 'Complete 10 levels.',
    icon: '🐰',
    rewardXp: 100,
    target: 10,
    getProgress: (stats) => stats.levelsCompleted,
  },
  {
    id: 'code-warrior',
    title: 'Code Warrior',
    description: 'Reach Level 10.',
    icon: '👑',
    rewardXp: 200,
    target: 10,
    getProgress: (stats) => stats.level,
  },
  {
    id: 'star-collector',
    title: 'Star Collector',
    description: 'Earn 10 stars.',
    icon: '🌟',
    rewardXp: 100,
    target: 10,
    getProgress: (stats) => stats.totalStars,
  },
  {
    id: 'treasure-hunter',
    title: 'Treasure Hunter',
    description: 'Collect 500 coins.',
    icon: '💎',
    rewardXp: 100,
    target: 500,
    getProgress: (stats) => stats.totalCoinsEarned,
  },
  {
    id: 'debugger',
    title: 'Debugger',
    description: 'Defeat NullBug in Bug Kingdom.',
    icon: '🏆',
    rewardXp: 100,
    target: 1,
    getProgress: (stats) => stats.bossesDefeated,
  },
];

/**
 * Computes live player statistics from Firestore profile + progress + boss docs.
 */
export function computePlayerStats({ profile, progress = {}, bossProgress = {} }) {
  const progressEntries = Object.values(progress);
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
  const stats = computePlayerStats({ profile, progress, bossProgress });

  return ACHIEVEMENT_DEFINITIONS.map((def) => {
    const saved = savedAchievements[def.id] || {};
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
      return '🌊 Loop Lake';
    case 'function-forest':
      return '🌲 Function Forest';
    case 'algorithm-castle':
      return '🏰 Algorithm Castle';
    case 'bug-boss-arena':
      return '👾 Bug Boss Arena';
    case 'logic-garden':
    default:
      return '🌸 Logic Garden';
  }
}
