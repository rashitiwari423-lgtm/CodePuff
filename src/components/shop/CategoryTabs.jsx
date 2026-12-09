import React from 'react';

export default function CategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
  ownershipFilter,
  onSelectOwnershipFilter,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {/* Category Tabs (horizontally scrollable on mobile) */}
      <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold transition-all duration-150 sm:min-h-[38px] sm:text-sm ${
                isActive
                  ? 'border-[#F4B3D1] bg-[#FFE3F0] text-[#B82D6F] shadow-xs'
                  : 'border-[#E6D8FA] bg-[#FFFDF9] text-[#5B3E82] hover:bg-[#F5EEFF]'
              }`}
            >
              <span aria-hidden="true">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* All Items / Owned Items Filter */}
      <div className="inline-flex items-center gap-1 rounded-full border-2 border-[#E6D8FA] bg-[#FFFDF9] p-1 shadow-xs">
        <button
          type="button"
          onClick={() => onSelectOwnershipFilter('all')}
          className={`min-h-[38px] cursor-pointer rounded-full px-3 py-1 font-[var(--font-display)] text-xs font-bold transition-colors ${
            ownershipFilter === 'all'
              ? 'bg-[#EC549D] text-white'
              : 'text-[#5B3E82] hover:bg-[#F5EEFF]'
          }`}
        >
          All Items
        </button>

        <button
          type="button"
          onClick={() => onSelectOwnershipFilter('owned')}
          className={`min-h-[38px] cursor-pointer rounded-full px-3 py-1 font-[var(--font-display)] text-xs font-bold transition-colors ${
            ownershipFilter === 'owned'
              ? 'bg-[#EC549D] text-white'
              : 'text-[#5B3E82] hover:bg-[#F5EEFF]'
          }`}
        >
          Owned Items
        </button>
      </div>
    </div>
  );
}
