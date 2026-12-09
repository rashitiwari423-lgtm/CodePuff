import React from 'react';
import { Check, Lock, Sparkles, Star } from 'lucide-react';
import { WorldArtById } from './WorldIslandArt';

export default function WorldNode({
  world,
  isSelected,
  isLaunching = false,
  onSelect,
  onHover,
  positionClass,
  floatDelay = '0s',
}) {
  const isLocked = !world.unlocked;
  const isCompleted = world.unlocked && world.completedLevels >= world.totalLevels;
  const startId = world.startLevelId || 1;
  const endId = startId + (world.totalLevels || 5) - 1;

  return (
    <div
      className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 ${positionClass}`}
    >
      <button
        type="button"
        onClick={() => onSelect?.(world)}
        onMouseEnter={() => onHover?.(world.id)}
        onFocus={() => onHover?.(world.id)}
        aria-pressed={isSelected}
        aria-disabled={isLocked}
        aria-label={`${world.number}. ${world.name} (${startId} to ${endId}) — ${
          isCompleted
            ? 'Completed'
            : world.unlocked
              ? `Unlocked, ${world.starsEarned} of ${world.maxStars} stars`
              : `Locked, ${world.unlockRequirementText}`
        }`}
        style={{ animationDelay: floatDelay }}
        className={`animate-puff-float-slow group relative flex flex-col items-center transition-transform duration-150 focus:outline-none ${
          isLocked
            ? 'cursor-not-allowed'
            : isLaunching
              ? 'cursor-pointer scale-108'
              : isSelected
                ? 'cursor-pointer scale-[1.05] active:scale-96'
                : 'cursor-pointer hover:scale-[1.04] active:scale-96'
        }`}
      >
        {isLaunching && (
          <span
            aria-hidden="true"
            className="animate-puff-sparkle-pop pointer-events-none absolute -top-3 right-2 z-30 flex items-center gap-0.5 text-lg text-[#EC549D]"
          >
            <Sparkles className="h-5 w-5 fill-[#FFD66B] text-[#C8841B]" />
          </span>
        )}
        {/* Island Artwork */}
        <div
          className={`relative w-[184px] md:w-[210px] xl:w-[232px] ${
            isLocked ? 'opacity-88 saturate-[0.72]' : 'brightness-105'
          }`}
        >
          <WorldArtById
            worldId={world.id}
            className={`h-auto w-full transition-all duration-150 ${
              isLocked
                ? 'drop-shadow-[0_10px_14px_rgba(69,49,93,0.18)]'
                : isSelected
                  ? 'drop-shadow-[0_0_24px_rgba(255,214,107,0.85)] drop-shadow-[0_0_16px_rgba(236,84,157,0.38)]'
                  : 'drop-shadow-[0_0_16px_rgba(255,214,107,0.48)] drop-shadow-[0_12px_16px_rgba(69,49,93,0.22)]'
            }`}
          />

          {/* Central Lock Badge Overlay on Locked Worlds */}
          {isLocked && (
            <span
              aria-hidden="true"
              className="absolute top-[42%] left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FFFFFF]/92 text-[#5D4382] shadow-[0_6px_16px_rgba(69,49,93,0.28)]"
            >
              <Lock className="h-5 w-5" strokeWidth={2.5} />
            </span>
          )}

          {/* Completed Checkmark Badge */}
          {isCompleted && (
            <span
              aria-label="World completed"
              className="absolute top-[14%] right-[14%] flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#2EAE63] text-white shadow-md"
            >
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
          )}
        </div>

        {/* Clean Fantasy Nameplate Plaque */}
        <div
          className={`-mt-2.5 flex min-w-[162px] flex-col items-center rounded-2xl border-2 px-4 py-1.5 text-center shadow-[0_8px_18px_-4px_rgba(69,49,93,0.2)] transition-colors ${
            isLocked
              ? 'border-[#DFCEF7] bg-[#FAF6FF]/92'
              : isSelected
                ? 'border-[#EC549D] bg-[#FFF2F8] ring-3 ring-[#EC549D]/20'
                : 'border-[#E1CEF7] bg-[#FFFDF9]/96 group-hover:border-[#C7A6F5]'
          }`}
        >
          <span className="font-[var(--font-display)] text-sm font-bold leading-tight text-[#45315D] xl:text-[15px]">
            {world.name}
          </span>
          <span className="text-[11px] font-bold text-[#9C4879]">
            ({startId} &ndash; {endId})
          </span>

          {isLocked ? (
            <span className="mt-0.5 text-[10px] font-extrabold text-[#7A619B]">
              {world.unlockRequirementText}
            </span>
          ) : isCompleted ? (
            <div className="mt-1 flex items-center gap-1">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[0, 1, 2].map((idx) => (
                  <Star
                    key={idx}
                    className="h-3.5 w-3.5 fill-[#FFD66B] text-[#C8841B]"
                  />
                ))}
              </div>
              <span className="text-[10px] font-extrabold text-[#237443]">
                {world.starsEarned}/{world.maxStars} ✓
              </span>
            </div>
          ) : (
            <div className="mt-1 flex items-center gap-1.5">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF4D6] px-2 py-0.5 text-[10px] font-extrabold text-[#8A540E]">
                <Star className="h-3 w-3 fill-[#FFD66B] text-[#C8841B]" />
                {world.starsEarned}/{world.maxStars}
              </span>
              <span className="rounded-full bg-[#FFE3F0] px-2 py-0.5 text-[10px] font-extrabold text-[#B82D6F]">
                Lv {world.nextPlayableLevel || startId}
              </span>
            </div>
          )}
        </div>
      </button>
    </div>
  );
}
