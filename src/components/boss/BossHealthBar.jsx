import React from 'react';
import { HeartIcon, TinyBunnyIcon } from '../common/GameIcon';

/**
 * Reusable HP card used for both Pip and NullBug in the Boss Arena.
 */
export default function BossHealthBar({
  variant = 'boss', // 'player' | 'boss'
  name = 'NullBug',
  bossName,
  currentHp,
  hp,
  maxHp = 5,
}) {
  const displayName = bossName || name;
  const safeMax = Math.max(1, maxHp);
  const rawHp = hp ?? currentHp ?? safeMax;
  const clamped = Math.max(0, Math.min(safeMax, rawHp));
  const percent = Math.round((clamped / safeMax) * 100);
  const isPlayer = variant === 'player';

  return (
    <div
      className={`flex items-center gap-2.5 rounded-2xl border-2 bg-[#FFFDF9]/95 px-3 py-2 shadow-sm ${
        isPlayer ? 'border-[#CFEFD9]' : 'border-[#F2CBE0]'
      }`}
      aria-label={`${displayName} HP ${clamped} of ${safeMax}`}
    >
      {/* Left Avatar Badge */}
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
          isPlayer
            ? 'border-[#E2D4F8] bg-[#FAF6FF]'
            : 'border-[#DFCEFA] bg-[#F3E8FF]'
        }`}
      >
        {isPlayer ? (
          <TinyBunnyIcon className="h-6 w-6" />
        ) : (
          <span className="text-lg" aria-hidden="true">
            👾
          </span>
        )}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
          <span className="truncate font-[var(--font-display)] text-[#45315D]">
            {displayName}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 tabular-nums text-[#B82D6F]">
            <HeartIcon className="h-3.5 w-3.5" />
            <span>
              {clamped}/{safeMax}
            </span>
          </span>
        </div>

        <div
          className={`mt-1 h-2.5 w-full overflow-hidden rounded-full border ${
            isPlayer
              ? 'border-[#C7E9D2] bg-[#EFFCF3]'
              : 'border-[#F2CBE0] bg-[#FFF0F7]'
          }`}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ease-out ${
              isPlayer
                ? 'bg-gradient-to-r from-[#57C785] to-[#7AE29E]'
                : 'bg-gradient-to-r from-[#F472B6] to-[#A855F7]'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
