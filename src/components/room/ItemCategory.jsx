import React from 'react';
import { Check, Lock } from 'lucide-react';
import { CoinIcon } from '../common/GameIcon';

export default function ItemCategory({
  categories,
  activeCategory,
  onSelectCategory,
  items,
  ownedItems,
  placedItems,
  onToggleItem,
}) {
  const categoryItems = items.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div className="flex flex-col gap-3">
      {/* Category Pills */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border-2 px-3 py-1 font-[var(--font-display)] text-xs font-bold transition-colors ${
                isActive
                  ? 'border-[#F4B3D1] bg-[#FFE3F0] text-[#B82D6F]'
                  : 'border-[#E6D8FA] bg-[#FFF9F3] text-[#5B3E82] hover:bg-[#F5EEFF]'
              }`}
            >
              <span aria-hidden="true">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Category Items */}
      <div className="grid max-h-[300px] grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
        {categoryItems.map((item) => {
          const isOwned = Boolean(ownedItems[item.id]);
          const isPlaced = placedItems.includes(item.id);

          return (
            <button
              key={item.id}
              type="button"
              disabled={!isOwned}
              onClick={() => isOwned && onToggleItem(item.id)}
              className={`flex items-center justify-between gap-2.5 rounded-2xl border-2 p-2.5 text-left transition-all duration-150 ${
                !isOwned
                  ? 'cursor-not-allowed border-[#E6D8FA] bg-[#F8F4FF] opacity-75'
                  : isPlaced
                    ? 'cursor-pointer border-[#EC549D] bg-[#FFEBF3] shadow-xs'
                    : 'cursor-pointer border-[#E6D8FA] bg-[#FFFDF9] hover:border-[#C7A6F5] hover:bg-[#F7F1FF]'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EADCF8] bg-[#FFF9F3] text-xl">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-[#7D639B]">
                    <CoinIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>{item.price} Coins</span>
                  </p>
                </div>
              </div>

              {isOwned ? (
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    isPlaced
                      ? 'bg-[#EC549D] text-white'
                      : 'border border-[#D8C7F5] bg-[#F3EAFF] text-[#5B3E82]'
                  }`}
                >
                  {isPlaced && <Check className="h-3 w-3" strokeWidth={3} />}
                  <span>{isPlaced ? 'Placed' : 'Owned'}</span>
                </span>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#ECE2FA] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6D4D9A]">
                  <Lock className="h-3 w-3" />
                  <span>Locked</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
