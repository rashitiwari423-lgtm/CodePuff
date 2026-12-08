import React from 'react';
import { CoinIcon, StarSparkleIcon } from '../common/GameIcon';

export default function LevelProgressBar({
  levelNumber = 1,
  totalLevels = 5,
  overallNumber = 1,
  overallTotal = 25,
  completed = false,
  rewards = { xp: 50, coins: 20, stars: 3 },
}) {
  const progressPercent = completed
    ? Math.round((levelNumber / totalLevels) * 100)
    : Math.round(((levelNumber - 0.5) / totalLevels) * 100);

  return (
    <footer className="border-t-2 border-[#E3D3FA] bg-[#F5EDFF]/95 px-4 py-2.5 lg:px-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
        {/* Left: Level 1 / 5 (World) + Overall X / 25 + 3 Stars */}
        <div className="flex items-center gap-3">
          <span className="font-[var(--font-display)] text-sm font-bold text-[#45315D]">
            Level {levelNumber} / {totalLevels}{' '}
            <span className="text-xs font-semibold text-[#7D639B]">
              ({overallNumber}/{overallTotal})
            </span>
          </span>

          <div
            className="flex items-center gap-1"
            aria-label={completed ? '3 of 3 stars earned' : '0 of 3 stars earned'}
          >
            {[0, 1, 2].map((idx) => (
              <StarSparkleIcon
                key={idx}
                className={`h-5 w-5 transition-transform duration-300 ${
                  completed ? 'scale-110' : 'opacity-75'
                }`}
                fill={completed ? '#FFD66B' : '#EFE6FC'}
                stroke={completed ? '#B9781D' : '#B59EDB'}
              />
            ))}
          </div>
        </div>

        {/* Center: Progress Bar */}
        <div className="order-3 w-full sm:order-2 sm:max-w-xs sm:flex-1 md:max-w-md">
          <div
            className="h-3 w-full overflow-hidden rounded-full border-2 border-[#DFCEFA] bg-[#FFF9F3]"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="World level progress"
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: 'var(--theme-primary)',
              }}
            />
          </div>
        </div>

        {/* Right: Reward Preview */}
        <div className="order-2 flex items-center gap-2 sm:order-3">
          <span className="hidden text-xs font-extrabold text-[#7D639B] md:inline">
            Reward:
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#B8DEF9] bg-[#DFF2FF] px-2.5 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#36629B]">
            +{rewards.xp} XP
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#EADCF8] bg-[#FFF9F3] px-2.5 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#8C581A]">
            <CoinIcon className="h-4 w-4" />+{rewards.coins} Coins
          </span>
        </div>
      </div>
    </footer>
  );
}
