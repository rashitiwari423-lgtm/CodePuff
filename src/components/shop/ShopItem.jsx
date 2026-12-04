import React from 'react';
import { Check } from 'lucide-react';
import GameButton from '../common/GameButton';
import { CoinIcon } from '../common/GameIcon';
import OwnedBadge from './OwnedBadge';

export default function ShopItem({ item, owned, onRequestBuy }) {
  return (
    <article
      className={`flex flex-col justify-between rounded-[1.75rem] border-2 p-4 shadow-[0_10px_24px_-8px_rgba(91,62,130,0.16)] transition-transform duration-150 hover:-translate-y-0.5 ${
        owned
          ? 'border-[#B9E8C8] bg-[#F8FFF9]'
          : 'border-[#E6D8FA] bg-[#FFFDF9]'
      }`}
    >
      <div>
        {/* Cute Item Visual Frame */}
        <div
          className={`relative flex h-24 items-center justify-center rounded-2xl border-2 ${
            owned
              ? 'border-[#C9F0D5] bg-[#EEFCF2]'
              : 'border-[#F4D5E5] bg-[#FFF2F8]'
          }`}
        >
          <span className="text-4xl select-none" aria-hidden="true">
            {item.icon}
          </span>
          {owned && (
            <div className="absolute top-2 right-2">
              <OwnedBadge />
            </div>
          )}
        </div>

        {/* Item Name & Description */}
        <h3 className="mt-3 font-[var(--font-display)] text-base font-bold text-[#45315D]">
          {item.name}
        </h3>
        <p className="mt-1 text-xs font-bold leading-relaxed text-[#7D639B]">
          {item.description}
        </p>
      </div>

      {/* Price & Buy / Owned Action */}
      <div className="mt-4 flex items-center justify-between gap-2 pt-1">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#EADCF8] bg-[#FFF9F3] px-3 py-1">
          <CoinIcon className="h-4 w-4 shrink-0" />
          <span className="font-[var(--font-display)] text-sm font-bold tabular-nums text-[#45315D]">
            {item.price}
          </span>
        </div>

        {owned ? (
          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center gap-1 rounded-full border-2 border-[#B9E8C8] bg-[#E8FAEE] px-4 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#237443]"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
            <span>Owned</span>
          </button>
        ) : (
          <GameButton
            variant="primary"
            size="sm"
            onClick={() => onRequestBuy(item)}
            className="px-5 py-1.5 text-sm"
          >
            Buy
          </GameButton>
        )}
      </div>
    </article>
  );
}
