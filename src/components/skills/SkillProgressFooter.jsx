import React from 'react';

const FOOTER_SKILL_IDS = [
  'basics',
  'loops',
  'conditions',
  'functions',
  'arrays',
];

export default function SkillProgressFooter({ skills, overallPercent }) {
  const byId = Object.fromEntries(skills.map((s) => [s.id, s]));
  const summarySkills = FOOTER_SKILL_IDS.map((id) => byId[id]).filter(Boolean);

  return (
    <section
      aria-label="Your Skill Progress"
      className="rounded-[1.75rem] border-3 border-[#E6D8FA] bg-[#FFFDF9] px-5 py-4 shadow-[0_10px_24px_-8px_rgba(91,62,130,0.16)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-lg" aria-hidden="true">
            📊
          </span>
          <h2 className="font-[var(--font-display)] text-lg font-bold text-[#45315D]">
            Your Skill Progress
          </h2>
        </div>

        <span className="rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-3.5 py-0.5 font-[var(--font-display)] text-sm font-bold tabular-nums text-[#B82D6F]">
          Overall: {overallPercent}%
        </span>
      </div>

      {/* Overall Progress Bar */}
      <div
        className="mt-2.5 h-3.5 w-full overflow-hidden rounded-full border-2 border-[#E6D8FA] bg-[#F4ECFF]"
        role="progressbar"
        aria-valuenow={overallPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Overall skill progress"
      >
        <div
          className="h-full rounded-full bg-[#EC549D] transition-all duration-500"
          style={{ width: `${overallPercent}%` }}
        />
      </div>

      {/* Individual Core Skill Percentages */}
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        {summarySkills.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center gap-2 rounded-full border border-[#E6D8FA] bg-[#FAF6FF] px-3 py-1 text-xs font-bold text-[#45315D]"
          >
            <span>{skill.name}</span>
            <span
              className={`font-[var(--font-display)] font-extrabold tabular-nums ${
                skill.progress === 100
                  ? 'text-[#237443]'
                  : skill.progress > 0
                    ? 'text-[#B82D6F]'
                    : 'text-[#8D77AC]'
              }`}
            >
              {skill.progress}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
