import React from 'react';
import { Check, Lock } from 'lucide-react';

export default function AchievementsTab({ achievements }) {
  return (
    <div className="rounded-[1.75rem] border-3 border-[#E6D8FA] bg-[#FFFDF9] p-5 shadow-[0_12px_28px_-8px_rgba(91,62,130,0.16)]">
      <h2 className="font-[var(--font-display)] text-lg font-bold text-[#45315D]">
        🏆 Puffland Badges
      </h2>
      <p className="mt-0.5 text-xs font-bold text-[#7D639B]">
        Unlock special coding badges as your skill tree blossoms!
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {achievements.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 rounded-2xl border-2 p-3.5 ${
              item.unlocked
                ? 'border-[#F4B3D1] bg-[#FFF2F8]'
                : 'border-[#E6D8FA] bg-[#F8F4FF] opacity-80'
            }`}
          >
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 text-2xl ${
                item.unlocked
                  ? 'border-[#FFD66B] bg-[#FFF8E0]'
                  : 'border-[#D8C7F5] bg-[#EFE8FB]'
              }`}
            >
              {item.icon}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                  {item.title}
                </p>
                {item.unlocked ? (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4EBA72] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                ) : (
                  <Lock className="h-4 w-4 shrink-0 text-[#8D77AC]" />
                )}
              </div>
              <p className="mt-0.5 text-xs font-bold text-[#6E5490]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
