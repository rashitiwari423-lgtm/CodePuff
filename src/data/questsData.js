import { computePlayerStats } from './achievementsData';

export const QUEST_DEFINITIONS = [
  {
    id: 'complete-challenge-1',
    title: 'Complete 1 coding challenge',
    description: 'Solve any coding puzzle to earn your first quest bonus!',
    icon: '💻',
    target: 1,
    rewardXp: 20,
    rewardCoins: 10,
    getProgress: (stats) => stats.levelsCompleted,
  },
  {
    id: 'solve-loop-1',
    title: 'Solve a loop problem',
    description: 'Complete a loop coding challenge in Loop Lake (Levels 6–10).',
    icon: '🔄',
    target: 1,
    rewardXp: 30,
    rewardCoins: 15,
    getProgress: (stats) => stats.loopChallengesCompleted,
  },
  {
    id: 'no-hint-challenge',
    title: 'Solve a challenge without using a hint',
    description: 'Reach the flag cleanly on your own without opening Hint!',
    icon: '💡',
    target: 1,
    rewardXp: 15,
    rewardCoins: 10,
    getProgress: (stats) => (stats.hasPerfectSolve ? 1 : 0),
  },
  {
    id: 'earn-stars-3',
    title: 'Earn 3 stars across Puffland',
    description: 'Keep completing challenges to collect 3 shining stars.',
    icon: '⭐',
    target: 3,
    rewardXp: 40,
    rewardCoins: 25,
    getProgress: (stats) => stats.totalStars,
  },
];

/**
 * Derives live Quest progress and claim eligibility from Firestore gameplay data.
 */
export function resolveQuests({ profile, progress = {}, savedQuests = {} }) {
  const stats = computePlayerStats({ profile, progress });

  return QUEST_DEFINITIONS.map((def) => {
    const saved = savedQuests[def.id] || {};
    const rawProgress = Math.max(0, def.getProgress(stats));
    const currentProgress = Math.min(def.target, rawProgress);
    const completed = rawProgress >= def.target;
    const claimed = Boolean(saved.claimed);
    const canClaim = completed && !claimed;

    return {
      ...def,
      currentProgress,
      completed,
      claimed,
      canClaim,
      percent: Math.min(100, Math.round((currentProgress / def.target) * 100)),
    };
  });
}
