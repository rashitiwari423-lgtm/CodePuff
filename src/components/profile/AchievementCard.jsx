import React from 'react';
import { Check, Lock, Sparkles } from 'lucide-react';
import GameButton from '../common/GameButton';

function formatUnlockedDate(unlockedAt) {
  if (!unlockedAt) return 'Unlocked!';
  try {
    const date =
      typeof unlockedAt?.toDate === 'function'
        ? unlockedAt.toDate()
        : new Date(unlockedAt);
    if (Number.isNaN(date.getTime())) return 'Unlocked!';
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return 'Unlocked!';
  }
}

export default function AchievementCard({
  achievement,
  isClaiming = false,
  onClaim,
}) {
  const {
    title,
    description,
    icon,
    rewardXp,
    currentProgress,
    target,
    progressPercent,
    state,
    claimed,
    unlockedAt,
  } = achievement;

  const isUnlocked = state === 'unlocked';
  const isInProgress = state === 'in_progress';
  const isLocked = state === 'locked';

  return (
    <article
      className={`flex flex-col justify-between rounded-[1.75rem] border-2 p-4 transition-all duration-150 ${
        isUnlocked
          ? 'border-[#F4B3D1] bg-[#FFFDF9] shadow-[0_12px_26px_-8px_rgba(236,84,157,0.22)]'
          : isInProgress
            ? 'border-[#D8C7F5] bg-[#FFFDF9] shadow-[0_8px_20px_-8px_rgba(91,62,130,0.14)]'
            : 'border-[#E6D8FA] bg-[#F7F2FC] opacity-80'
      }`}
    >
      <div>
        {/* Top Row: Badge Icon + State Tag */}
        <div className="flex items-start justify-between gap-2">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 text-2xl ${
              isUnlocked
                ? 'border-[#FFD66B] bg-[#FFF8E0]'
                : isInProgress
                  ? 'border-[#DFCEFA] bg-[#F5EEFF]'
                  : 'border-[#DFCEFA] bg-[#EDE5FA] grayscale-[35%]'
            }`}
          >
            {icon}
          </div>

          {isUnlocked ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-2.5 py-0.5 text-[11px] font-extrabold text-[#B82D6F]">
              <Sparkles className="h-3 w-3" />
              <span>Unlocked</span>
            </span>
          ) : isInProgress ? (
            <span className="rounded-full border border-[#D8C7F5] bg-[#F3EAFF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6D4D9A]">
              In Progress
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EAE0F8] px-2.5 py-0.5 text-[11px] font-extrabold text-[#7D639B]">
              <Lock className="h-3 w-3" />
              <span>Locked</span>
            </span>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="mt-3 font-[var(--font-display)] text-base font-bold text-[#45315D]">
          {title}
        </h3>
        <p className="mt-0.5 text-xs font-bold leading-relaxed text-[#7D639B]">
          {description}
        </p>

        {/* Progress Bar / Unlock Date */}
        {isUnlocked ? (
          <p className="mt-2.5 text-[11px] font-extrabold text-[#7D639B]">
            Unlocked: {formatUnlockedDate(unlockedAt)}
          </p>
        ) : (
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] font-extrabold text-[#7D639B]">
              <span>Progress</span>
              <span className="tabular-nums text-[#45315D]">
                {currentProgress} / {target}
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full border border-[#E6D8FA] bg-[#EFE6FC]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isLocked ? 'bg-[#CBB7EB]' : 'bg-[#EC549D]'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Reward & Claim Action */}
      <div className="mt-4 flex items-center justify-between gap-2 pt-1">
        <span className="rounded-full border border-[#C7E3FA] bg-[#F2F9FF] px-2.5 py-1 font-[var(--font-display)] text-xs font-bold text-[#36629B]">
          +{rewardXp} XP
        </span>

        {isUnlocked && !claimed && (
          <GameButton
            variant="primary"
            size="sm"
            disabled={isClaiming}
            onClick={() => onClaim(achievement)}
            className="px-3.5 py-1.5 text-xs"
          >
            {isClaiming ? 'Claiming...' : `Claim +${rewardXp} XP`}
          </GameButton>
        )}

        {isUnlocked && claimed && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#A6E3B7] bg-[#E8FAEE] px-3 py-1 font-[var(--font-display)] text-xs font-bold text-[#237443]">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
            <span>Claimed</span>
          </span>
        )}
      </div>
    </article>
  );
}
