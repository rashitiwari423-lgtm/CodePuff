import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { soundManager } from '../../utils/soundManager';

export default function AchievementUnlockPopup({ achievement, onDismiss }) {
  useEffect(() => {
    if (!achievement) return undefined;
    soundManager.play('achievement');
    const timer = setTimeout(() => {
      onDismiss?.();
    }, 4500);
    return () => clearTimeout(timer);
  }, [achievement, onDismiss]);

  if (!achievement) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-5 z-50 flex max-w-xs items-center gap-3 rounded-2xl border-2 border-[#F4B3D1] bg-[#FFFDF9] p-3.5 shadow-[0_12px_28px_-6px_rgba(91,62,130,0.28)]"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#FFD66B] bg-[#FFF8E0] text-2xl">
        {achievement.icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#B82D6F]">
          🏆 Achievement Unlocked!
        </p>
        <p className="truncate font-[var(--font-display)] text-sm font-bold text-[#45315D]">
          {achievement.title}
        </p>
        {achievement.rewardXp ? (
          <p className="text-[11px] font-extrabold text-[#36629B]">
            +{achievement.rewardXp} XP
          </p>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Close achievement notification"
        className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#7D639B] hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
