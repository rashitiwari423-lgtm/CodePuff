import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Lock, Play, RotateCcw, Sparkles, Star } from 'lucide-react';
import GameButton from '../common/GameButton';
import { CoinIcon } from '../common/GameIcon';
import { WorldArtById } from '../map/WorldIslandArt';
import { WORLD_THEMES } from './WorldPathStage';

export default function LevelDetailCard({
  world,
  level,
  worldStars,
  isWorldCompleted,
}) {
  const navigate = useNavigate();
  const theme = WORLD_THEMES[world.number] || WORLD_THEMES[1];
  const maxStars = world.maxStars || 15;
  const progressPercent = Math.min(
    100,
    Math.round((worldStars / maxStars) * 100)
  );

  const isCompleted = level.state === 'completed';
  const isCurrent = level.state === 'current';
  const isLocked = level.state === 'locked';

  const xpReward = level.reward?.xp ?? 50;
  const coinsReward = level.reward?.coins ?? 20;

  return (
    <aside
      aria-label="Selected level details"
      className={`w-full rounded-[2rem] border-3 ${theme.cardBorder} bg-[#FFFDF9]/96 p-4 shadow-[0_14px_34px_-8px_rgba(69,49,93,0.22)] backdrop-blur-sm lg:w-[310px] xl:w-[325px]`}
    >
      {/* Top Miniature World Landscape + World Progress */}
      <div className="relative flex h-[110px] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#E6D8FA] bg-gradient-to-b from-[#EDE6FF] via-[#F7ECFC] to-[#E6F8EE] px-3">
        <WorldArtById worldId={world.id} className="h-[98px] w-auto" />
        <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-[#F2D99A] bg-[#FFF9E6]/95 px-2.5 py-0.5 text-[11px] font-extrabold text-[#8A540E] shadow-xs">
          <Star className="h-3 w-3 fill-[#FFD66B] text-[#C8841B]" />
          {worldStars} / {maxStars} Stars
        </span>
      </div>

      {/* Compact World Star Bar */}
      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full border border-[#E7C6D9] bg-[#FFFFFF]">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${theme.progressBar} transition-all duration-300`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Level Title & State Pill */}
      <div className="mt-3.5 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A71A8]">
            Level {level.id}
          </p>
          <h2 className="font-[var(--font-display)] text-xl font-bold leading-snug text-[#45315D]">
            {level.title}
          </h2>
        </div>

        {isCurrent && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EC549D] px-2.5 py-1 text-[10px] font-extrabold text-white shadow-xs">
            <Sparkles className="h-3 w-3" />
            CURRENT
          </span>
        )}
        {isCompleted && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#8ADBA3] bg-[#E7FAED] px-2.5 py-1 text-[10px] font-extrabold text-[#237443]">
            <Check className="h-3 w-3" strokeWidth={3} />
            Done
          </span>
        )}
        {isLocked && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DFCEFA] bg-[#F5EEFF] px-2.5 py-1 text-[10px] font-extrabold text-[#7D669E]">
            <Lock className="h-3 w-3" />
            Locked
          </span>
        )}
      </div>

      <p className="mt-1.5 text-xs font-bold leading-relaxed text-[#684E89]">
        {level.description}
      </p>

      {/* Difficulty + Previous Stars Info */}
      <div className="mt-3 space-y-2 rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] p-3 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-[#7D639B]">Difficulty</span>
          <span className="inline-flex items-center gap-1 font-extrabold text-[#45315D]">
            <Star className="h-3.5 w-3.5 fill-[#FFD66B] text-[#C8841B]" />
            {level.difficulty}
          </span>
        </div>

        {isCompleted && (
          <div className="flex items-center justify-between gap-2 border-t border-[#ECE0FA] pt-2">
            <span className="font-bold text-[#7D639B]">Your Stars</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`h-4 w-4 ${
                    s <= level.stars
                      ? 'fill-[#FFD66B] text-[#C8841B]'
                      : 'fill-[#ECE5F8] text-[#CBB7EB]'
                  }`}
                />
              ))}
              {level.bestScore > 0 && (
                <span className="ml-1 text-[10px] font-extrabold text-[#6D4D9A]">
                  ({level.bestScore})
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Rewards Strip */}
      <div className="mt-3 rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] p-3">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#7D639B]">
          Rewards
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#DFCEFA] bg-[#F5EEFF] py-1.5">
            <span className="font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82]">
              +{xpReward} XP
            </span>
          </div>
          <div className="flex items-center justify-center gap-1 rounded-xl border border-[#F5E0BE] bg-[#FFF8EA] py-1.5">
            <CoinIcon className="h-4 w-4" />
            <span className="font-[var(--font-display)] text-xs font-extrabold text-[#8A540E]">
              +{coinsReward}
            </span>
          </div>
          <div className="flex items-center justify-center gap-1 rounded-xl border border-[#F2D99A] bg-[#FFF9E6] py-1.5">
            <Star className="h-4 w-4 fill-[#FFD66B] text-[#C8841B]" />
            <span className="font-[var(--font-display)] text-xs font-extrabold text-[#8A540E]">
              Star
            </span>
          </div>
        </div>
      </div>

      {/* Primary Action CTA */}
      <div className="mt-4 flex flex-col gap-2">
        {isLocked ? (
          <div
            role="status"
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#DFCEFA] bg-[#F5EEFF] px-4 py-3 text-center text-xs font-extrabold text-[#7A619B]"
          >
            <Lock className="h-4 w-4 shrink-0" />
            <span>Complete Level {level.id - 1} to unlock</span>
          </div>
        ) : isCompleted ? (
          <GameButton
            variant="secondary"
            size="md"
            onClick={() => navigate(`/level/${level.id}`)}
            className="w-full py-3 text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Level</span>
          </GameButton>
        ) : (
          <GameButton
            variant="primary"
            size="md"
            onClick={() => navigate(`/level/${level.id}`)}
            className="w-full py-3 text-base"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#B9781D] bg-[#FFD66B] text-[#5B3E82]">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
            <span>
              {isCurrent ? `Continue Level ${level.id}` : `Play Level ${level.id}`}
            </span>
          </GameButton>
        )}

        {world.number === 5 && isWorldCompleted && (
          <GameButton
            variant="primary"
            size="md"
            onClick={() => navigate('/boss/nullbug')}
            className="w-full py-2.5 text-sm"
          >
            <span>👾 Battle NullBug Boss</span>
          </GameButton>
        )}
      </div>
    </aside>
  );
}
