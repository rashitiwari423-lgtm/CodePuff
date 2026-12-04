import React from 'react';
import { Check } from 'lucide-react';

/**
 * Reusable dark-cave phase progress bar along the bottom of the Boss Arena:
 * Phase X / 5   1 — 2 — 3 — 4 — 5
 */
export default function BossPhaseProgress({
  totalPhases = 5,
  currentPhase = 1,
  completedPhases = [],
  defeated = false,
}) {
  const completedSet = new Set(completedPhases);
  const steps = Array.from({ length: totalPhases }, (_, i) => i + 1);

  return (
    <div
      aria-label="Boss battle progress"
      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#7253A8]/70 bg-[#23143C]/88 px-4 py-2 text-white shadow-sm backdrop-blur-xs sm:justify-center sm:gap-4"
    >
      <span className="font-[var(--font-display)] text-xs font-extrabold tracking-wide text-[#DFD0FA]">
        Phase {Math.min(currentPhase, totalPhases)} / {totalPhases}
      </span>

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {steps.map((num, idx) => {
          const isDone = defeated || completedSet.has(num) || num < currentPhase;
          const isCurrent = !defeated && num === currentPhase;

          return (
            <React.Fragment key={num}>
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 font-[var(--font-display)] text-xs font-extrabold transition-all sm:h-8 sm:w-8 sm:text-sm ${
                  isDone
                    ? 'border-[#6EE7B7] bg-[#1F4E3E] text-[#86EFAC]'
                    : isCurrent
                      ? 'border-white bg-gradient-to-b from-[#FF84BF] to-[#EC549D] text-white shadow-[0_0_14px_rgba(236,84,157,0.85)]'
                      : 'border-[#684B9C] bg-[#362259] text-[#BBA4E3]'
                }`}
                aria-current={isCurrent ? 'step' : undefined}
                title={`Phase ${num}`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : num}
              </div>

              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`h-0.5 w-4 rounded-full sm:w-7 ${
                    isDone ? 'bg-[#6EE7B7]' : 'bg-[#5B3E8E]'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
