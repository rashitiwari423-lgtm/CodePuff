import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function PlayerStats({ stats }) {
  const { theme } = useTheme();
  const items = [
    {
      id: 'levels',
      icon: '📚',
      label: 'Levels Completed',
      value: stats.levelsCompleted,
      tone: 'border-[#F4C2DA] bg-[#FFF2F8]',
    },
    {
      id: 'stars',
      icon: '⭐',
      label: 'Stars Earned',
      value: stats.totalStars,
      tone: 'border-[#F0D69A] bg-[#FFF9E6]',
    },
    {
      id: 'streak',
      icon: '🔥',
      label: 'Current Streak',
      value: `${stats.currentStreak} ${stats.currentStreak === 1 ? 'Day' : 'Days'}`,
      tone: 'border-[#F5C5B3] bg-[#FFF3EE]',
    },
    {
      id: 'challenges',
      icon: '🧩',
      label: 'Challenges Solved',
      value: stats.challengesSolved,
      tone: 'border-[#D8C7F5] bg-[#F6F0FF]',
    },
    {
      id: 'hints',
      icon: '💡',
      label: 'Hints Used',
      value: stats.hintsUsed,
      tone: 'border-[#C7E3FA] bg-[#F2F9FF]',
    },
  ];

  return (
    <section aria-label="Player Stats">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((stat) => (
          <div
            key={stat.id}
            className={`flex items-center gap-3 rounded-2xl border-2 p-3.5 shadow-xs ${
              theme.isDark
                ? 'border-[#3E4C8E] bg-[#1A224B]'
                : stat.tone
            }`}
          >
            <span className="text-2xl select-none" aria-hidden="true">
              {stat.icon}
            </span>
            <div className="min-w-0">
              <p className="font-[var(--font-display)] text-lg font-bold leading-none text-[#45315D]">
                {stat.value}
              </p>
              <p className="mt-1 truncate text-[11px] font-extrabold text-[#6E5490]">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
