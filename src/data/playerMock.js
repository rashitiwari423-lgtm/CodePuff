export const PLAYER_STATE = {
  name: 'Adventurer',
  level: 1,
  xp: 0,
  xpToNext: 200,
  coins: 0,
  gems: 0,
  hearts: 5,
  maxHearts: 5,
  stars: 0,
  currentWorld: 'Logic Garden',
};

export const PIP_LINES = [
  'Hi Adventurer! Ready to cast some code spells?',
  "Click Start Adventure when you're ready for the map!",
  "Pssst... I brought snacks and a warm laptop!",
  "Every bug we fix grows a new blossom!",
];

export const INITIAL_WORLDS = [
  {
    id: 'logic-garden',
    number: 1,
    name: 'Logic Garden',
    emoji: '🌸',
    topic: 'Programming Basics',
    startLevelId: 1,
    totalLevels: 5,
    completedLevels: 0,
    starsEarned: 0,
    maxStars: 15,
    unlocked: true,
    comingSoon: false,
    unlockThreshold: 0,
    unlockRequirementText: 'Starting World',
    flagLabel: '</>',
    description:
      'Begin your coding adventure! Learn the basics of programming with fun challenges.',
  },
  {
    id: 'loop-lake',
    number: 2,
    name: 'Loop Lake',
    emoji: '🌊',
    topic: 'Loops',
    startLevelId: 6,
    totalLevels: 5,
    completedLevels: 0,
    starsEarned: 0,
    maxStars: 15,
    unlocked: false,
    comingSoon: false,
    unlockThreshold: 5,
    unlockRequirementText: 'Complete Logic Garden',
    flagLabel: '↻',
    description:
      'Skip across glowing lily pads by repeating actions with loops!',
  },
  {
    id: 'function-forest',
    number: 3,
    name: 'Function Forest',
    emoji: '🌳',
    topic: 'Functions',
    startLevelId: 11,
    totalLevels: 5,
    completedLevels: 0,
    starsEarned: 0,
    maxStars: 15,
    unlocked: false,
    comingSoon: false,
    unlockThreshold: 5,
    unlockRequirementText: 'Complete Loop Lake',
    flagLabel: 'f()',
    description:
      'Bundle reusable code spells inside cozy treehouse functions!',
  },
  {
    id: 'algorithm-castle',
    number: 4,
    name: 'Algorithm Castle',
    emoji: '🏰',
    topic: 'Algorithms',
    startLevelId: 16,
    totalLevels: 5,
    completedLevels: 0,
    starsEarned: 0,
    maxStars: 15,
    unlocked: false,
    comingSoon: false,
    unlockThreshold: 5,
    unlockRequirementText: 'Complete Function Forest',
    flagLabel: '★',
    description:
      'Solve number, condition, array, and sum algorithms inside the royal castle!',
  },
  {
    id: 'bug-boss-arena',
    number: 5,
    name: 'Bug Kingdom',
    emoji: '👾',
    topic: 'Debugging',
    startLevelId: 21,
    totalLevels: 5,
    completedLevels: 0,
    starsEarned: 0,
    maxStars: 15,
    unlocked: false,
    comingSoon: false,
    unlockThreshold: 5,
    unlockRequirementText: 'Complete Algorithm Castle',
    flagLabel: '!',
    description:
      'Find and fix tricky bugs to challenge NullBug Boss!',
  },
];

/**
 * Derives live world unlock status sequentially from previous world completion.
 */
export function resolveWorldsWithProgress(worlds) {
  return worlds.map((world, index) => {
    if (index === 0) {
      return { ...world, unlocked: true };
    }
    const prevWorld = worlds[index - 1];
    const unlocked = prevWorld.completedLevels >= world.unlockThreshold;
    return { ...world, unlocked };
  });
}
