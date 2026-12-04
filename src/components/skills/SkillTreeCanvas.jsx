import React from 'react';
import { Check, Lock } from 'lucide-react';
import { SKILL_CONNECTIONS } from '../../data/skillsData';
import { BlossomFlowerIcon, StarSparkleIcon } from '../common/GameIcon';

function CloudNodeShape({ status, isSelected }) {
  const borderColor =
    status === 'completed'
      ? '#4EBA72'
      : status === 'active'
        ? '#F2B84B'
        : '#D5C7EC';

  const fillColor =
    status === 'completed'
      ? '#F7FFF9'
      : status === 'active'
        ? '#FFFDF8'
        : '#F6F1FC';

  return (
    <svg
      viewBox="0 0 180 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full transition-all duration-200 ${
        status === 'active'
          ? 'drop-shadow-[0_0_14px_rgba(242,184,75,0.45)]'
          : isSelected
            ? 'drop-shadow-[0_0_12px_rgba(236,84,157,0.3)]'
            : 'drop-shadow-[0_6px_14px_rgba(91,62,130,0.14)]'
      }`}
      aria-hidden="true"
    >
      <path
        d="M35 94H145C161 94 172 82 172 68C172 56 163 46 151 44C148 25 131 12 111 12C102 12 94 15 88 20C80 12 69 8 57 10C39 13 26 28 26 47C15 51 8 61 8 72C8 84 19 94 35 94Z"
        fill={fillColor}
        stroke={borderColor}
        strokeWidth={isSelected || status === 'active' ? '4.2' : '3.2'}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SkillTreeCanvas({
  skills,
  selectedSkillId,
  onSelectSkill,
}) {
  const byId = Object.fromEntries(skills.map((s) => [s.id, s]));

  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/92 p-4 shadow-[0_12px_28px_-8px_rgba(78,56,118,0.14)]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-[var(--font-display)] text-base font-bold text-[#45315D] md:text-lg">
          🌸 Coding Adventure Skill Journey
        </span>
        <span className="rounded-full border border-[#E7DCF7] bg-[#FAF6FF] px-3 py-0.5 text-[11px] font-bold text-[#6C5591]">
          ✨ Unlock → Practice → Master
        </span>
      </div>

      {/* Connected Adventure Path Stage */}
      <div className="relative mx-auto h-[430px] w-full overflow-hidden rounded-2xl border border-[#EDE2FB] bg-[#FBF3FC] md:h-[470px]">
        <svg
          viewBox="0 0 780 470"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <rect width="780" height="470" fill="#FCF5FB" />
          <circle cx="390" cy="180" r="165" fill="#FBE5F3" opacity="0.55" />
          <circle cx="240" cy="220" r="120" fill="#F4EAFC" opacity="0.65" />
          <circle cx="540" cy="220" r="120" fill="#F4EAFC" opacity="0.65" />
          <path d="M0 402C180 370 390 388 780 400V470H0V402Z" fill="#D9F0C5" />
          <path d="M0 430C260 412 520 420 780 434V470H0V430Z" fill="#C4E6A7" />
        </svg>

        <BlossomFlowerIcon className="pointer-events-none absolute bottom-3 left-6 h-5 w-5 opacity-80" />
        <BlossomFlowerIcon
          className="pointer-events-none absolute right-8 bottom-3 h-5 w-5 opacity-80"
          petalColor="#DCCBFF"
        />
        <StarSparkleIcon className="animate-puff-twinkle pointer-events-none absolute top-6 left-9 h-4 w-4 opacity-70" />
        <StarSparkleIcon
          className="animate-puff-twinkle pointer-events-none absolute top-8 right-10 h-4 w-4 opacity-70"
          fill="#CFEFFF"
          stroke="#4E73AD"
        />

        {/* Smooth Connected Paths */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        >
          {SKILL_CONNECTIONS.map(([fromId, toId]) => {
            const from = byId[fromId];
            const to = byId[toId];
            if (!from || !to) return null;

            const isPathLit = from.isCompleted || (from.unlocked && to.unlocked);
            const midY = (from.position.y + to.position.y) / 2;
            const pathD = `M ${from.position.x} ${from.position.y} C ${from.position.x} ${midY}, ${to.position.x} ${midY}, ${to.position.x} ${to.position.y}`;

            return (
              <g key={`${fromId}-${toId}`}>
                <path
                  d={pathD}
                  stroke={isPathLit ? '#F3B84E' : '#DCCFF5'}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity={isPathLit ? '0.85' : '0.7'}
                />
                <path
                  d={pathD}
                  stroke={isPathLit ? '#FFF4D2' : '#F4ECFF'}
                  strokeWidth="0.6"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </svg>

        {/* Skill Journey Cloud Nodes */}
        {skills.map((skill) => {
          const isSelected = skill.id === selectedSkillId;
          const isLocked = skill.status === 'locked';
          const isCompleted = skill.status === 'completed';
          const isCurrent = skill.status === 'active';

          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => onSelectSkill(skill.id)}
              aria-pressed={isSelected}
              title={
                isLocked && skill.missingPrereqs?.length
                  ? `Complete ${skill.missingPrereqs.join(' & ')} to unlock`
                  : `${skill.name} — ${skill.progress}%`
              }
              style={{
                left: `${skill.position.x}%`,
                top: `${skill.position.y}%`,
              }}
              className={`group absolute z-20 w-[124px] -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-150 focus:outline-none sm:w-[144px] md:w-[154px] ${
                isLocked ? 'opacity-78 hover:opacity-95' : 'hover:scale-[1.04]'
              } ${isSelected ? 'scale-[1.05]' : ''}`}
            >
              <div className="relative flex h-[86px] w-full flex-col items-center justify-center px-3 pt-2.5 sm:h-[94px]">
                <div className="pointer-events-none absolute inset-0">
                  <CloudNodeShape status={skill.status} isSelected={isSelected} />
                </div>

                {/* State Corner Indicator */}
                {isCompleted && (
                  <span
                    aria-label="Completed"
                    className="absolute -top-1 right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#4EBA72] text-white shadow-xs"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                )}

                {isCurrent && (
                  <span
                    aria-label="Current skill"
                    className="absolute -top-2 right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#FFD66B] text-xs shadow-xs"
                  >
                    👑
                  </span>
                )}

                {isLocked && (
                  <span
                    aria-label="Locked"
                    className="absolute -top-1 right-2 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#7D669E] text-white shadow-xs"
                  >
                    <Lock className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                )}

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="flex items-center gap-1">
                    <span className="text-base leading-none sm:text-lg" aria-hidden="true">
                      {skill.icon}
                    </span>
                    <span
                      className={`font-[var(--font-display)] text-xs font-bold leading-tight sm:text-[13px] ${
                        isLocked ? 'text-[#7C6899]' : 'text-[#45315D]'
                      }`}
                    >
                      {skill.name}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center gap-1">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums ${
                        isCompleted
                          ? 'bg-[#DFF8E7] text-[#237443]'
                          : isCurrent
                            ? 'bg-[#FFE8F3] text-[#B83978]'
                            : 'bg-[#EDE4FA] text-[#7A639B]'
                      }`}
                    >
                      {skill.progress}%
                    </span>
                    {isCurrent && (
                      <span className="hidden rounded-full bg-[#FFF3D1] px-1.5 py-0.5 text-[9px] font-extrabold text-[#9A6518] sm:inline">
                        Practice
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Compact Legend Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-[#5B3E82]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFE8CC] bg-[#EFFDF3] px-3 py-1 text-[#237443]">
          <Check className="h-3.5 w-3.5" strokeWidth={3} /> Completed
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3D998] bg-[#FFF8E2] px-3 py-1 text-[#9A6518]">
          👑 Current (In Progress)
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD1F5] bg-[#F5F0FC] px-3 py-1 text-[#6E5693]">
          <Lock className="h-3.5 w-3.5" /> Locked
        </span>
      </div>
    </div>
  );
}
