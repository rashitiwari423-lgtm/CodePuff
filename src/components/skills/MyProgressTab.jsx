import React from 'react';
import { Check, Lock, Star } from 'lucide-react';

export default function MyProgressTab({ skills, onSelectSkill }) {
  return (
    <div className="rounded-[1.75rem] border-3 border-[#E6D8FA] bg-[#FFFDF9] p-5 shadow-[0_12px_28px_-8px_rgba(91,62,130,0.16)]">
      <h2 className="font-[var(--font-display)] text-lg font-bold text-[#45315D]">
        📊 Adventure Skill Mastery
      </h2>
      <p className="mt-0.5 text-xs font-bold text-[#7D639B]">
        Click any skill to inspect its levels and unlock next powers!
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skills.map((skill) => (
          <button
            key={skill.id}
            type="button"
            onClick={() => onSelectSkill(skill.id)}
            className="flex cursor-pointer flex-col rounded-2xl border-2 border-[#EADCF8] bg-[#FFF9F3] p-3.5 text-left transition-all duration-150 hover:border-[#F4B3D1] hover:bg-[#FFF4F9]"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{skill.icon}</span>
                <span className="font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                  {skill.name}
                </span>
              </div>

              {skill.status === 'completed' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DFF8E7] px-2 py-0.5 text-[11px] font-extrabold text-[#237443]">
                  <Check className="h-3 w-3" strokeWidth={3} /> 100%
                </span>
              ) : skill.status === 'locked' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EDE4FA] px-2 py-0.5 text-[11px] font-extrabold text-[#6D4D9A]">
                  <Lock className="h-3 w-3" /> Locked
                </span>
              ) : (
                <span className="rounded-full bg-[#FFE3F0] px-2 py-0.5 text-[11px] font-extrabold text-[#B82D6F]">
                  {skill.progress}%
                </span>
              )}
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full border border-[#E6D8FA] bg-[#F3EAFF]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  skill.status === 'completed' ? 'bg-[#4EBA72]' : 'bg-[#EC549D]'
                }`}
                style={{ width: `${skill.progress}%` }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-[#7D639B]">
              <span>
                {skill.completedCount} / {skill.totalCount} levels
              </span>
              <span className="inline-flex items-center gap-0.5">
                {Array.from({ length: skill.maxStars }, (_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < skill.starsEarned
                        ? 'fill-[#FFD66B] text-[#C8841B]'
                        : 'fill-[#EFE6FC] text-[#CBB7EB]'
                    }`}
                  />
                ))}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
