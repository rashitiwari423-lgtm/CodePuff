import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Home, Lock, ShoppingBag, Sparkles, Star } from 'lucide-react';
import PdfDesktopHeader from '../components/layout/PdfDesktopHeader';
import PdfBottomNav from '../components/layout/PdfBottomNav';
import PipLookPreview from '../components/backpack/PipLookPreview';
import ItemArtwork from '../components/customization/ItemArtwork';
import {
  BACKPACK_CATEGORIES,
  matchesBackpackCategory,
} from '../data/backpackItems';
import { useTheme } from '../context/ThemeContext';
import { useEquipment } from '../context/EquipmentContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';

export default function BackpackPage() {
  const navigate = useNavigate();
  const { theme, activeBuddy } = useTheme();
  const {
    allItems,
    equippedItems,
    starsBalance,
    inventoryLoading,
    equipItem,
    unequipItem,
  } = useEquipment();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [activeCategory, setActiveCategory] = useState('all');
  const [previewItemId, setPreviewItemId] = useState(null);
  const [previewMood, setPreviewMood] = useState('happy');
  const [isReacting, setIsReacting] = useState(false);
  const [reactionKey, setReactionKey] = useState(0);
  const reactionTimerRef = useRef(null);

  const pdf = theme?.pdf || {};
  const isSpace = theme?.id === 'space';
  const accentColor = pdf.accentColor || '#EC4899';

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    };
  }, []);

  const triggerReaction = () => {
    if (reactionTimerRef.current) clearTimeout(reactionTimerRef.current);
    setReactionKey((k) => k + 1);
    setIsReacting(true);
    reactionTimerRef.current = setTimeout(() => {
      setIsReacting(false);
    }, 850);
  };

  // Show all owned items (starter + shop purchases) plus starter milestone locks like Mystery Box
  const collectionItems = useMemo(() => {
    return allItems
      .filter((item) => item.owned || !item.fromShop)
      .map((item) => ({
        ...item,
        isPreviewing: previewItemId === item.id,
      }));
  }, [allItems, previewItemId]);

  const previewItem = useMemo(
    () => collectionItems.find((item) => item.id === previewItemId) || null,
    [collectionItems, previewItemId]
  );

  // Merge currently previewed item onto saved equippedItems for immediate character preview
  const displayedEquippedItems = useMemo(() => {
    if (!previewItem?.slot || !previewItem.owned) {
      return equippedItems;
    }
    return {
      ...equippedItems,
      [previewItem.slot]: previewItem.id,
    };
  }, [equippedItems, previewItem]);

  const filteredItems = useMemo(() => {
    return collectionItems.filter((item) =>
      matchesBackpackCategory(item, activeCategory)
    );
  }, [collectionItems, activeCategory]);

  const ownedCount = collectionItems.filter((i) => i.owned).length;

  const handleEquipItem = (item) => {
    if (!item?.owned || !item.slot) return;
    playSound('click');
    const res = equipItem(item);
    if (res.ok) {
      setPreviewItemId(null);
      triggerReaction();
      showToast({
        type: 'success',
        message:
          item.slot === 'pet'
            ? `🐾 ${item.name} is now beside ${activeBuddy.name}!`
            : `✨ ${item.name} equipped on ${activeBuddy.name}!`,
      });
    }
  };

  const handleUnequipItem = (slot, item) => {
    if (!slot) return;
    playSound('click');
    unequipItem(slot);
    if (previewItemId === item?.id) {
      setPreviewItemId(null);
    }
    showToast({
      type: 'info',
      message: `🎒 Put ${item?.name || 'item'} back in backpack.`,
    });
  };

  const handleCardSelect = (item) => {
    if (!item.owned) return;
    if (item.roomPlaceable) {
      playSound('click');
      navigate('/room?tab=decorate');
      return;
    }
    if (!item.slot) {
      playSound('click');
      showToast({
        type: 'info',
        message: `⭐ ${item.name} is safely collected in your Backpack!`,
      });
      return;
    }
    playSound('click');
    if (item.equipped) {
      setPreviewItemId(null);
      return;
    }
    setPreviewItemId((cur) => (cur === item.id ? null : item.id));
  };

  if (inventoryLoading) {
    return (
      <div
        className="flex min-h-screen w-full items-center justify-center pb-24"
        style={{ backgroundColor: pdf.pageBg || '#F7EEFC' }}
      >
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md">
          <Sparkles className="h-5 w-5 animate-spin text-[#EC4899]" />
          <span className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F]">
            Opening your Backpack...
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

      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 px-4 pt-4 md:max-w-[1180px] md:gap-5 md:px-6 md:py-6">
        {/* Top Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                navigate('/');
              }}
              aria-label="Back to Home"
              data-theme-isolated="true"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#231D3F] shadow-xs transition-transform active:scale-95 md:hidden"
            >
              <ArrowLeft className="h-4.5 w-4.5" strokeWidth={2.6} />
            </button>
            <div>
              <h1
                className="font-[var(--font-display)] text-xl font-extrabold sm:text-2xl"
                style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}
              >
                🎒 Backpack
              </h1>
              <p
                className="text-xs font-bold sm:text-sm"
                style={{ color: isSpace ? '#CBD5E1' : '#5E5278' }}
              >
                {ownedCount} items collected • Tap any item to preview on {activeBuddy.name}!
              </p>
            </div>
          </div>

          <div data-theme-isolated="true" className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold text-[#231D3F] shadow-xs">
              <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="tabular-nums">{starsBalance}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                navigate('/shop');
              }}
              style={{ backgroundColor: accentColor }}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-white shadow-sm transition-transform active:scale-95 sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Visit Shop</span>
            </button>
          </div>
        </header>

        {/* Responsive Workspace: Mobile Preview First -> Categories -> Grid; Desktop Left Preview + Right Inventory */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[360px_1fr] lg:items-start">
          <PipLookPreview
            equippedItems={displayedEquippedItems}
            previewItem={previewItem}
            previewMood={previewMood}
            onChangeMood={setPreviewMood}
            isReacting={isReacting}
            reactionKey={reactionKey}
            onEquipPreview={handleEquipItem}
            onCancelPreview={() => setPreviewItemId(null)}
            onUnequipSlot={handleUnequipItem}
          />

          <section aria-label="Backpack collection" className="flex min-w-0 flex-col gap-3.5">
            {/* Horizontal Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Backpack categories"
              data-theme-isolated="true"
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap"
            >
              {BACKPACK_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      playSound('click');
                      setActiveCategory(cat.id);
                    }}
                    className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-[var(--font-display)] text-xs font-extrabold shadow-xs transition-all active:scale-95 sm:text-sm ${
                      isActive ? 'text-white' : 'bg-white text-[#5E5278] hover:bg-[#FAF5FF]'
                    }`}
                    style={isActive ? { backgroundColor: accentColor } : undefined}
                  >
                    <span aria-hidden="true">{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Empty State when a category has no items */}
            {filteredItems.length === 0 ? (
              <div
                data-theme-isolated="true"
                className="flex flex-col items-center justify-center rounded-[2rem] border-2 border-[#DFCEFA] bg-white px-6 py-12 text-center shadow-sm"
              >
                <Sparkles className="h-10 w-10 text-[#EC4899]" />
                <h2 className="mt-2 font-[var(--font-display)] text-lg font-extrabold text-[#231D3F]">
                  Nothing here yet! Explore the shop! ✨
                </h2>
                <p className="mt-1 text-sm font-bold text-[#6E5C89]">
                  Unlock cool items in Puff Shop using the stars you earn!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    navigate('/shop');
                  }}
                  style={{ backgroundColor: accentColor }}
                  className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 font-[var(--font-display)] text-sm font-extrabold text-white shadow-md active:scale-95"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>VISIT SHOP</span>
                </button>
              </div>
            ) : (
              <div data-theme-isolated="true" className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item) => {
                  const isLocked = !item.owned;
                  const isHighlighted = item.isPreviewing || item.equipped;
                  const isEquippable = Boolean(item.slot && !isLocked);

                  return (
                    <article
                      key={item.id}
                      onClick={() => handleCardSelect(item)}
                      className={`flex flex-col justify-between rounded-[1.65rem] border-2 p-3 text-center transition-all duration-150 ${
                        isLocked
                          ? 'border-[#E5DAFA] bg-[#F6F1FC] opacity-85'
                          : item.isPreviewing
                            ? 'cursor-pointer border-[#EC549D] bg-white ring-3 ring-[#FFE0EF] shadow-md'
                            : isHighlighted
                              ? 'cursor-pointer border-[#4ADE80] bg-[#F7FFF9] shadow-sm hover:-translate-y-0.5'
                              : isEquippable
                                ? 'cursor-pointer border-[#DFCEFA] bg-white shadow-xs hover:-translate-y-0.5 hover:border-[#C4B5FD]'
                                : 'cursor-pointer border-[#DFCEFA] bg-white shadow-xs hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <div className="flex w-full items-center justify-between">
                          <span className="rounded-full bg-[#F5EEFF] px-2 py-0.5 text-[10px] font-extrabold text-[#6D4D9A]">
                            {item.slot ? item.slot.toUpperCase() : item.rarity}
                          </span>
                          {isLocked ? (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EAE0F8] text-[#7D639B]">
                              <Lock className="h-3.5 w-3.5" />
                            </span>
                          ) : item.isPreviewing ? (
                            <span className="rounded-full bg-[#FFE6F1] px-2 py-0.5 text-[10px] font-extrabold text-[#B82D6F]">
                              Preview
                            </span>
                          ) : item.equipped ? (
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#22C55E] text-white">
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                          ) : null}
                        </div>

                        <div className="mt-2 flex h-20 w-full items-center justify-center rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF]">
                          <ItemArtwork item={item} locked={isLocked} className="h-16 w-16" />
                        </div>

                        <h2 className="mt-2 truncate w-full font-[var(--font-display)] text-sm font-extrabold text-[#231D3F]">
                          {isLocked ? '???' : item.name}
                        </h2>
                        <p className="mt-0.5 line-clamp-2 text-[11px] font-bold leading-snug text-[#6E5C89]">
                          {isLocked
                            ? item.unlockRequirementText || 'Keep exploring to unlock!'
                            : item.description}
                        </p>
                      </div>

                      <div
                        className="mt-3"
                        onClick={(e) => {
                          if (!isLocked) e.stopPropagation();
                        }}
                      >
                        {isLocked ? (
                          <div className="inline-flex min-h-[42px] w-full items-center justify-center gap-1 rounded-xl border border-[#DFCEFA] bg-[#EFE8FB] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#7D639B]">
                            <Lock className="h-3.5 w-3.5" />
                            <span>Locked</span>
                          </div>
                        ) : item.roomPlaceable || item.actionType === 'room' ? (
                          <button
                            type="button"
                            onClick={() => {
                              playSound('click');
                              navigate('/room?tab=decorate');
                            }}
                            className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#065F46] active:scale-95"
                          >
                            <Home className="h-3.5 w-3.5" />
                            <span>Place in Room</span>
                          </button>
                        ) : item.actionType === 'owned' || !item.slot ? (
                          <div className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl border border-[#E5DAFA] bg-[#FAF6FF] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#5E5278]">
                            Collected ✓
                          </div>
                        ) : item.isPreviewing ? (
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleEquipItem(item)}
                              style={{ backgroundColor: accentColor }}
                              className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center rounded-xl px-2 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-white shadow-xs active:scale-95"
                            >
                              EQUIP
                            </button>
                            <button
                              type="button"
                              onClick={() => setPreviewItemId(null)}
                              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-xl border border-[#DDD0F4] bg-[#FAF6FF] px-2.5 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#5E5278] active:scale-95"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : item.equipped ? (
                          <button
                            type="button"
                            onClick={() => handleUnequipItem(item.slot, item)}
                            className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border-2 border-[#86EFAC] bg-[#DCFCE7] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#166534] transition-colors hover:bg-[#BBF7D0] active:scale-95"
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            <span>EQUIPPED</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleEquipItem(item)}
                            className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-xl border-2 border-[#DDD0F4] bg-[#FAF6FF] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#45315D] transition-colors hover:border-[#EC4899] hover:bg-[#FFE6F1] hover:text-[#B82D6F] active:scale-95"
                          >
                            <span>EQUIP</span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>

      <PdfBottomNav />
    </div>
  );
}
