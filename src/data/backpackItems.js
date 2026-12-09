import { SHOP_ITEMS } from './shopItemsData';

export const EQUIPMENT_SLOTS = [
  'head',
  'face',
  'outfit',
  'back',
  'accessory',
  'pet',
  'effect',
];

export const EQUIPMENT_SLOT_META = [
  { id: 'head', label: 'Head', icon: '🧢' },
  { id: 'face', label: 'Face', icon: '🕶️' },
  { id: 'outfit', label: 'Outfit', icon: '👕' },
  { id: 'back', label: 'Back', icon: '🦸' },
  { id: 'accessory', label: 'Accessory', icon: '🪄' },
  { id: 'pet', label: 'Pet', icon: '🐾' },
  { id: 'effect', label: 'Special', icon: '✨' },
];

export const BACKPACK_CATEGORIES = [
  { id: 'all', label: 'All', icon: '⭐' },
  { id: 'outfits', label: 'Outfits', icon: '👕' },
  { id: 'accessories', label: 'Accessories', icon: '🎀' },
  { id: 'head', label: 'Head', icon: '🧢' },
  { id: 'face', label: 'Face', icon: '🕶️' },
  { id: 'back', label: 'Back', icon: '🦸' },
  { id: 'room', label: 'Room', icon: '🏠' },
  { id: 'special', label: 'Special', icon: '✨' },
];

export const EMPTY_EQUIPPED_ITEMS = {
  head: null,
  face: null,
  outfit: null,
  back: null,
  accessory: null,
  pet: null,
  effect: null,
};

export const DEFAULT_EQUIPPED_ITEMS = {
  head: 'star-explorer-cap',
  face: null,
  outfit: null,
  back: null,
  accessory: null,
  pet: null,
  effect: null,
};

/**
 * Starter items built into every explorer's Backpack + unlockable collectibles.
 */
export const STARTER_BACKPACK_ITEMS = [
  {
    id: 'star-explorer-cap',
    name: 'Star Explorer Cap',
    description: 'Your adventure cap!',
    category: 'head',
    groups: ['accessories', 'head'],
    slot: 'head',
    chipIcon: '🧢',
    icon: '🧢',
    rarity: 'Starter',
    actionType: 'equip',
    starterOwned: true,
    defaultEquipped: true,
    unlockCheck: () => true,
  },
  {
    id: 'rainbow-backpack',
    name: 'Rainbow Backpack',
    description: 'Your colorful adventure bag!',
    category: 'back',
    groups: ['accessories', 'back'],
    slot: 'back',
    chipIcon: '🎒',
    icon: '🎒',
    rarity: 'Starter',
    actionType: 'equip',
    starterOwned: true,
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'magic-glasses',
    name: 'Magic Glasses',
    description: 'See every wonder clearly!',
    category: 'face',
    groups: ['accessories', 'face'],
    slot: 'face',
    chipIcon: '🥽',
    icon: '👓',
    rarity: 'Starter',
    actionType: 'equip',
    starterOwned: true,
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'bunny-friend',
    name: 'Bunny Friend',
    description: 'A tiny hopping friend beside your buddy!',
    category: 'accessories',
    groups: ['accessories', 'pets'],
    slot: 'pet',
    chipIcon: '🐰',
    icon: '🐰',
    rarity: 'Cute',
    actionType: 'use',
    starterOwned: true,
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'flower-crown',
    name: 'Flower Crown',
    description: 'A pretty flower crown!',
    category: 'head',
    groups: ['accessories', 'head'],
    slot: 'head',
    chipIcon: '🌸',
    icon: '🌸',
    rarity: 'Pretty',
    actionType: 'equip',
    starterOwned: true,
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'golden-star',
    name: 'Golden Star Pin',
    description: 'A shiny golden star pin!',
    category: 'accessories',
    groups: ['accessories', 'special'],
    slot: 'accessory',
    chipIcon: '⭐',
    icon: '⭐',
    rarity: 'Shiny',
    actionType: 'equip',
    starterOwned: true,
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'moon-lamp',
    name: 'Moon Lamp',
    description: "Brightens your buddy's room!",
    category: 'room',
    groups: ['room'],
    slot: null,
    chipIcon: '🌙',
    icon: '🌙',
    rarity: 'Cozy',
    actionType: 'room',
    roomPlaceable: true,
    starterOwned: true,
    defaultEquipped: false,
    unlockCheck: () => true,
  },
  {
    id: 'mystery-box',
    name: 'Mystery Box',
    description: 'Complete 5 lessons to unlock!',
    category: 'special',
    groups: ['special'],
    slot: null,
    chipIcon: '🎁',
    icon: '🎁',
    rarity: 'Surprise',
    actionType: 'owned',
    defaultEquipped: false,
    unlockRequirementText: 'Complete 5 lessons to unlock!',
    unlockCheck: ({ stats }) => (stats?.levelsCompleted || 0) >= 5,
  },
];

// Unified catalog merging Starter items + Purchasable Shop items (single registry, no duplicates)
const mergedMap = new Map();
for (const starter of STARTER_BACKPACK_ITEMS) {
  mergedMap.set(starter.id, starter);
}
for (const shopItem of SHOP_ITEMS) {
  const existing = mergedMap.get(shopItem.id);
  const actionType = shopItem.roomPlaceable
    ? 'room'
    : shopItem.slot
      ? 'equip'
      : 'owned';
  mergedMap.set(shopItem.id, {
    ...(existing || {}),
    ...shopItem,
    chipIcon: shopItem.icon,
    actionType,
    fromShop: true,
  });
}

export const ALL_CUSTOMIZATION_ITEMS = Array.from(mergedMap.values());
export const ITEM_BY_ID = Object.fromEntries(
  ALL_CUSTOMIZATION_ITEMS.map((item) => [item.id, item])
);

// Keep BACKPACK_ITEMS export backward-compatible (starter items + owned shop items resolved dynamically)
export const BACKPACK_ITEMS = STARTER_BACKPACK_ITEMS;

export function getCustomizationItemById(id) {
  if (!id || typeof id !== 'string') return null;
  return ITEM_BY_ID[id] || null;
}

export function matchesBackpackCategory(item, categoryId) {
  if (!item) return false;
  if (!categoryId || categoryId === 'all') return true;
  if (item.category === categoryId) return true;
  if (Array.isArray(item.groups) && item.groups.includes(categoryId)) return true;
  if (categoryId === 'accessories' && ['head', 'face', 'back', 'accessory', 'pet'].includes(item.slot)) {
    return true;
  }
  return false;
}

/**
 * Normalizes saved equipment state across all 7 slots:
 * { head, face, outfit, back, accessory, pet, effect }.
 * Safely ignores unknown/unavailable item IDs without throwing.
 */
export function normalizeEquippedItems(raw, fallback = DEFAULT_EQUIPPED_ITEMS) {
  const base = { ...EMPTY_EQUIPPED_ITEMS };
  if (!raw || typeof raw !== 'object') {
    return { ...EMPTY_EQUIPPED_ITEMS, ...fallback };
  }

  const hasSlotShape = EQUIPMENT_SLOTS.some((slot) => slot in raw);

  if (hasSlotShape) {
    for (const slot of EQUIPMENT_SLOTS) {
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
    if (item?.slot && EQUIPMENT_SLOTS.includes(item.slot)) {
      base[item.slot] = id;
    }
  }
  return base;
}
