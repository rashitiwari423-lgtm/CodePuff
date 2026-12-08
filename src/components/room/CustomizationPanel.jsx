import React, { useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, ShoppingBag, Sparkles, X } from 'lucide-react';
import { ROOM_CATEGORIES } from '../../data/roomItemsData';
import { renderItemArtwork } from './RoomItem';
import { CoinIcon } from '../common/GameIcon';

const POSITION_SLOTS = [
  { id: 'left', label: 'Left' },
  { id: 'center', label: 'Center' },
  { id: 'right', label: 'Right' },
];

export default function CustomizationPanel({
  isOpen,
  onClose,
  itemsCatalog,
  ownedItems,
  placedItems,
  activeWallpaper,
  activeWindow,
  previewState,
  itemPositions,
  purchasingItemId,
  onToggleEquip,
  onTogglePreview,
  onBuyAndKeep,
  onSetItemSlot,
  onClearPreviews,
}) {
  const [activeCategory, setActiveCategory] = useState(ROOM_CATEGORIES[0].id);

  if (!isOpen) return null;

  const categoryItems = itemsCatalog.filter(
    (item) => item.roomTab === activeCategory
  );

  const previewCount =
    (previewState.items?.length || 0) +
    (previewState.wallpaper ? 1 : 0) +
    (previewState.windowId ? 1 : 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customize Pip's Room"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#332248]/35 p-3 backdrop-blur-xs sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[2rem] border-2 border-[#DFD1F5] bg-[#FFFDF9] p-4 shadow-[0_22px_50px_-12px_rgba(69,49,93,0.35)] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#F4C2DA] bg-[#FFF3F9] text-xl">
              <Sparkles className="h-5 w-5 text-[#D9438B]" />
            </span>
            <div>
              <h2 className="font-[var(--font-display)] text-lg font-bold text-[#45315D] sm:text-xl">
                Customize Pip&apos;s Room ✨
              </h2>
              <p className="text-xs font-semibold text-[#725B96]">
                Place decorations, pick wall colors, or unlock new cozy items!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close customize modal"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5DAFA] bg-[#FAF6FF] text-[#6E5693] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Room customization categories"
          className="mt-4 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {ROOM_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-[var(--font-display)] text-xs font-semibold transition-all duration-150 sm:text-sm ${
                  isActive
                    ? 'border-[#E7B5D4] bg-[#F8EBF6] text-[#9A235C] shadow-xs'
                    : 'border-[#E5DAFA] bg-white text-[#5B3E82] hover:bg-[#FAF5FF]'
                }`}
              >
                <span aria-hidden="true">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Preview Banner when unowned items are being tried */}
        {previewCount > 0 && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#F2C6DC] bg-[#FFF5FA] px-3.5 py-2 text-xs font-bold text-[#9A235C]">
            <span>
              👀 Previewing {previewCount} item{previewCount > 1 ? 's' : ''} in Pip&apos;s room — no coins spent yet!
            </span>
            <button
              type="button"
              onClick={onClearPreviews}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-[#E7B5D4] bg-white px-3 py-1 text-[11px] font-bold text-[#9A235C] hover:bg-[#FFEBF4]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Clear Previews</span>
            </button>
          </div>
        )}

        {/* Scrollable Modal Item Cards */}
        <div className="mt-4 grid grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
          {categoryItems.map((item) => {
            const isOwned = Boolean(ownedItems[item.id]);
            const isPlaced =
              item.kind === 'wallpaper'
                ? activeWallpaper === item.id
                : item.kind === 'window'
                  ? activeWindow === item.id
                  : placedItems.includes(item.id);
            const isPreviewing =
              !isOwned &&
              (item.kind === 'wallpaper'
                ? previewState.wallpaper === item.id
                : item.kind === 'window'
                  ? previewState.windowId === item.id
                  : previewState.items.includes(item.id));
            const isBuying = purchasingItemId === item.id;
            const isPlaceableActive =
              (isPlaced || isPreviewing) &&
              item.kind !== 'wallpaper' &&
              item.kind !== 'window' &&
              item.kind !== 'rug' &&
              item.id !== 'window-curtain';
            const currentSlot = itemPositions[item.id] || item.defaultSlot || 'center';

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border-2 p-3 transition-all duration-150 ${
                  isPreviewing
                    ? 'border-[#EC549D] bg-[#FFF6FA] shadow-[0_6px_18px_-6px_rgba(236,84,157,0.28)]'
                    : isPlaced
                      ? 'border-[#A6DFB8] bg-[#F6FFF8]'
                      : 'border-[#E6DAFA] bg-white hover:border-[#D0BCEF]'
                }`}
              >
                <div>
                  <div className="relative flex h-18 items-center justify-center rounded-xl border border-[#EDE2FB] bg-[#FAF6FF]">
                    {item.kind === 'wallpaper' ? (
                      <div
                        className="flex h-11 w-16 items-center justify-center rounded-lg border border-[#D8C5F3] text-xl"
                        style={{ backgroundColor: item.wallColor }}
                      >
                        {item.icon}
                      </div>
                    ) : item.kind === 'window' ? (
                      <div
                        className="flex h-11 w-14 items-center justify-center rounded-t-full rounded-b-lg border-2 text-lg"
                        style={{
                          backgroundColor: item.skyBg,
                          borderColor: item.frameBorder,
                        }}
                      >
                        {item.icon}
                      </div>
                    ) : (
                      renderItemArtwork(item, { compact: true, lampLit: true })
                    )}
                  </div>

                  <h3 className="mt-2 truncate font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] font-semibold text-[#725B96]">
                    {item.description}
                  </p>

                  {isPlaceableActive && (
                    <div
                      className="mt-2 flex items-center gap-1"
                      aria-label={`Position for ${item.name}`}
                    >
                      {POSITION_SLOTS.map((slot) => (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => onSetItemSlot(item.id, slot.id)}
                          className={`flex-1 cursor-pointer rounded-lg border py-1 text-[10px] font-bold transition-colors ${
                            currentSlot === slot.id
                              ? 'border-[#CBB2F3] bg-[#EFE4FF] text-[#45315D]'
                              : 'border-[#EDE2FB] bg-[#FAF7FF] text-[#8A73A8] hover:bg-[#F1E8FF]'
                          }`}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-3 flex flex-col gap-1.5">
                  {isOwned ? (
                    <button
                      type="button"
                      onClick={() => onToggleEquip(item)}
                      className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border px-3 py-2 font-[var(--font-display)] text-xs font-bold transition-colors ${
                        isPlaced
                          ? 'border-[#A6DFB8] bg-[#EFFDF3] text-[#237443] hover:bg-[#E0F9E8]'
                          : 'border-[#D4BEF5] bg-[#F5EEFF] text-[#45315D] hover:bg-[#EAE0FC]'
                      }`}
                    >
                      {isPlaced ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          <span>Placed</span>
                        </>
                      ) : (
                        <span>Place</span>
                      )}
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => onTogglePreview(item)}
                        className={`inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border px-2.5 py-1.5 font-[var(--font-display)] text-xs font-semibold transition-colors ${
                          isPreviewing
                            ? 'border-[#F2B8D4] bg-[#FFF0F7] text-[#9A235C]'
                            : 'border-[#DDD0F4] bg-[#FAF6FF] text-[#5B3E82] hover:bg-[#F1E8FF]'
                        }`}
                      >
                        {isPreviewing ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hide</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Preview</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={isBuying}
                        onClick={() => onBuyAndKeep(item)}
                        className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-2.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-white shadow-xs transition-all hover:from-[#F46AAE] hover:to-[#DE4B92] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                        <CoinIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>{isBuying ? 'Buying...' : `Buy ${item.price}`}</span>
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
