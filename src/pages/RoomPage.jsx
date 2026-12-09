import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Sparkles, Star } from 'lucide-react';
import RoomScene from '../components/room/RoomScene';
import RoomDecorationShelf from '../components/room/RoomDecorationShelf';
import CustomizationPanel from '../components/room/CustomizationPanel';
import RoomCareView from '../components/room/RoomCareView';
import PdfBottomNav from '../components/layout/PdfBottomNav';
import PdfDesktopHeader from '../components/layout/PdfDesktopHeader';
import { TinyBunnyIcon } from '../components/common/GameIcon';
import { useTheme } from '../context/ThemeContext';
import { useEquipment } from '../context/EquipmentContext';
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
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, authLoading, addBonusStars } = useAuth();
  const { theme, activeBuddy } = useTheme();
  const {
    equippedItems,
    ownedItems: eqOwnedItems,
    starsBalance,
    buyItem,
  } = useEquipment();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const uid = user?.uid || null;
  const initialDecorate = defaultOpen || searchParams.get('tab') === 'decorate';
  const [roomTab, setRoomTab] = useState(initialDecorate ? 'decorate' : 'care');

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
    'Tap your buddy, the lamp, or bookshelf to interact! ✨'
  );

  const placedTimerRef = useRef(null);
  const pipTimerRef = useRef(null);

  // Merge room starter ownership with live unified Shop + Backpack inventory
  const ownedItems = { ...roomOwnedItems, ...eqOwnedItems };

  useEffect(() => {
    setIsCustomizing(defaultOpen);
  }, [defaultOpen]);

  useEffect(() => {
    if (searchParams.get('tab') === 'decorate') {
      setRoomTab('decorate');
    }
  }, [searchParams]);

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

    setPurchasingItemId(item.id);
    try {
      const res = await buyItem(item);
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
      } else if (res.reason === 'insufficient_stars' || res.reason === 'insufficient_coins') {
        playSound('wrong');
        showToast({
          type: 'warning',
          message: res.message || 'Keep exploring to earn more stars! ⭐',
        });
      }
    } catch {
      showToast({
        type: 'warning',
        message: 'Keep exploring to earn more stars! ⭐',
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
  const totalStarsDisplay = starsBalance;
  const pdf = theme.pdf || {};
  const isSpace = theme.id === 'space';
  const activeTabBg = pdf.accentColor || '#EC4899';

  if (authLoading) {
    return (
      <div
        className="flex min-h-screen w-full items-center justify-center px-4 pb-24"
        style={{ backgroundColor: pdf.pageBg || '#F7EEFC' }}
      >
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md">
          <TinyBunnyIcon className="h-8 w-8 animate-pulse" />
          <span className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F]">
            Opening {activeBuddy.name}&apos;s Room...
          </span>
        </div>
        <PdfBottomNav />
      </div>
    );
  }

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 transition-colors duration-300 md:pb-10"
      style={{ backgroundColor: pdf.pageBg || '#F7EEFC' }}
    >
      <PdfDesktopHeader />

      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-3.5 px-4 pt-4 md:max-w-[1160px] md:gap-5 md:px-6 md:py-6">
        {/* Top Row matching PDF Page 8: "[←] {Buddy}'s Room | ⭐" + Mobile 2-tab bar / Desktop inline tabs */}
        <header className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/');
                }}
                aria-label="Back to Home"
                data-theme-isolated="true"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#231D3F] shadow-xs transition-transform active:scale-95 md:hidden"
              >
                <ArrowLeft className="h-4.5 w-4.5" strokeWidth={2.6} />
              </button>

              <h1
                className="truncate font-[var(--font-display)] text-xl font-extrabold md:text-2xl"
                style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}
              >
                {activeBuddy.name}&apos;s Room
              </h1>
            </div>

            <div
              data-theme-isolated="true"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#231D3F] shadow-xs md:hidden"
            >
              <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="tabular-nums">{totalStarsDisplay}</span>
            </div>
          </div>

          <div data-theme-isolated="true" className="flex shrink-0 items-center justify-between gap-2 md:justify-end">
            <div className="hidden items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold text-[#231D3F] shadow-xs md:inline-flex">
              <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="tabular-nums">{totalStarsDisplay}</span>
            </div>

            <div className="grid w-full grid-cols-2 rounded-full bg-white p-1 shadow-xs md:inline-flex md:w-auto md:p-0.5">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setRoomTab('care');
                }}
                className={`cursor-pointer rounded-full px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold transition-colors md:px-4 md:text-sm ${
                  roomTab === 'care' ? 'text-white' : 'text-[#5E5278]'
                }`}
                style={roomTab === 'care' ? { backgroundColor: activeTabBg } : undefined}
              >
                🧹 Care
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setRoomTab('decorate');
                }}
                className={`cursor-pointer rounded-full px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold transition-colors md:px-4 md:text-sm ${
                  roomTab === 'decorate' ? 'text-white' : 'text-[#5E5278]'
                }`}
                style={roomTab === 'decorate' ? { backgroundColor: activeTabBg } : undefined}
              >
                🛋️ Decorate
              </button>
            </div>
          </div>
        </header>

        {roomTab === 'care' ? (
          <RoomCareView
            placedItems={placedItems}
            onAwardStars={(delta) => addBonusStars(delta)}
            onSwitchToDecorate={() => {
              playSound('click');
              setRoomTab('decorate');
            }}
          />
        ) : (
          <div data-theme-isolated="true" className="flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white px-4 py-2.5 shadow-xs">
              <span className="font-[var(--font-display)] text-xs font-extrabold text-[#231D3F]">
                🏠 Level {roomLevel} &bull; ✨ {stylePercent}% Styled
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    navigate('/shop');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FFF5FA] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#B82D6F] ring-1 ring-[#F4B3D1] active:scale-95"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Shop</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setIsCustomizing(true);
                  }}
                  style={{ backgroundColor: activeTabBg }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-white shadow-xs active:scale-95"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Customize</span>
                </button>
              </div>
            </div>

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
        )}
      </div>

      <PdfBottomNav />
    </div>
  );
}
