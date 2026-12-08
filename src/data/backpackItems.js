export const BACKPACK_CATEGORIES = [
  { id: 'all', label: 'All', icon: '⭐' },
  { id: 'outfits', label: 'Outfits', icon: '👕' },
  { id: 'pets', label: 'Pets', icon: '🐾' },
  { id: 'room', label: 'Room', icon: '🏠' },
  { id: 'collectibles', label: 'Collectibles', icon: '🎒' },
];

export const EMPTY_EQUIPPED_ITEMS = {
  head: null,
  face: null,
  back: null,
  pet: null,
};

export const DEFAULT_EQUIPPED_ITEMS = {
  head: 'star-explorer-cap',
  face: null,
  back: null,
  pet: null,
};

export const BACKPACK_ITEMS = [
  {
    id: 'star-explorer-cap',
    name: 'Star Explorer Cap',
    description: 'Your adventure cap!',
    category: 'outfits',
    slot: 'head',
    chipIcon: '🧢',
    rarity: 'Starter',
    actionType: 'equip',
    defaultEquipped: true,
    unlockCheck: () => true,
  },
  {
    id: 'rainbow-backpack',
    name: 'Rainbow Backpack',
    description: 'Your colorful buddy!',
    category: 'collectibles',
    slot: 'back',
    chipIcon: '🎒',
    rarity: 'Rare',
    actionType: 'equip',
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'magic-glasses',
    name: 'Magic Glasses',
    description: 'See the wonder clearly!',
    category: 'outfits',
    slot: 'face',
    chipIcon: '🥽',
    rarity: 'Cool',
    actionType: 'equip',
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'bunny-friend',
    name: 'Bunny Friend',
    description: 'A tiny friend for Pip!',
    category: 'pets',
    slot: 'pet',
    chipIcon: '🐰',
    rarity: 'Cute',
    actionType: 'use',
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'flower-crown',
    name: 'Flower Crown',
    description: 'A pretty flower crown!',
    category: 'outfits',
    slot: 'head',
    chipIcon: '🌸',
    rarity: 'Pretty',
    actionType: 'equip',
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'golden-star',
    name: 'Golden Star',
    description: 'A shiny collectible!',
    category: 'collectibles',
    slot: null,
    chipIcon: '⭐',
    rarity: 'Shiny',
    actionType: 'owned',
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'moon-lamp',
    name: 'Moon Lamp',
    description: "Brightens Pip's Room!",
    category: 'room',
    slot: null,
    chipIcon: '🌙',
    rarity: 'Cozy',
    actionType: 'room',
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'mystery-box',
    name: 'Mystery Box',
    description: 'Complete more quests to unlock!',
    category: 'collectibles',
    slot: null,
    chipIcon: '🎁',
    rarity: 'Surprise',
    actionType: 'owned',
    defaultEquipped: false,
    unlockRequirementText: 'Keep exploring to unlock!',
    unlockCheck: ({ stats }) => (stats?.levelsCompleted || 0) >= 5,
  },
];

const ITEM_BY_ID = Object.fromEntries(BACKPACK_ITEMS.map((item) => [item.id, item]));

/**
 * Normalizes saved equipment state (supports both new slot-based objects and
 * legacy { [itemId]: boolean } maps) into { head, face, back, pet }.
 */
export function normalizeEquippedItems(raw) {
  const base = { ...EMPTY_EQUIPPED_ITEMS };
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_EQUIPPED_ITEMS };
  }

  const hasSlotShape =
    'head' in raw || 'face' in raw || 'back' in raw || 'pet' in raw;

  if (hasSlotShape) {
    for (const slot of ['head', 'face', 'back', 'pet']) {
      const id = raw[slot];
      if (id && ITEM_BY_ID[id]?.slot === slot) {
        base[slot] = id;
      }
    }
    return base;
  }

  // Migrate legacy boolean map { [itemId]: true }
  for (const [id, isOn] of Object.entries(raw)) {
    if (!isOn) continue;
    const item = ITEM_BY_ID[id];
    if (item?.slot) {
      base[item.slot] = id;
    }
  }
  return base;
}
