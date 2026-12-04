import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import RoomScene from '../components/room/RoomScene';
import CustomizationPanel from '../components/room/CustomizationPanel';
import { CoinIcon } from '../components/common/GameIcon';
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

export default function RoomPage({ defaultOpen = false }) {
  const { user, profile, inventory, purchaseItem } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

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
  const [interactionMessage, setInteractionMessage] = useState(
    'Tap Pip, the laptop, or bookshelf to interact! ✨'
  );

  // Merge room starter ownership with live Firestore Shop inventory
  const ownedItems = { ...roomOwnedItems, ...inventory };
  const coins = user ? (profile?.coins ?? 0) : 0;

  useEffect(() => {
    setIsCustomizing(defaultOpen);
  }, [defaultOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(
        user?.uid ? `codepuff_visited_room_${user.uid}` : 'codepuff_visited_room_guest',
        '1'
      );
    } catch {
      // ignore storage quota errors
    }

    let active = true;
    loadUserRoomState(user?.uid).then((state) => {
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
  }, [user?.uid]);

  const persistLayout = async (next) => {
    await saveUserRoomLayout(user?.uid, {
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
      return;
    }

    if (item.kind === 'window') {
      setWindowId(item.id);
      setPreviewState((prev) => ({ ...prev, windowId: null }));
      await persistLayout({ windowId: item.id });
      playSound('click');
      return;
    }

    const nextPlaced = toggleItemPlacement(placedItems, ownedItems, item.id);
    setPlacedItems(nextPlaced);
    await persistLayout({ placedItems: nextPlaced });
    playSound('click');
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
        message: 'Not enough coins! 💗',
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
          message: `✨ Bought & equipped ${item.name}!`,
        });

        // Equip newly bought item & remove from preview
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
    setInteractionMessage('Ready for another quest? 🐰');
  };

  const handleInteractItem = (item) => {
    playSound('click');
    setInteractionMessage(item.reaction || `${item.name} looks cozy here!`);
  };

  const ownedCount = Object.values(ownedItems).filter(Boolean).length;
  const roomLevel = computeRoomLevel(ownedCount);
  const stylePercent = computeRoomStylePercent(placedItems.length, ownedCount);
  const characterId = profile?.character || 'bunny';

  const effectiveWallpaperId = previewState.wallpaper || wallpaper;
  const effectiveWindowId = previewState.windowId || windowId;
  const wallpaperItem = ROOM_ITEMS_CATALOG.find(
    (i) => i.id === effectiveWallpaperId
  );
  const windowItem = ROOM_ITEMS_CATALOG.find((i) => i.id === effectiveWindowId);

  return (
    <GameShell>
      <div className="flex flex-1 flex-col bg-[#F7ECFC]">
        <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col gap-3.5 px-4 py-4 lg:px-6">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D] md:text-[1.75rem]">
                🏠 My Room
              </h1>
              <p className="text-xs font-semibold text-[#6F5893] md:text-sm">
                Create your perfect coding space ✨
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE0F8] bg-[#FFFDF9] px-3.5 py-1.5 shadow-2xs"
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
                  setIsCustomizing((prev) => !prev);
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border px-4 py-2 font-[var(--font-display)] text-sm font-semibold transition-all duration-150 ${
                  isCustomizing
                    ? 'border-[#DDD0F4] bg-[#FFFDF9] text-[#5B3E82] hover:bg-[#FAF5FF]'
                    : 'border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] text-white shadow-[0_8px_18px_-5px_rgba(217,67,139,0.4)]'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>{isCustomizing ? 'Hide Customize' : '✨ Customize'}</span>
              </button>
            </div>
          </div>

          {/* Room Stats HUD Row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#DFD1F5] bg-[#FFFDF9]/90 px-4 py-2.5 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#F0D58C] bg-[#FFF8DF] px-3 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#8E5912]">
                🏠 Room Level {roomLevel}
              </span>
              <span className="rounded-full border border-[#F2C6DC] bg-[#FFF5FA] px-3 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#9A235C]">
                🌸 {placedItems.length} / {TOTAL_ROOM_DECORATION_SLOTS} Decorations
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-[#5B3E82]">
                ✨ {stylePercent}% Room Style
              </span>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-[#EFE6FC]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EC549D] to-[#9B7CF6] transition-all duration-300"
                  style={{ width: `${stylePercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Main Large Customizable Room Scene */}
          <RoomScene
            itemsCatalog={ROOM_ITEMS_CATALOG}
            placedItems={placedItems}
            previewItems={previewState.items}
            wallpaperItem={wallpaperItem}
            windowItem={windowItem}
            itemPositions={itemPositions}
            characterId={characterId}
            interactionMessage={interactionMessage}
            onInteractCharacter={handleInteractCharacter}
            onInteractItem={handleInteractItem}
          />

          {/* Unified Customization & Shop Drawer */}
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
