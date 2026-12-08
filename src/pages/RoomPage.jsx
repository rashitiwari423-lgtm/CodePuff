import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import RoomScene from '../components/room/RoomScene';
import RoomDecorationShelf from '../components/room/RoomDecorationShelf';
import CustomizationPanel from '../components/room/CustomizationPanel';
import { CoinIcon } from '../components/common/GameIcon';
import ThemeBackdrop from '../components/themes/ThemeBackdrop';
import {
  DEFAULT_EQUIPPED_ITEMS,
  normalizeEquippedItems,
} from '../data/backpackItems';
import {
  DEFAULT_WALLPAPER_ID,
  DEFAULT_WINDOW_ID,
  ROOM_ITEMS_CATALOG,
  TOTAL_ROOM_DECORATION_SLOTS,
  computeRoomLevel,
  computeRoomStylePercent,
  getDefaultItemPositions,
  getDefaultOwnedItems,
  getDefaultPlacedItems,
  toggleItemPlacement,
} from '../data/roomItemsData';
import {
  loadUserRoomState,
  saveUserRoomLayout,
} from '../firebase/roomStorage';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';

function readSyncedBackpackEquipped(uid, profileEquipped) {
  const v2Key = `wonderpuff_backpack_equipped_v2_${uid || 'guest'}`;
  const legacyKey = `wonderpuff_backpack_equipped_${uid || 'guest'}`;

  try {
    const savedV2 = localStorage.getItem(v2Key);
    if (savedV2) {
      return normalizeEquippedItems(JSON.parse(savedV2));
    }
    const savedLegacy = localStorage.getItem(legacyKey);
    if (savedLegacy) {
      return normalizeEquippedItems(JSON.parse(savedLegacy));
    }
  } catch {
    // Fallback below
  }

  if (profileEquipped) {
    return normalizeEquippedItems(profileEquipped);
  }
  return { ...DEFAULT_EQUIPPED_ITEMS };
}

export default function RoomPage({ defaultOpen = false }) {
  const { user, profile, inventory, purchaseItem } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const uid = user?.uid || null;

  const [roomOwnedItems, setRoomOwnedItems] = useState(() =>
    getDefaultOwnedItems()
  );
  const [placedItems, setPlacedItems] = useState(() =>
    getDefaultPlacedItems()
  );
  const [wallpaper, setWallpaper] = useState(DEFAULT_WALLPAPER_ID);
  const [windowId, setWindowId] = useState(DEFAULT_WINDOW_ID);
  const [itemPositions, setItemPositions] = useState(() =>
    getDefaultItemPositions()
  );
  const [previewState, setPreviewState] = useState({
    wallpaper: null,
    windowId: null,
    items: [],
  });
  const [isCustomizing, setIsCustomizing] = useState(defaultOpen);
  const [purchasingItemId, setPurchasingItemId] = useState(null);
  const [lampLit, setLampLit] = useState(true);
  const [justPlacedId, setJustPlacedId] = useState(null);
  const [isPipReacting, setIsPipReacting] = useState(false);
  const [pipReactionKey, setPipReactionKey] = useState(0);
  const [interactionMessage, setInteractionMessage] = useState(
    'Tap Pip, the lamp, or bookshelf to interact! ✨'
  );

  const [equippedItems, setEquippedItems] = useState(() =>
    readSyncedBackpackEquipped(uid, profile?.backpackEquipped)
  );

  const placedTimerRef = useRef(null);
  const pipTimerRef = useRef(null);

  // Merge room starter ownership with live Firestore Shop inventory
  const ownedItems = { ...roomOwnedItems, ...inventory };
  const coins = user ? (profile?.coins ?? 0) : 0;

  useEffect(() => {
    setIsCustomizing(defaultOpen);
  }, [defaultOpen]);

  // Keep Pip's Room appearance synced with Backpack equipment changes
  const refreshEquipped = useCallback(() => {
    setEquippedItems(readSyncedBackpackEquipped(uid, profile?.backpackEquipped));
  }, [uid, profile?.backpackEquipped]);

  useEffect(() => {
    refreshEquipped();
  }, [refreshEquipped]);

  useEffect(() => {
    window.addEventListener('storage', refreshEquipped);
    window.addEventListener('focus', refreshEquipped);
    return () => {
      window.removeEventListener('storage', refreshEquipped);
      window.removeEventListener('focus', refreshEquipped);
    };
  }, [refreshEquipped]);

  useEffect(() => {
    return () => {
      if (placedTimerRef.current) clearTimeout(placedTimerRef.current);
      if (pipTimerRef.current) clearTimeout(pipTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        uid ? `codepuff_visited_room_${uid}` : 'codepuff_visited_room_guest',
        '1'
      );
    } catch {
      // ignore storage quota errors
    }

    let active = true;
    loadUserRoomState(uid).then((state) => {
      if (!active) return;
      setRoomOwnedItems(state.ownedItems);
      setPlacedItems(state.placedItems);
      setWallpaper(state.wallpaper || DEFAULT_WALLPAPER_ID);
      setWindowId(state.windowId || DEFAULT_WINDOW_ID);
      setItemPositions(state.itemPositions || getDefaultItemPositions());
    });
    return () => {
      active = false;
    };
  }, [uid]);

  const triggerJustPlaced = (itemId) => {
    if (placedTimerRef.current) clearTimeout(placedTimerRef.current);
    setJustPlacedId(itemId);
    placedTimerRef.current = setTimeout(() => {
      setJustPlacedId(null);
    }, 650);
  };

  const triggerPipReaction = () => {
    if (pipTimerRef.current) clearTimeout(pipTimerRef.current);
    setPipReactionKey((k) => k + 1);
    setIsPipReacting(true);
    pipTimerRef.current = setTimeout(() => {
      setIsPipReacting(false);
    }, 750);
  };

  const persistLayout = async (next) => {
    await saveUserRoomLayout(uid, {
      ownedItems,
      placedItems: next.placedItems ?? placedItems,
      wallpaper: next.wallpaper ?? wallpaper,
      windowId: next.windowId ?? windowId,
      itemPositions: next.itemPositions ?? itemPositions,
    });
  };

  const handleToggleEquip = async (item) => {
    if (!ownedItems[item.id]) return;

    if (item.kind === 'wallpaper') {
      setWallpaper(item.id);
      setPreviewState((prev) => ({ ...prev, wallpaper: null }));
      await persistLayout({ wallpaper: item.id });
      playSound('click');
      setInteractionMessage(item.reaction || `Changed wall to ${item.name}! ✨`);
      return;
    }

    if (item.kind === 'window') {
      setWindowId(item.id);
      setPreviewState((prev) => ({ ...prev, windowId: null }));
      await persistLayout({ windowId: item.id });
      playSound('click');
      setInteractionMessage(item.reaction || `Window view changed! 🪟`);
      return;
    }

    const wasPlaced = placedItems.includes(item.id);
    const nextPlaced = toggleItemPlacement(placedItems, ownedItems, item.id);
    setPlacedItems(nextPlaced);
    await persistLayout({ placedItems: nextPlaced });
    playSound('click');

    if (!wasPlaced) {
      triggerJustPlaced(item.id);
      triggerPipReaction();
      setInteractionMessage(`✨ Placed ${item.name} in Pip's room!`);
    } else {
      setInteractionMessage(`Put ${item.name} back neatly 🌸`);
    }
  };

  const handleTogglePreview = (item) => {
    playSound('click');

    if (item.kind === 'wallpaper') {
      setPreviewState((prev) => ({
        ...prev,
        wallpaper: prev.wallpaper === item.id ? null : item.id,
      }));
      return;
    }

    if (item.kind === 'window') {
      setPreviewState((prev) => ({
        ...prev,
        windowId: prev.windowId === item.id ? null : item.id,
      }));
      return;
    }

    setPreviewState((prev) => {
      const exists = prev.items.includes(item.id);
      return {
        ...prev,
        items: exists
          ? prev.items.filter((id) => id !== item.id)
          : [...prev.items, item.id],
      };
    });
  };

  const handleClearPreviews = () => {
    playSound('click');
    setPreviewState({ wallpaper: null, windowId: null, items: [] });
  };

  const handleSetItemSlot = async (itemId, slot) => {
    playSound('click');
    const nextPositions = { ...itemPositions, [itemId]: slot };
    setItemPositions(nextPositions);
    if (ownedItems[itemId]) {
      await persistLayout({ itemPositions: nextPositions });
    }
  };

  const handleBuyAndKeep = async (item) => {
    if (ownedItems[item.id]) return;

    if (!user) {
      showToast({
        type: 'warning',
        message: 'Please log in to buy & save room items! 🌸',
      });
      return;
    }

    if (coins < item.price) {
      playSound('wrong');
      showToast({
        type: 'warning',
        message: 'Not enough coins yet! Complete a quest to earn more! 💗',
      });
      return;
    }

    setPurchasingItemId(item.id);
    try {
      const res = await purchaseItem(item);
      if (res.ok) {
        playSound('purchase');
        showToast({
          type: 'reward',
          message: `✨ Bought & placed ${item.name}!`,
        });

        if (item.kind === 'wallpaper') {
          setWallpaper(item.id);
          setPreviewState((prev) => ({ ...prev, wallpaper: null }));
          await persistLayout({ wallpaper: item.id });
        } else if (item.kind === 'window') {
          setWindowId(item.id);
          setPreviewState((prev) => ({ ...prev, windowId: null }));
          await persistLayout({ windowId: item.id });
        } else {
          const nextPlaced = placedItems.includes(item.id)
            ? placedItems
            : [...placedItems, item.id];
          setPlacedItems(nextPlaced);
          setPreviewState((prev) => ({
            ...prev,
            items: prev.items.filter((id) => id !== item.id),
          }));
          triggerJustPlaced(item.id);
          triggerPipReaction();
          await persistLayout({ placedItems: nextPlaced });
        }
      } else if (res.reason === 'insufficient_coins') {
        playSound('wrong');
        showToast({ type: 'warning', message: 'Not enough coins! 💗' });
      }
    } catch (err) {
      console.error('Room purchase failed:', err);
      showToast({
        type: 'error',
        message: 'Something went wrong. Please try again 💗',
      });
    } finally {
      setPurchasingItemId(null);
    }
  };

  const handleInteractCharacter = () => {
    playSound('click');
    triggerPipReaction();
    setInteractionMessage(
      equippedItems?.pet === 'bunny-friend'
        ? 'Pip and Bunny Friend love this cozy room! ✨🐰'
        : 'Pip says: Let’s decorate and explore! 🐰✨'
    );
  };

  const handleInteractItem = (item) => {
    playSound('click');
    if (
      item.id === 'star-lamp' ||
      item.id === 'moon-lamp' ||
      item.id === 'golden-coding-lamp'
    ) {
      setLampLit((prev) => {
        const next = !prev;
        setInteractionMessage(
          next
            ? `${item.name} is glowing softly! ✨`
            : `${item.name} resting in gentle twilight 🌙`
        );
        return next;
      });
      return;
    }
    setInteractionMessage(item.reaction || `${item.name} looks cozy here!`);
  };

  const ownedCount = Object.values(ownedItems).filter(Boolean).length;
  const roomLevel = computeRoomLevel(ownedCount);
  const stylePercent = computeRoomStylePercent(placedItems.length, ownedCount);

  const effectiveWallpaperId = previewState.wallpaper || wallpaper;
  const effectiveWindowId = previewState.windowId || windowId;
  const wallpaperItem = ROOM_ITEMS_CATALOG.find(
    (i) => i.id === effectiveWallpaperId
  );
  const windowItem = ROOM_ITEMS_CATALOG.find((i) => i.id === effectiveWindowId);

  return (
    <GameShell>
      <div className="wp-themed-page-bg relative flex flex-1 flex-col overflow-x-hidden bg-[#F7ECFC]">
        <ThemeBackdrop variant="page" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1260px] flex-1 flex-col gap-3.5 px-4 py-4 lg:px-6">
          {/* Header Row */}
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F4C2DA] bg-[#FFFDF9] text-2xl shadow-2xs">
                🏠
              </div>
              <div>
                <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D] md:text-[1.75rem]">
                  My Room
                </h1>
                <p className="text-xs font-semibold text-[#6F5893] md:text-sm">
                  Decorate Pip&apos;s room and make it your own! ✨
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#EAE0F8] bg-[#FFFDF9] px-4 py-1.5 shadow-2xs"
                title="Available Coins"
              >
                <CoinIcon className="h-4.5 w-4.5 shrink-0" />
                <span className="font-[var(--font-display)] text-sm font-bold tabular-nums text-[#45315D]">
                  {coins}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setIsCustomizing(true);
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-2xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-5 py-2 font-[var(--font-display)] text-sm font-semibold text-white shadow-[0_8px_18px_-5px_rgba(217,67,139,0.4)] transition-all duration-150 hover:from-[#F46AAE] hover:to-[#DE4B92] active:scale-95"
              >
                <Sparkles className="h-4 w-4" />
                <span>✨ Customize</span>
              </button>
            </div>
          </header>

          {/* Room Progress Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#DFD1F5] bg-[#FFFDF9]/92 px-4 py-2.5 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#F0D58C] bg-[#FFF8DF] px-3 py-1 font-[var(--font-display)] text-xs font-bold text-[#8E5912]">
                🏠 Room Level {roomLevel}
              </span>
              <span className="rounded-full border border-[#F2C6DC] bg-[#FFF5FA] px-3 py-1 font-[var(--font-display)] text-xs font-bold text-[#9A235C]">
                🌸 {placedItems.length} / {TOTAL_ROOM_DECORATION_SLOTS} Decorations
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-[#5B3E82]">
                ✨ {stylePercent}% Room Style
              </span>
              <div className="h-2.5 w-28 overflow-hidden rounded-full bg-[#EFE6FC]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EC549D] to-[#9B7CF6] transition-all duration-300"
                  style={{ width: `${stylePercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Main Large Interactive Bedroom Scene */}
          <RoomScene
            itemsCatalog={ROOM_ITEMS_CATALOG}
            placedItems={placedItems}
            previewItems={previewState.items}
            wallpaperItem={wallpaperItem}
            windowItem={windowItem}
            itemPositions={itemPositions}
            equippedItems={equippedItems}
            lampLit={lampLit}
            justPlacedId={justPlacedId}
            isPipReacting={isPipReacting}
            pipReactionKey={pipReactionKey}
            interactionMessage={interactionMessage}
            onInteractCharacter={handleInteractCharacter}
            onInteractItem={handleInteractItem}
          />

          {/* Horizontal Scrollable Room Tabs & Decoration Cards */}
          <RoomDecorationShelf
            itemsCatalog={ROOM_ITEMS_CATALOG}
            ownedItems={ownedItems}
            placedItems={placedItems}
            activeWallpaper={wallpaper}
            activeWindow={windowId}
            purchasingItemId={purchasingItemId}
            onToggleEquip={handleToggleEquip}
            onBuyAndKeep={handleBuyAndKeep}
            onSelectCategorySound={() => playSound('click')}
          />

          {/* Cute Child-Friendly Customize Modal */}
          <CustomizationPanel
            isOpen={isCustomizing}
            onClose={() => setIsCustomizing(false)}
            itemsCatalog={ROOM_ITEMS_CATALOG}
            ownedItems={ownedItems}
            placedItems={placedItems}
            activeWallpaper={wallpaper}
            activeWindow={windowId}
            previewState={previewState}
            itemPositions={itemPositions}
            purchasingItemId={purchasingItemId}
            onToggleEquip={handleToggleEquip}
            onTogglePreview={handleTogglePreview}
            onBuyAndKeep={handleBuyAndKeep}
            onSetItemSlot={handleSetItemSlot}
            onClearPreviews={handleClearPreviews}
          />
        </div>
      </div>
    </GameShell>
  );
}
