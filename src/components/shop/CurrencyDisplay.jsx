import React from 'react';
import { CoinIcon, GemIcon } from '../common/GameIcon';

export default function CurrencyDisplay({ coins = 0, gems = 12 }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex items-center gap-2 rounded-full border-2 border-[#EADCF8] bg-[#FFFDF9] px-4 py-1.5 shadow-xs">
        <CoinIcon className="h-5 w-5 shrink-0" />
        <span className="text-xs font-extrabold text-[#7D639B]">Coins:</span>
        <span className="font-[var(--font-display)] text-base font-bold tabular-nums text-[#45315D]">
          {coins}
        </span>
      </div>

      <div className="flex items-center gap-2 rounded-full border-2 border-[#D7ECFC] bg-[#FFFDF9] px-4 py-1.5 shadow-xs">
        <GemIcon className="h-5 w-5 shrink-0" />
        <span className="text-xs font-extrabold text-[#36629B]">Gems:</span>
        <span className="font-[var(--font-display)] text-base font-bold tabular-nums text-[#36629B]">
          {gems}
        </span>
      </div>
    </div>
  );
}
