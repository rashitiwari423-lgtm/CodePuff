import React, { useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { ROOM_SHELF_TABS } from '../../data/roomItemsData';
import { renderItemArtwork } from './RoomItem';
import { CoinIcon } from '../common/GameIcon';

export default function RoomDecorationShelf({
  itemsCatalog,
  ownedItems,
  placedItems,
  activeWallpaper,
  activeWindow,
  purchasingItemId,
  onToggleEquip,
  onBuyAndKeep,
  onSelectCategorySound,
}) {
  const [activeTab, setActiveTab] = useState('all');
  const scrollRef = useRef(null);

  const visibleItems = useMemo(() => {
    if (activeTab === 'all') return itemsCatalog;
    return itemsCatalog.filter((item) => item.roomTab === activeTab);
  }, [itemsCatalog, activeTab]);

  const scrollShelf = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-label="Room decorations shelf"
      className="flex min-w-0 flex-col gap-3 rounded-[2rem] border border-[#DFD1F5] bg-[#FFFDF9]/92 p-4 shadow-[0_12px_28px_-10px_rgba(78,56,118,0.14)]"
    >
      {/* Decoration Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Room decoration categories"
        className="flex items-center gap-2 overflow-x-auto pb-1"
      >
        {ROOM_SHELF_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => {
                onSelectCategorySound?.();
                setActiveTab(tab.id);
              }}
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-[var(--font-display)] text-sm font-semibold transition-all duration-150 ${
                isActive
                  ? 'border-[#E7B5D4] bg-[#F8EBF6] text-[#9A235C] shadow-[0_4px_14px_-4px_rgba(217,67,139,0.2)]'
                  : 'border-[#E5DAFA] bg-[#FFFDF9] text-[#5B3E82] hover:bg-[#FAF5FF]'
              }`}
            >
              <span aria-hidden="true">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Horizontal Scrollable Item Cards Row */}
      <div className="relative flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={() => scrollShelf(-1)}
          aria-label="Scroll decorations left"
          className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E2D4F8] bg-[#FAF6FF] text-[#6E5693] shadow-2xs transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F] md:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex min-w-0 flex-1 items-stretch gap-3 overflow-x-auto scroll-smooth py-1"
        >
          {visibleItems.map((item) => {
            const isOwned = Boolean(ownedItems[item.id]);
            const isPlaced =
              item.kind === 'wallpaper'
                ? activeWallpaper === item.id
                : item.kind === 'window'
                  ? activeWindow === item.id
                  : placedItems.includes(item.id);
            const isBuying = purchasingItemId === item.id;

            return (
              <article
                key={item.id}
                className={`flex w-[156px] shrink-0 flex-col justify-between rounded-[1.5rem] border-2 p-3 text-center transition-all duration-150 hover:-translate-y-0.5 sm:w-[168px] ${
                  isPlaced
                    ? 'border-[#E9C8E4] bg-[#FFFDF9] shadow-[0_10px_22px_-10px_rgba(217,67,139,0.22)]'
                    : 'border-[#E5DAFA] bg-[#FFFDF9]/95 shadow-[0_8px_18px_-10px_rgba(78,56,118,0.14)]'
                }`}
              >
                <div className="flex flex-col items-center">
                  <div className="flex h-16 w-full items-center justify-center rounded-xl border border-[#EFE3FA] bg-[#FAF6FF] px-2">
                    {item.kind === 'wallpaper' ? (
                      <div
                        className="flex h-11 w-16 items-center justify-center rounded-lg border border-[#D8C5F3] text-xl shadow-inner"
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

                  <h3 className="mt-2 truncate w-full font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] font-semibold leading-snug text-[#725B96]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-2.5">
                  {isOwned ? (
                    <button
                      type="button"
                      onClick={() => onToggleEquip(item)}
                      className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border px-3 py-2 font-[var(--font-display)] text-xs font-bold transition-all active:scale-95 ${
                        isPlaced
                          ? 'border-[#A6DFB8] bg-[#EFFDF3] text-[#237443] hover:bg-[#E0F9E8]'
                          : 'border-[#DDD0F4] bg-[#F5EEFF] text-[#45315D] hover:border-[#EC549D] hover:bg-[#FFE6F1] hover:text-[#B82D6F]'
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
                    <button
                      type="button"
                      disabled={isBuying}
                      onClick={() => onBuyAndKeep(item)}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-2.5 py-2 font-[var(--font-display)] text-xs font-bold text-white shadow-xs transition-all hover:from-[#F46AAE] hover:to-[#DE4B92] active:scale-95 disabled:opacity-60"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                      <CoinIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{isBuying ? '...' : item.price}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollShelf(1)}
          aria-label="Scroll decorations right"
          className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E2D4F8] bg-[#FAF6FF] text-[#6E5693] shadow-2xs transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F] md:inline-flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
