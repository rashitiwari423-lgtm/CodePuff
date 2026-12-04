import React from 'react';
import { CoinIcon, StarSparkleIcon } from '../common/GameIcon';

export default function BossReward({
  xp = 100,
  coins = 50,
  stars = 3,
  alreadyClaimed = false,
}) {
  const starDisplay = '⭐ '.repeat(Math.max(1, Math.min(3, stars))).trim();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <span className="inline-flex items-center gap-1 rounded-full border border-[#F4C2DA] bg-[#FFEBF4] px-3.5 py-1.5 font-[var(--font-display)] text-sm font-bold text-[#B82D6F]">
        <StarSparkleIcon className="h-4 w-4" />
        <span>{starDisplay}</span>
      </span>

      {!alreadyClaimed ? (
        <>
          <span className="rounded-full border border-[#B8DEF9] bg-[#DFF2FF] px-3.5 py-1.5 font-[var(--font-display)] text-sm font-bold text-[#274B7A]">
            +{xp} XP
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D58C] bg-[#FFF7D6] px-3.5 py-1.5 font-[var(--font-display)] text-sm font-bold text-[#8C581A]">
            <CoinIcon className="h-4 w-4" />
            <span>+{coins} Coins</span>
          </span>
        </>
      ) : (
        <span className="rounded-full border border-[#DFCEFA] bg-[#F5EEFF] px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82]">
          Rewards already claimed ✓
        </span>
      )}
    </div>
  );
}
