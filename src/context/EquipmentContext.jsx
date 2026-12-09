import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ALL_CUSTOMIZATION_ITEMS,
  DEFAULT_EQUIPPED_ITEMS,
  EQUIPMENT_SLOTS,
  getCustomizationItemById,
  normalizeEquippedItems,
} from '../data/backpackItems';
import { getDefaultOwnedItems } from '../data/roomItemsData';
import { saveUserEquippedItems } from '../firebase/userProgress';
import { useAuth } from './AuthContext';
import { useTheme } from './ThemeContext';

const EquipmentContext = createContext(null);

function getStorageKey(uid) {
  return `wonderpuff_backpack_equipped_v3_${uid || 'guest'}`;
}

function readStoredEquipped(uid, profileEquipped) {
  const keys = [
    getStorageKey(uid),
    `wonderpuff_backpack_equipped_v2_${uid || 'guest'}`,
    `wonderpuff_backpack_equipped_${uid || 'guest'}`,
  ];

  for (const key of keys) {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        return normalizeEquippedItems(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }

  if (profileEquipped && typeof profileEquipped === 'object') {
    return normalizeEquippedItems(profileEquipped);
  }
  return { ...DEFAULT_EQUIPPED_ITEMS };
}

function writeStoredEquipped(uid, nextEquipped) {
  try {
    const serialized = JSON.stringify(nextEquipped);
    localStorage.setItem(getStorageKey(uid), serialized);
    localStorage.setItem(`wonderpuff_backpack_equipped_v2_${uid || 'guest'}`, serialized);
  } catch {
    // ignore storage quota errors
  }
}

export function EquipmentProvider({ children }) {
  const {
    user,
    profile,
    stats,
    inventory,
    spendableStars,
    authLoading,
    purchaseItem,
  } = useAuth();
  const { themeId, activeBuddyId } = useTheme();

  const uid = user?.uid || null;
  const inFlightPurchaseRef = useRef(false);

  const [equippedItems, setEquippedItems] = useState(() =>
    readStoredEquipped(uid, profile?.backpackEquipped)
  );
  const [lastEquipBurst, setLastEquipBurst] = useState(null);

  // Sync whenever authenticated user or Firestore backpackEquipped changes (e.g. login / refresh)
  useEffect(() => {
    setEquippedItems(readStoredEquipped(uid, profile?.backpackEquipped));
  }, [uid, profile?.backpackEquipped]);

  // Unified ownership map combining starter backpack items, starter room items, and Firestore/guest Shop inventory
  const ownedItems = useMemo(() => {
    const map = { ...getDefaultOwnedItems(), ...(inventory || {}) };
    for (const item of ALL_CUSTOMIZATION_ITEMS) {
      if (item.starterOwned) {
        map[item.id] = true;
      } else if (item.unlockCheck && !item.fromShop) {
        if (item.unlockCheck({ stats })) {
          map[item.id] = true;
        }
      }
    }
    return map;
  }, [inventory, stats]);

  // Prune any equipped item that is invalid or missing safely
  const sanitizedEquipped = useMemo(() => {
    const next = normalizeEquippedItems(equippedItems);
    for (const slot of EQUIPMENT_SLOTS) {
      const id = next[slot];
      if (!id) continue;
      const meta = getCustomizationItemById(id);
      if (!meta || meta.slot !== slot) {
        next[slot] = null;
      } else if (!ownedItems[id]) {
        next[slot] = null;
      }
    }
    return next;
  }, [equippedItems, ownedItems]);

  const persistEquipped = useCallback(
    (next) => {
      writeStoredEquipped(uid, next);
      if (uid) {
        saveUserEquippedItems({ uid, equippedItems: next }).catch(() => {
          // Local storage remains intact if offline
        });
      }
    },
    [uid]
  );

  const isOwned = useCallback(
    (itemId) => Boolean(itemId && ownedItems[itemId]),
    [ownedItems]
  );

  const isEquipped = useCallback(
    (itemId) => {
      if (!itemId) return false;
      const item = getCustomizationItemById(itemId);
      if (!item?.slot) return false;
      return sanitizedEquipped[item.slot] === itemId;
    },
    [sanitizedEquipped]
  );

  const getEquippedItems = useCallback(() => sanitizedEquipped, [sanitizedEquipped]);

  /**
   * Equips an owned item into its slot, automatically replacing any previous item
   * in the same slot while preserving all other compatible slots.
   */
  const equipItem = useCallback(
    (itemOrId) => {
      const id = typeof itemOrId === 'string' ? itemOrId : itemOrId?.id;
      const item = getCustomizationItemById(id);
      if (!item || !item.slot || !EQUIPMENT_SLOTS.includes(item.slot)) {
        return { ok: false, reason: 'not_equippable' };
      }
      if (!ownedItems[item.id]) {
        return { ok: false, reason: 'not_owned' };
      }

      const next = {
        ...sanitizedEquipped,
        [item.slot]: item.id,
      };
      setEquippedItems(next);
      persistEquipped(next);
      setLastEquipBurst({ key: Date.now(), itemId: item.id, action: 'equip' });
      return { ok: true, equipped: next, item };
    },
    [ownedItems, sanitizedEquipped, persistEquipped]
  );

  /**
   * Unequips by slot name ('head', 'face', ...) or item ID.
   */
  const unequipItem = useCallback(
    (slotOrItemId) => {
      let targetSlot = null;
      let removedId = null;

      if (EQUIPMENT_SLOTS.includes(slotOrItemId)) {
        targetSlot = slotOrItemId;
        removedId = sanitizedEquipped[targetSlot] || null;
      } else {
        const id = typeof slotOrItemId === 'string' ? slotOrItemId : slotOrItemId?.id;
        const item = getCustomizationItemById(id);
        if (item?.slot && sanitizedEquipped[item.slot] === item.id) {
          targetSlot = item.slot;
          removedId = item.id;
        }
      }

      if (!targetSlot) return { ok: false, reason: 'invalid_slot' };

      const next = {
        ...sanitizedEquipped,
        [targetSlot]: null,
      };
      setEquippedItems(next);
      persistEquipped(next);
      setLastEquipBurst({ key: Date.now(), itemId: removedId, action: 'unequip' });
      return { ok: true, equipped: next };
    },
    [sanitizedEquipped, persistEquipped]
  );

  const toggleEquipItem = useCallback(
    (itemOrId) => {
      const id = typeof itemOrId === 'string' ? itemOrId : itemOrId?.id;
      if (isEquipped(id)) {
        return unequipItem(id);
      }
      return equipItem(id);
    },
    [isEquipped, unequipItem, equipItem]
  );

  /**
   * Safe single-flight purchase handler connecting Shop + Room Decor + Backpack.
   */
  const buyItem = useCallback(
    async (item) => {
      if (!item?.id) {
        return { ok: false, reason: 'invalid_item' };
      }
      if (inFlightPurchaseRef.current) {
        return { ok: false, reason: 'in_flight' };
      }
      if (ownedItems[item.id]) {
        return { ok: false, reason: 'already_owned' };
      }
      const price = Math.max(0, Number(item.price || 0));
      if (spendableStars < price) {
        return {
          ok: false,
          reason: 'insufficient_stars',
          message: 'Keep exploring to earn more stars! ⭐',
        };
      }

      inFlightPurchaseRef.current = true;
      try {
        const res = await purchaseItem(item);
        if (!res.ok) {
          if (res.reason === 'insufficient_coins' || res.reason === 'insufficient_stars') {
            return {
              ok: false,
              reason: 'insufficient_stars',
              message: 'Keep exploring to earn more stars! ⭐',
            };
          }
          return res;
        }
        return { ok: true, item, itemId: item.id };
      } finally {
        inFlightPurchaseRef.current = false;
      }
    },
    [ownedItems, spendableStars, purchaseItem]
  );

  const allItems = useMemo(
    () =>
      ALL_CUSTOMIZATION_ITEMS.map((item) => {
        const owned = Boolean(ownedItems[item.id]);
        const equipped = Boolean(item.slot && sanitizedEquipped[item.slot] === item.id);
        return {
          ...item,
          owned,
          unlocked: owned,
          equipped,
        };
      }),
    [ownedItems, sanitizedEquipped]
  );

  const value = useMemo(
    () => ({
      character: activeBuddyId,
      theme: themeId,
      equippedItems: sanitizedEquipped,
      equipped: sanitizedEquipped,
      ownedItems,
      allItems,
      starsBalance: spendableStars,
      inventoryLoading: authLoading,
      lastEquipBurst,
      equipItem,
      unequipItem,
      toggleEquipItem,
      isEquipped,
      isOwned,
      getEquippedItems,
      buyItem,
    }),
    [
      activeBuddyId,
      themeId,
      sanitizedEquipped,
      ownedItems,
      allItems,
      spendableStars,
      authLoading,
      lastEquipBurst,
      equipItem,
      unequipItem,
      toggleEquipItem,
      isEquipped,
      isOwned,
      getEquippedItems,
      buyItem,
    ]
  );

  return (
    <EquipmentContext.Provider value={value}>
      {children}
    </EquipmentContext.Provider>
  );
}

export function useEquipment() {
  const ctx = useContext(EquipmentContext);
  if (!ctx) {
    throw new Error('useEquipment must be used inside an EquipmentProvider');
  }
  return ctx;
}

export function useOptionalEquipment() {
  return useContext(EquipmentContext);
}
