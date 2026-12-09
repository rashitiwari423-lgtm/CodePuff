import React from 'react';
import { Check, Eye, Home, Sparkles, Star } from 'lucide-react';
import ItemArtwork from '../customization/ItemArtwork';

/**
 * Collectible Shop card displaying illustration, category, price in stars,
 * ownership/equipped state, and safe one-tap Buy / Try-on actions.
 */
export default function ShopItem({
  item,
  owned,
  equipped,
  isPreviewing,
  isBuying,
  accentColor = '#EC4899',
  onBuy,
  onTryOn,
  onEquipOwned,
  onGoToRoom,
}) {
  const isRoom = Boolean(item.roomPlaceable);

  return (
    <article
      className={`flex flex-col justify-between rounded-[1.65rem] border-2 p-3.5 text-center shadow-[0_10px_24px_-10px_rgba(30,27,75,0.14)] transition-all duration-150 hover:-translate-y-0.5 ${
        equipped
          ? 'border-[#4ADE80] bg-[#F4FFF7]'
          : owned
            ? 'border-[#B9E8C8] bg-[#FAFFFB]'
            : isPreviewing
              ? 'border-[#EC4899] bg-white ring-3 ring-[#FCE7F3]'
              : 'border-[#E6D8FA] bg-white'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-1">
          <span className="rounded-full bg-[#F5EEFF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#6D4D9A]">
            {item.rarity || item.category}
          </span>

          {equipped ? (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-extrabold text-[#166534]">
              <Check className="h-3 w-3" strokeWidth={3} />
              EQUIPPED
            </span>
          ) : owned ? (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E8FAEE] px-2 py-0.5 text-[10px] font-extrabold text-[#237443]">
              <Check className="h-3 w-3" strokeWidth={3} />
              OWNED
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onTryOn?.(item)}
              aria-label={`Try on ${item.name}`}
              className={`inline-flex cursor-pointer items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-extrabold transition-colors ${
                isPreviewing
                  ? 'bg-[#EC4899] text-white'
                  : 'bg-[#F8F3FF] text-[#6E5693] hover:bg-[#FCE7F3] hover:text-[#B82D6F]'
              }`}
            >
              <Eye className="h-3 w-3" />
              {item.slot ? 'Try' : 'View'}
            </button>
          )}
        </div>

        {/* Item Illustration */}
        <button
          type="button"
          onClick={() => onTryOn?.(item)}
          className={`mt-2 flex h-22 w-full cursor-pointer items-center justify-center rounded-2xl border-2 transition-transform active:scale-95 ${
            equipped || owned
              ? 'border-[#C9F0D5] bg-[#EEFCF2]'
              : 'border-[#F4D5E5] bg-[#FFF5FA]'
          }`}
        >
          <ItemArtwork item={item} className="h-16 w-16" />
        </button>

        {/* Name + Short Subtitle */}
        <h3 className="mt-2.5 truncate font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] sm:text-base">
          {item.name}
        </h3>
        <p className="mt-0.5 line-clamp-2 text-[11px] font-bold leading-snug text-[#6E5C89]">
          {item.description}
        </p>
      </div>

      {/* Price & Buy / Owned Action */}
      <div className="mt-3 flex flex-col gap-2">
        <div className="inline-flex items-center justify-center gap-1 rounded-full bg-[#FFFBEB] px-3 py-1">
          <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
          <span className="font-[var(--font-display)] text-sm font-extrabold tabular-nums text-[#231D3F]">
            {item.price}
          </span>
        </div>

        {equipped ? (
          <div className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border-2 border-[#86EFAC] bg-[#DCFCE7] px-3 py-2 font-[var(--font-display)] text-xs font-extrabold text-[#166534]">
            <Check className="h-4 w-4" strokeWidth={3} />
            <span>EQUIPPED</span>
          </div>
        ) : owned ? (
          isRoom ? (
            <button
              type="button"
              onClick={() => onGoToRoom?.(item)}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border-2 border-[#A7F3D0] bg-[#ECFDF5] px-3 py-2 font-[var(--font-display)] text-xs font-extrabold text-[#065F46] transition-transform active:scale-95"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Place in Room</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onEquipOwned?.(item)}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border-2 border-[#C4B5FD] bg-[#F5F3FF] px-3 py-2 font-[var(--font-display)] text-xs font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EDE9FE] active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>EQUIP</span>
            </button>
          )
        ) : (
          <button
            type="button"
            disabled={isBuying}
            onClick={() => onBuy?.(item)}
            data-testid={`shop-buy-${item.id}`}
            style={{ backgroundColor: accentColor }}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-white shadow-[0_6px_14px_-4px_rgba(236,72,153,0.45)] transition-transform hover:brightness-105 active:scale-95 disabled:opacity-60"
          >
            {isBuying ? 'BUYING...' : 'BUY'}
          </button>
        )}
      </div>
    </article>
  );
}
