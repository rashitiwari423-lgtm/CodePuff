import React from 'react';
import AchievementCard from './AchievementCard';

export default function AchievementGrid({
  achievements,
  claimingId,
  onClaim,
}) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <section aria-label="Achievements" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]">
            🏆 Achievements
          </h2>
          <p className="text-sm font-bold text-[#7D639B]">
            Every little learning win counts! ✨
          </p>
        </div>

        <span className="rounded-full border-2 border-[#F4B3D1] bg-[#FFE6F1] px-4 py-1 font-[var(--font-display)] text-sm font-bold text-[#B82D6F]">
          {unlockedCount} / {achievements.length} Unlocked
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {achievements.map((ach) => (
          <AchievementCard
            key={ach.id}
            achievement={ach}
            isClaiming={claimingId === ach.id}
            onClaim={onClaim}
          />
        ))}
      </div>
    </section>
  );
}
