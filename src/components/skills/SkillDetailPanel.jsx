import React from 'react';
import { Lock, Sparkles, Star, X } from 'lucide-react';
import GameButton from '../common/GameButton';

export default function SkillDetailPanel({
  isOpen = false,
  skill,
  onClose,
  onPractice,
}) {
  if (!isOpen || !skill) return null;

  const isLocked = skill.status === 'locked';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#321E4A]/45 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9] p-6 shadow-[0_24px_55px_-12px_rgba(69,49,93,0.38)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close skill info"
          className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E5DAFA] bg-[#FAF6FF] text-[#6E5693] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 pr-8">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E5DAFA] bg-[#FAF5FF] text-2xl">
            {skill.icon}
          </span>
          <div>
            <h2
              id="skill-modal-title"
              className="font-[var(--font-display)] text-xl font-bold text-[#45315D]"
            >
              {skill.icon} {skill.name}
            </h2>
            <p className="text-xs font-bold text-[#7D639B]">
              Progress: <span className="text-[#B83978]">{skill.progress}%</span>
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EFE6FC]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#EC549D] to-[#9B7CF6] transition-all duration-300"
            style={{ width: `${skill.progress}%` }}
          />
        </div>

        {/* You've learned bullets */}
        <div className="mt-4 rounded-2xl border border-[#EDE2FB] bg-[#FBF7FF] p-3.5">
          <p className="text-xs font-extrabold uppercase tracking-wide text-[#6E5693]">
            You&apos;ve learned:
          </p>
          <ul className="mt-1.5 space-y-1 text-xs font-bold text-[#45315D]">
            {(skill.learnedPoints || []).map((point, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-[#EC549D]">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Levels Completed + Stars */}
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#E8DDF9] bg-[#FFFDF9] px-4 py-2.5">
          <span className="text-xs font-extrabold text-[#5B3E82]">
            Levels completed: {skill.completedCount} / {skill.totalCount}
          </span>

          <div
            className="flex items-center gap-1"
            aria-label={`${skill.starsEarned} of ${skill.maxStars} stars`}
          >
            {Array.from({ length: skill.maxStars }, (_, i) => {
              const earned = i < skill.starsEarned;
              return (
                <Star
                  key={i}
                  className={`h-4.5 w-4.5 ${
                    earned
                      ? 'fill-[#FFD66B] text-[#C8841B]'
                      : 'fill-[#EFE6FC] text-[#CBB7EB]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Action */}
        <div className="mt-5">
          {isLocked ? (
            <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#DFD1F5] bg-[#F5EEFF] px-4 py-2.5 text-center text-xs font-bold text-[#6D4D9A]">
              <Lock className="h-4 w-4 shrink-0" />
              <span>Complete {skill.missingPrereqs.join(' & ')} to unlock</span>
            </div>
          ) : (
            <GameButton
              variant="primary"
              size="md"
              onClick={() => onPractice(skill)}
              className="w-full py-2.5 text-sm"
            >
              <Sparkles className="h-4 w-4" />
              <span>Practice Now</span>
            </GameButton>
          )}
        </div>
      </div>
    </div>
  );
}
