import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Lock, Play, Star } from 'lucide-react';
import { CENTRAL_LEVELS } from '../../data/levels';
import GameButton from '../common/GameButton';
import { WorldArtById } from './WorldIslandArt';

export default function WorldLevelsView({ world, progress = {}, onBack }) {
  const navigate = useNavigate();
  const startId = world.startLevelId || 1;
  const endId = startId + (world.totalLevels || 5) - 1;

  const worldLevels = Array.from({ length: world.totalLevels || 5 }, (_, i) => {
    const globalId = startId + i;
    const def = CENTRAL_LEVELS.find((l) => l.id === globalId);
    const entry = progress[globalId] || {};
    const isCompleted = Boolean(entry.completed);
    const isUnlocked =
      world.unlocked && (globalId === 1 || Boolean(progress[globalId - 1]?.completed));
    const isCurrent = isUnlocked && !isCompleted;
    const stars = isCompleted ? Math.max(1, Math.min(3, Number(entry.stars || 3))) : 0;

    return {
      indexInWorld: i + 1,
      globalId,
      title: def?.title || `Level ${globalId}`,
      concept: def?.concept || world.topic,
      difficulty: def?.difficulty || 'Adventure',
      isCompleted,
      isUnlocked,
      isCurrent,
      stars,
    };
  });

  const isWorldCompleted = world.completedLevels >= world.totalLevels;

  return (
    <section
      aria-label={`${world.name} Levels`}
      className="relative z-20 mx-auto flex w-full max-w-[1080px] flex-1 flex-col justify-center px-4 py-3 sm:px-6"
    >
      <div className="rounded-[2.25rem] border-3 border-[#E6D6FB] bg-[#FFFDF9]/94 p-5 shadow-[0_18px_40px_-10px_rgba(69,49,93,0.22)] backdrop-blur-md sm:p-7">
        {/* Top Bar: Back + World Title + Stars */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE3FA] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E1CEF7] bg-[#F7F1FF] px-4 py-2 text-xs font-extrabold text-[#5B3E82] transition-colors hover:border-[#C7A6F5] hover:bg-[#EFE5FF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Worlds</span>
            </button>

            <div className="flex items-center gap-2.5">
              <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-[#E6D8FA] bg-[#F5EEFF] sm:flex">
                <WorldArtById worldId={world.id} className="h-10 w-auto" />
              </div>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A71A8]">
                  World {world.number} &bull; Levels {startId}&ndash;{endId}
                </p>
                <h2 className="font-[var(--font-display)] text-2xl font-bold leading-tight text-[#45315D]">
                  {world.emoji} {world.name}
                </h2>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#F2D99A] bg-[#FFF9E6] px-4 py-1.5 text-sm font-extrabold text-[#8A540E]">
            <Star className="h-4 w-4 fill-[#FFD66B] text-[#C8841B]" />
            <span>
              {world.starsEarned} / {world.maxStars} Stars
            </span>
          </div>
        </div>

        {/* Connected 5-Level Adventure Path */}
        <div className="relative mt-6 grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-3">
          {/* Desktop Connecting Dotted Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-[10%] left-[10%] hidden h-1 border-t-4 border-dotted border-[#D9C2F7] sm:block"
          />

          {worldLevels.map((lvl) => {
            const state = lvl.isCompleted
              ? 'completed'
              : lvl.isCurrent
                ? 'current'
                : lvl.isUnlocked
                  ? 'available'
                  : 'locked';

            return (
              <button
                key={lvl.globalId}
                type="button"
                disabled={state === 'locked'}
                onClick={() => {
                  if (state !== 'locked') {
                    navigate(`/level/${lvl.globalId}`);
                  }
                }}
                aria-label={`Level ${lvl.globalId}: ${lvl.title} (${state})`}
                className={`group relative z-10 flex flex-col items-center rounded-[1.6rem] border-2 p-4 text-center transition-all ${
                  state === 'locked'
                    ? 'cursor-default border-[#E7DCF7] bg-[#F7F2FC]/90 opacity-80'
                    : state === 'current'
                      ? 'cursor-pointer border-[#EC549D] bg-[#FFF5FA] shadow-[0_0_24px_rgba(236,84,157,0.3)] ring-4 ring-[#EC549D]/20 hover:-translate-y-1'
                      : state === 'completed'
                        ? 'cursor-pointer border-[#99E0B2] bg-[#F2FCF6] shadow-sm hover:-translate-y-1'
                        : 'cursor-pointer border-[#D9C2F7] bg-[#FFFFFF] shadow-sm hover:-translate-y-1 hover:border-[#B98EF0]'
                }`}
              >
                {/* Node Circle */}
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-3 font-[var(--font-display)] text-lg font-extrabold shadow-sm ${
                    state === 'completed'
                      ? 'border-[#2EAE63] bg-[#E3F9EC] text-[#1D7A43]'
                      : state === 'current'
                        ? 'border-[#D13D85] bg-[#EC549D] text-white'
                        : state === 'available'
                          ? 'border-[#C7A6F5] bg-[#F4ECFF] text-[#5B3E82]'
                          : 'border-[#D6C6EE] bg-[#ECE4F8] text-[#8B76AA]'
                  }`}
                >
                  {state === 'completed' ? (
                    <Check className="h-6 w-6" strokeWidth={3} />
                  ) : state === 'locked' ? (
                    <Lock className="h-5 w-5" strokeWidth={2.5} />
                  ) : (
                    lvl.globalId
                  )}
                </span>

                {/* Level Title & Number */}
                <p className="mt-3 text-[11px] font-extrabold uppercase tracking-wider text-[#8A71A8]">
                  Level {lvl.globalId}
                </p>
                <p className="mt-0.5 line-clamp-2 min-h-[2.25rem] font-[var(--font-display)] text-sm font-bold leading-snug text-[#45315D]">
                  {lvl.title}
                </p>

                {/* Status / Stars Row */}
                {state === 'completed' ? (
                  <div className="mt-2.5 flex items-center gap-0.5" aria-label={`${lvl.stars} of 3 stars`}>
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-4 w-4 ${
                          s <= lvl.stars
                            ? 'fill-[#FFD66B] text-[#C8841B]'
                            : 'fill-[#ECE5F8] text-[#CBB7EB]'
                        }`}
                      />
                    ))}
                  </div>
                ) : state === 'current' ? (
                  <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#EC549D] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
                    <Play className="h-3 w-3 fill-current" />
                    Play Now
                  </span>
                ) : state === 'available' ? (
                  <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#EFE5FF] px-3 py-1 text-[11px] font-extrabold text-[#5B3E82]">
                    Play
                  </span>
                ) : (
                  <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#EAE2F6] px-2.5 py-0.5 text-[10px] font-extrabold text-[#7D669E]">
                    <Lock className="h-3 w-3" />
                    Locked
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Optional Bug Kingdom Final Boss CTA */}
        {world.id === 'bug-boss-arena' && isWorldCompleted && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#F2BDD8] bg-[#FFF2F8] px-4 py-3">
            <div>
              <p className="font-[var(--font-display)] text-base font-bold text-[#45315D]">
                👾 NullBug Boss Battle Unlocked!
              </p>
              <p className="text-xs font-bold text-[#7A578F]">
                You cleared all Bug Kingdom puzzles — challenge NullBug in the final arena!
              </p>
            </div>
            <GameButton
              variant="primary"
              size="md"
              onClick={() => navigate('/boss/nullbug')}
              className="px-5 py-2.5 text-sm"
            >
              <span>👾 Enter Boss Arena</span>
            </GameButton>
          </div>
        )}
      </div>
    </section>
  );
}
