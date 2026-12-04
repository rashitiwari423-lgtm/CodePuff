import React, { useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, ShoppingBag, X } from 'lucide-react';
import { ROOM_CATEGORIES } from '../../data/roomItemsData';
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
    (item) => item.category === activeCategory
  );

  const previewCount =
    (previewState.items?.length || 0) +
    (previewState.wallpaper ? 1 : 0) +
    (previewState.windowId ? 1 : 0);

  return (
    <section
      aria-label="Room customization and shop"
      className="rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/95 p-4 shadow-[0_14px_34px_-10px_rgba(78,56,118,0.18)] backdrop-blur-md"
    >
      {/* Top Row: 7 Category Tabs + Preview Summary / Close */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Room customization categories"
          className="flex flex-1 items-center gap-1.5 overflow-x-auto pb-1"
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
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-[var(--font-display)] text-xs font-semibold transition-all duration-150 ${
                  isActive
                    ? 'border-[#E7B5D4] bg-[#F8EBF6] text-[#9A235C] shadow-xs'
                    : 'border-[#E5DAFA] bg-white/85 text-[#5B3E82] hover:bg-[#FAF5FF]'
                }`}
              >
                <span aria-hidden="true">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close customization drawer"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5DAFA] bg-[#FAF6FF] text-[#6E5693] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Live Preview Banner when unowned items are being tried in the room */}
      {previewCount > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#F2C6DC] bg-[#FFF5FA] px-3.5 py-2 text-xs font-bold text-[#9A235C]">
          <span>
            👀 Previewing {previewCount} item{previewCount > 1 ? 's' : ''} in your room — no coins spent yet!
          </span>
          <button
            type="button"
            onClick={onClearPreviews}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E7B5D4] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#9A235C] hover:bg-[#FFEBF4]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Clear Previews</span>
          </button>
        </div>
      )}

      {/* Item Cards Shelf */}
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {categoryItems.map((item) => {
          const isOwned = Boolean(ownedItems[item.id]);

          const isEquipped =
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
            (isEquipped || isPreviewing) &&
            item.kind !== 'wallpaper' &&
            item.kind !== 'window' &&
            item.kind !== 'rug';
          const currentSlot = itemPositions[item.id] || item.defaultSlot || 'center';

          return (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-3 transition-all duration-150 ${
                isPreviewing
                  ? 'border-[#EC549D] bg-[#FFF6FA] shadow-[0_6px_18px_-6px_rgba(236,84,157,0.28)]'
                  : isEquipped
                    ? 'border-[#A6DFB8] bg-[#F6FFF8]'
                    : 'border-[#E6DAFA] bg-white/92 hover:border-[#D0BCEF]'
              }`}
            >
              <div>
                {/* Large Item Preview Tile */}
                <div className="relative flex h-16 items-center justify-center rounded-xl border border-[#EDE2FB] bg-[#FAF6FF]">
                  <span className="text-3xl select-none" aria-hidden="true">
                    {item.icon}
                  </span>

                  {isEquipped && (
                    <span className="absolute top-1.5 right-1.5 rounded-full bg-[#237443] px-2 py-0.5 text-[9px] font-extrabold text-white">
                      ✓ Equipped
                    </span>
                  )}
                  {!isEquipped && isOwned && (
                    <span className="absolute top-1.5 right-1.5 rounded-full border border-[#B9E8C8] bg-[#EFFDF3] px-2 py-0.5 text-[9px] font-extrabold text-[#237443]">
                      ✓ Owned
                    </span>
                  )}
                  {isPreviewing && (
                    <span className="absolute top-1.5 right-1.5 rounded-full bg-[#EC549D] px-2 py-0.5 text-[9px] font-extrabold text-white">
                      👀 Preview
                    </span>
                  )}
                </div>

                <h3 className="mt-2 truncate font-[var(--font-display)] text-xs font-bold text-[#45315D] sm:text-sm">
                  {item.name}
                </h3>

                {/* Price or Owned Status */}
                <div className="mt-0.5 flex items-center gap-1 text-[11px] font-bold">
                  {isOwned ? (
                    <span className="text-[#237443]">✓ Owned</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#8E5912]">
                      <CoinIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.price}</span>
                    </span>
                  )}
                </div>

                {/* Simple Left | Center | Right position presets when active */}
                {isPlaceableActive && (
                  <div className="mt-2 flex items-center gap-1" aria-label={`Position for ${item.name}`}>
                    {POSITION_SLOTS.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => onSetItemSlot(item.id, slot.id)}
                        className={`flex-1 cursor-pointer rounded-lg border py-0.5 text-[10px] font-bold transition-colors ${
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

              {/* Action Buttons */}
              <div className="mt-2.5 flex flex-col gap-1.5">
                {isOwned ? (
                  <button
                    type="button"
                    onClick={() => onToggleEquip(item)}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-xl border px-2.5 py-1.5 font-[var(--font-display)] text-xs font-semibold transition-colors ${
                      isEquipped
                        ? item.kind === 'wallpaper' || item.kind === 'window'
                          ? 'border-[#A6DFB8] bg-[#EFFDF3] text-[#237443]'
                          : 'border-[#E6D8FA] bg-[#FAF6FF] text-[#5B3E82] hover:bg-[#FFEBF3] hover:text-[#B82D6F]'
                        : 'border-[#D4BEF5] bg-[#F5EEFF] text-[#45315D] hover:bg-[#EAE0FC]'
                    }`}
                  >
                    {isEquipped ? (
                      item.kind === 'wallpaper' || item.kind === 'window' ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Equipped</span>
                        </>
                      ) : (
                        <span>Remove</span>
                      )
                    ) : (
                      <span>Equip</span>
                    )}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onTogglePreview(item)}
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-xl border px-2.5 py-1.5 font-[var(--font-display)] text-xs font-semibold transition-colors ${
                        isPreviewing
                          ? 'border-[#F2B8D4] bg-[#FFF0F7] text-[#9A235C]'
                          : 'border-[#DDD0F4] bg-[#FAF6FF] text-[#5B3E82] hover:bg-[#F1E8FF]'
                      }`}
                    >
                      {isPreviewing ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Hide Preview</span>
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
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-2.5 py-1.5 font-[var(--font-display)] text-xs font-semibold text-white shadow-xs transition-all hover:from-[#F46AAE] hover:to-[#DE4B92] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                      <CoinIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{isBuying ? 'Buying...' : 'Buy & Keep'}</span>
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
