import React from 'react';
import { Check, Lock, Sparkles, Star } from 'lucide-react';
import { WorldArtById } from './WorldIslandArt';
import PipExplorer from './PipExplorer';
import {
  BlossomFlowerIcon,
  CrystalIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';

/**
 * Vertical game-map adventure journey shown ONLY on mobile (< 768px).
 * Preserves floating islands, glowing winding trail, scenery, flags, and Pip
 * while keeping desktop WorldNode / MapPathLayer completely untouched.
 */
export default function MobileAdventureMap({
  worlds,
  selectedWorld,
  launchingWorldId = null,
  onTapWorld,
}) {
  return (
    <div className="relative mx-auto flex w-full max-w-[440px] flex-col items-center pt-2 pb-6 md:hidden">
      {/* Decorative Ambient Clouds, Flowers & Crystals along the Vertical Journey */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <TinyCloudIcon className="animate-puff-cloud absolute top-8 left-1 w-16 opacity-75" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-64 right-1 w-16 opacity-70" />
        <TinyCloudIcon className="animate-puff-cloud absolute bottom-64 left-2 w-14 opacity-70" />
        <StarSparkleIcon className="animate-puff-twinkle absolute top-28 right-6 h-4 w-4 opacity-80" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-[46%] left-5 h-4 w-4 opacity-75"
          fill="#CFEFFF"
          stroke="#36629B"
        />
        <CrystalIcon className="absolute top-[30%] left-2 h-6 w-6 opacity-80" />
        <CrystalIcon className="absolute right-3 bottom-[28%] h-6 w-6 opacity-80" />
        <BlossomFlowerIcon className="absolute top-[56%] right-4 h-6 w-6 opacity-80" />
        <BlossomFlowerIcon className="absolute bottom-24 left-4 h-6 w-6 opacity-80" />
      </div>

      {/* Vertical Winding Glowing Adventure Trail SVG behind the Islands */}
      <svg
        viewBox="0 0 360 1200"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-x-0 top-10 h-[calc(100%-90px)] w-full"
        aria-hidden="true"
      >
        <path
          d="M150 60 C 260 160, 260 220, 210 290 C 120 390, 90 450, 150 530 C 260 630, 260 700, 210 780 C 120 870, 95 940, 165 1030 C 210 1090, 190 1130, 180 1170"
          stroke="#FFE89E"
          strokeWidth="22"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M150 60 C 260 160, 260 220, 210 290 C 120 390, 90 450, 150 530 C 260 630, 260 700, 210 780 C 120 870, 95 940, 165 1030 C 210 1090, 190 1130, 180 1170"
          stroke="#FFF8E2"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M150 60 C 260 160, 260 220, 210 290 C 120 390, 90 450, 150 530 C 260 630, 260 700, 210 780 C 120 870, 95 940, 165 1030 C 210 1090, 190 1130, 180 1170"
          stroke="#E9B8F5"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="10 12"
        />
        {[
          { x: 222, y: 180 },
          { x: 140, y: 405 },
          { x: 222, y: 650 },
          { x: 140, y: 900 },
          { x: 185, y: 1095 },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="13" fill="#FFE89E" opacity="0.55" />
            <circle
              cx={pt.x}
              cy={pt.y}
              r="6.5"
              fill="#FFFDF5"
              stroke="#EC9AC0"
              strokeWidth="2.5"
            />
          </g>
        ))}
      </svg>

      {/* Winding Vertical Islands Stack */}
      <div className="relative z-20 flex w-full flex-col gap-5 px-2">
        {worlds.map((world, idx) => {
          const isLocked = !world.unlocked;
          const isCompleted =
            world.unlocked && !world.isOptional && world.completedLevels >= world.totalLevels;
          const isSelected = world.id === selectedWorld?.id;
          const isLaunching = world.id === launchingWorldId;
          const startId = world.startLevelId || 1;
          const endId = startId + (world.totalLevels || 5) - 1;

          // Gentle S-curve zigzag alignment across portrait screens without horizontal overflow
          const alignClass =
            idx === worlds.length - 1
              ? 'self-center'
              : idx % 2 === 0
                ? 'self-start pl-1 min-[390px]:pl-3'
                : 'self-end pr-1 min-[390px]:pr-3';

          return (
            <div key={world.id} className={`flex flex-col items-center ${alignClass}`}>
              <button
                type="button"
                onClick={() => onTapWorld(world)}
                aria-disabled={isLocked}
                aria-label={`${world.number}. ${world.name}`}
                style={{ animationDelay: `${idx * 0.35}s` }}
                className={`animate-puff-float-slow group relative flex min-h-[44px] flex-col items-center transition-transform duration-150 focus:outline-none active:scale-96 ${
                  isLocked
                    ? 'cursor-not-allowed opacity-85'
                    : isLaunching
                      ? 'cursor-pointer scale-108'
                      : 'cursor-pointer'
                }`}
              >
                {isLaunching && (
                  <span
                    aria-hidden="true"
                    className="animate-puff-sparkle-pop pointer-events-none absolute -top-2 right-2 z-30"
                  >
                    <Sparkles className="h-5 w-5 fill-[#FFD66B] text-[#C8841B]" />
                  </span>
                )}
                {/* Floating World Island Artwork */}
                <div className="relative w-[172px] min-[390px]:w-[188px]">
                  <WorldArtById
                    worldId={world.id}
                    className={`h-auto w-full transition-all duration-150 ${
                      isSelected
                        ? 'drop-shadow-[0_0_20px_rgba(255,214,107,0.85)] drop-shadow-[0_0_12px_rgba(236,84,157,0.4)]'
                        : 'drop-shadow-[0_0_14px_rgba(255,214,107,0.45)] drop-shadow-[0_10px_14px_rgba(69,49,93,0.2)]'
                    }`}
                  />

                  {isLocked && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[42%] left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-white/92 text-[#5D4382] shadow-md"
                    >
                      <Lock className="h-5 w-5" />
                    </span>
                  )}

                  {isCompleted && (
                    <span
                      aria-label="World completed"
                      className="absolute top-[14%] right-[14%] flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#2EAE63] text-white shadow-md"
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                  )}
                </div>

                {/* Fantasy Nameplate Plaque */}
                <div
                  className={`-mt-2 flex min-w-[168px] flex-col items-center rounded-2xl border-2 px-4 py-1.5 text-center shadow-[0_8px_18px_-4px_rgba(69,49,93,0.2)] transition-colors ${
                    isSelected
                      ? 'border-[#EC549D] bg-[#FFF2F8] ring-3 ring-[#EC549D]/20'
                      : 'border-[#E1CEF7] bg-[#FFFDF9]/96'
                  }`}
                >
                  <span className="font-[var(--font-display)] text-sm font-extrabold leading-tight text-[#45315D]">
                    {world.emoji} {world.name}
                  </span>

                  <div className="mt-1 flex items-center gap-2 text-[11px] font-extrabold">
                    <span className="text-[#9C4879]">
                      {world.isOptional
                        ? 'Simple Commands'
                        : `Levels ${startId}–${endId}`}
                    </span>
                    {!world.isOptional && !isLocked && (
                      <span className="inline-flex items-center gap-0.5 text-[#8A540E]">
                        <Star className="h-3.5 w-3.5 fill-[#FFD66B] text-[#C8841B]" />
                        {world.starsEarned}/{world.maxStars}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Pip Explorer Cheering Along the Journey */}
      <div className="relative z-20 mt-4 flex justify-center">
        <PipExplorer selectedWorld={selectedWorld} />
      </div>
    </div>
  );
}
