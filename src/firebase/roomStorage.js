import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import { db } from '../firebase/firebase';
import {
  DEFAULT_WALLPAPER_ID,
  DEFAULT_WINDOW_ID,
  getDefaultItemPositions,
  getDefaultOwnedItems,
  getDefaultPlacedItems,
} from '../data/roomItemsData';

function getRoomStorageKey(uid) {
  return uid ? `codepuff_room_state_v2_${uid}` : 'codepuff_room_state_v2_guest';
}

function getEmptyRoomLayout() {
  return {
    ownedItems: getDefaultOwnedItems(),
    placedItems: getDefaultPlacedItems(),
    wallpaper: DEFAULT_WALLPAPER_ID,
    windowId: DEFAULT_WINDOW_ID,
    itemPositions: getDefaultItemPositions(),
  };
}

function readLocalRoomState(uid) {
  try {
    const raw = localStorage.getItem(getRoomStorageKey(uid));
    if (!raw) return getEmptyRoomLayout();
    const parsed = JSON.parse(raw);
    return {
      ownedItems: parsed.ownedItems || getDefaultOwnedItems(),
      placedItems: Array.isArray(parsed.placedItems)
        ? parsed.placedItems
        : getDefaultPlacedItems(),
      wallpaper: parsed.wallpaper || DEFAULT_WALLPAPER_ID,
      windowId: parsed.windowId || DEFAULT_WINDOW_ID,
      itemPositions: {
        ...getDefaultItemPositions(),
        ...(parsed.itemPositions || {}),
      },
    };
  } catch {
    return getEmptyRoomLayout();
  }
}

function writeLocalRoomState(uid, state) {
  try {
    localStorage.setItem(getRoomStorageKey(uid), JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Loads users/{uid}/inventory and users/{uid}/room/state when logged in.
 */
export async function loadUserRoomState(uid) {
  if (!uid) {
    return getEmptyRoomLayout();
  }

  try {
    const inventoryRef = collection(db, 'users', uid, 'inventory');
    const inventorySnap = await getDocs(inventoryRef);

    const ownedItems = getDefaultOwnedItems();
    inventorySnap.forEach((docSnap) => {
      const data = docSnap.data();
      if (data?.owned !== false && data?.purchased !== false) {
        ownedItems[docSnap.id] = true;
      }
    });

    const roomRef = doc(db, 'users', uid, 'room', 'state');
    const roomSnap = await getDoc(roomRef);
    const roomData = roomSnap.exists() ? roomSnap.data() : {};

    const state = {
      ownedItems,
      placedItems: Array.isArray(roomData?.placedItems)
        ? roomData.placedItems
        : getDefaultPlacedItems(),
      wallpaper: roomData?.wallpaper || DEFAULT_WALLPAPER_ID,
      windowId: roomData?.windowId || DEFAULT_WINDOW_ID,
      itemPositions: {
        ...getDefaultItemPositions(),
        ...(roomData?.itemPositions || {}),
      },
    };

    writeLocalRoomState(uid, state);
    return state;
  } catch {
    return readLocalRoomState(uid);
  }
}

/**
 * Saves users/{uid}/room/state ({ wallpaper, windowId, placedItems, itemPositions, equippedItems })
 * and caches locally per user.
 */
export async function saveUserRoomLayout(uid, layout) {
  writeLocalRoomState(uid, layout);
  if (!uid) return;

  try {
    const roomRef = doc(db, 'users', uid, 'room', 'state');
    await setDoc(
      roomRef,
      {
        wallpaper: layout.wallpaper,
        windowId: layout.windowId,
        placedItems: layout.placedItems,
        itemPositions: layout.itemPositions,
        equippedItems: [
          layout.wallpaper,
          layout.windowId,
          ...(layout.placedItems || []),
        ],
      },
      { merge: true }
    );
  } catch {
    // Local cache preserves UX if network drops temporarily
  }
}

// Legacy alias kept cleanly for compatibility
export async function saveUserPlacedItems(uid, ownedItems, placedItems) {
  const current = readLocalRoomState(uid);
  return saveUserRoomLayout(uid, {
    ...current,
    ownedItems,
    placedItems,
  });
}
