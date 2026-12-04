import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Play, Star } from 'lucide-react';
import GameButton from '../common/GameButton';
import { CoinIcon, GemIcon } from '../common/GameIcon';
import { WorldArtById } from './WorldIslandArt';

export default function WorldPreviewCard({ world, onEnterWorld }) {
  const navigate = useNavigate();
  const startId = world.startLevelId || 1;
  const endId = startId + (world.totalLevels || 5) - 1;
  const maxStars = world.maxStars || 15;
  const starsEarned = Math.min(maxStars, world.starsEarned || 0);
  const progressPercent = Math.min(100, Math.round((starsEarned / maxStars) * 100));
  const isCompleted = world.completedLevels >= world.totalLevels;

  return (
    <aside
      aria-label="Selected world details"
      className="w-full rounded-[2rem] border-3 border-[#F2BDD8] bg-[#FFFDF9]/96 p-4 shadow-[0_14px_34px_-8px_rgba(69,49,93,0.22)] backdrop-blur-sm lg:w-[295px] xl:w-[315px]"
    >
      {/* Top Miniature World Banner */}
      <div className="relative flex h-[126px] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#E6D8FA] bg-gradient-to-b from-[#EDE6FF] via-[#F7ECFC] to-[#E6F8EE] px-3">
        <WorldArtById worldId={world.id} className="h-[112px] w-auto" />
        {!world.unlocked && (
          <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white bg-[#6E5393]/90 text-white shadow-xs">
            <Lock className="h-3.5 w-3.5" />
          </span>
        )}
      </div>

      {/* Centered World Name & Pill */}
      <div className="mt-3 text-center">
        <h2 className="font-[var(--font-display)] text-2xl font-bold leading-tight text-[#45315D]">
          {world.name}
        </h2>
        <div className="mt-1.5 flex items-center justify-center gap-1.5">
          <span className="rounded-full border border-[#F4B3D1] bg-[#FFE3F0] px-3 py-0.5 text-[11px] font-extrabold text-[#B82D6F]">
            World {world.number}
          </span>
          <span className="rounded-full border border-[#DFCEFA] bg-[#F5EEFF] px-2.5 py-0.5 text-[11px] font-bold text-[#6D4D9A]">
            Levels {startId}&ndash;{endId}
          </span>
        </div>
      </div>

      {/* Short Description */}
      <p className="mt-2.5 text-center text-xs font-bold leading-relaxed text-[#684E89]">
        {world.description}
      </p>

      {/* Progress Section */}
      <div className="mt-3.5 rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] p-3">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-extrabold text-[#5B3E82]">
            <Star className="h-3.5 w-3.5 fill-[#FFD66B] text-[#C8841B]" />
            Progress
          </span>
          <span className="font-[var(--font-display)] font-bold tabular-nums text-[#45315D]">
            {starsEarned} / {maxStars} Stars
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full border border-[#E7C6D9] bg-[#FFFFFF]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FF7CB9] to-[#EC549D] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Rewards Strip */}
      <div className="mt-3 rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] p-3">
        <p className="inline-flex items-center gap-1 text-xs font-extrabold text-[#5B3E82]">
          <Star className="h-3.5 w-3.5 fill-[#A98FE8] text-[#6D4D9A]" />
          Rewards
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#F5E0BE] bg-[#FFF8EA] py-1.5">
            <CoinIcon className="h-5 w-5" />
            <span className="mt-0.5 text-[10px] font-extrabold text-[#8A540E]">Coins</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#CDE8FC] bg-[#EEF8FF] py-1.5">
            <GemIcon className="h-5 w-5" />
            <span className="mt-0.5 text-[10px] font-extrabold text-[#2B6CB0]">Gems</span>
          </div>
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#F2D99A] bg-[#FFF9E6] py-1.5">
            <Star className="h-5 w-5 fill-[#FFD66B] text-[#C8841B]" />
            <span className="mt-0.5 text-[10px] font-extrabold text-[#8A540E]">Stars</span>
          </div>
        </div>
      </div>

      {/* Enter World Primary Action */}
      <div className="mt-4 flex flex-col gap-2">
        {world.id === 'bug-boss-arena' && isCompleted && (
          <GameButton
            variant="primary"
            size="md"
            onClick={() => navigate('/boss/nullbug')}
            className="w-full py-2.5 text-sm"
          >
            <span>👾 Battle NullBug Boss</span>
          </GameButton>
        )}

        {world.unlocked ? (
          <GameButton
            variant={world.id === 'bug-boss-arena' && isCompleted ? 'secondary' : 'primary'}
            size="md"
            onClick={() => onEnterWorld(world.id)}
            className="w-full py-3 text-base"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#B9781D] bg-[#FFD66B] text-[#5B3E82]">
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
            <span>Enter World</span>
          </GameButton>
        ) : (
          <div className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#DFCEFA] bg-[#F5EEFF] px-4 py-2.5 text-center text-xs font-extrabold text-[#7A619B]">
            <Lock className="h-4 w-4 shrink-0" />
            <span>{world.unlockRequirementText}</span>
          </div>
        )}
      </div>
    </aside>
  );
}
