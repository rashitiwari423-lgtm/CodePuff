import React, { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import GameButton from '../common/GameButton';
import { TinyBunnyIcon } from '../common/GameIcon';
import { soundManager } from '../../utils/soundManager';

export default function SolutionModal({
  isOpen,
  onClose,
  onSeeItWork,
  solution,
  mode = 'pip',
}) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Simple lightweight step-by-step playback: Step 1 -> Step 2 -> Step 3
  useEffect(() => {
    if (!isOpen) return undefined;

    setActiveStepIndex(0);
    const t1 = setTimeout(() => setActiveStepIndex(1), 850);
    const t2 = setTimeout(() => setActiveStepIndex(2), 1700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const steps = solution.steps;
  const currentStep = steps[activeStepIndex] ?? steps[0];

  const handleReplay = () => {
    soundManager.play('click');
    setActiveStepIndex(0);
    setTimeout(() => setActiveStepIndex(1), 800);
    setTimeout(() => setActiveStepIndex(2), 1600);
  };

  const miniPipPositions = ['12%', '38%', '62%', '86%'];
  const pipLeft = miniPipPositions[currentStep.pipPlatform] ?? '12%';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="solution-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#332248]/45 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-lg rounded-[2rem] border-3 border-[#F3B3D2] bg-[#FFFDF9] p-6 shadow-[0_20px_50px_-10px_rgba(51,34,72,0.35)]">
        {/* Close X */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close solution"
          className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#E6D8FA] bg-[#FFF9F3] text-[#5B3E82] transition-colors hover:bg-[#FFE3F0] hover:text-[#B82D6F]"
        >
          <X className="h-4 w-4" strokeWidth={2.5} />
        </button>

        <h2
          id="solution-modal-title"
          className="font-[var(--font-display)] text-xl font-bold text-[#45315D]"
        >
          📖 Solution Guide
        </h2>

        {/* 1. Why? */}
        <div className="mt-4 rounded-2xl border-2 border-[#F4C2DA] bg-[#FFEBF3] p-3.5">
          <h3 className="font-[var(--font-display)] text-sm font-bold text-[#9A235C]">
            1. 💡 Why?
          </h3>
          <p className="mt-1 text-sm font-bold leading-relaxed text-[#45315D]">
            {solution.why}
          </p>
        </div>

        {/* 2. Solution Guide (friendly visual card for math, code block for coding levels) */}
        {mode === 'math' ? (
          <div className="mt-3 rounded-2xl border-2 border-[#E6D8FA] bg-[#FAF6FF] p-3">
            <h3 className="mb-2 font-[var(--font-display)] text-sm font-bold text-[#5B3E82]">
              2. ✨ Answer Guide
            </h3>
            <div className="space-y-1.5 text-sm font-bold">
              {solution.lines.map((line, idx) => {
                const isHighlighted = currentStep.highlightLine === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-1.5 transition-colors duration-200 ${
                      isHighlighted
                        ? 'border border-[#F4B3D1] bg-[#FFE6F1] text-[#9A235C]'
                        : 'bg-white text-[#45315D]'
                    }`}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFE5FF] text-xs font-extrabold text-[#5B3E82]">
                      {idx + 1}
                    </span>
                    <span>{line}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-3 rounded-2xl border-2 border-[#5A437C] bg-[#2F2442] p-3">
            <h3 className="mb-2 font-[var(--font-display)] text-sm font-bold text-[#F5EAFF]">
              2. 💻 Solution
            </h3>
            <div className="space-y-1 font-mono text-sm">
              {solution.lines.map((line, idx) => {
                const isHighlighted = currentStep.highlightLine === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 rounded-lg px-2.5 py-1 transition-colors duration-200 ${
                      isHighlighted
                        ? 'bg-[#EC549D]/28 text-white ring-1 ring-[#FF9DCA]/60'
                        : 'text-[#DCD0F2]'
                    }`}
                  >
                    <span className="w-4 text-right text-xs text-[#9B84BD] select-none">
                      {idx + 1}
                    </span>
                    <code>{line}</code>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. See It Work (Step 1, Step 2, Step 3 simple visual walkthrough) */}
        <div className="mt-3 rounded-2xl border-2 border-[#D7ECFC] bg-[#F2F9FF] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-[var(--font-display)] text-sm font-bold text-[#274B7A]">
              3. 🎬 See It Work
            </h3>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#B8DEF9] bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#36629B] hover:bg-[#E7F4FF]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay</span>
            </button>
          </div>

          {/* Step Selector Pills */}
          <div className="mt-2.5 flex items-center gap-2">
            {steps.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`cursor-pointer rounded-full border px-3 py-0.5 font-[var(--font-display)] text-xs font-bold transition-colors ${
                  idx === activeStepIndex
                    ? 'border-[#D13D85] bg-[#EC549D] text-white'
                    : 'border-[#C7E3FA] bg-white text-[#36629B] hover:bg-[#E7F4FF]'
                }`}
              >
                {s.label}
              </button>
            ))}
            <span className="ml-1 text-xs font-extrabold text-[#45315D]">
              {currentStep.description}
            </span>
          </div>

          {/* Mini Visual Action Strip: Pip hopping or Step-by-Step Code Execution */}
          {mode === 'code' || mode === 'debug' || mode === 'math' ? (
            <div className="mt-3 rounded-xl border border-[#C7E3FA] bg-[#FDF9FF] px-3.5 py-2.5 text-xs font-bold text-[#45315D]">
              <span className="mr-1.5 inline-block rounded-full bg-[#FFE6F1] px-2 py-0.5 text-[11px] font-extrabold text-[#B82D6F]">
                {currentStep.label}
              </span>
              <span>{currentStep.description}</span>
            </div>
          ) : (
            <div className="relative mt-3 h-16 overflow-hidden rounded-xl border border-[#C7E3FA] bg-[#FDF4FA]">
              {/* Mini Platforms */}
              <div className="absolute bottom-2 left-[6%] h-2.5 w-[14%] rounded-full border border-[#45315D] bg-[#BBE49E]" />
              <div className="absolute bottom-2 left-[31%] h-2.5 w-[14%] rounded-full border border-[#45315D] bg-[#BBE49E]" />
              <div className="absolute bottom-2 left-[55%] h-2.5 w-[14%] rounded-full border border-[#45315D] bg-[#BBE49E]" />
              <div className="absolute right-[6%] bottom-2 h-2.5 w-[16%] rounded-full border border-[#45315D] bg-[#BBE49E]">
                <span className="absolute -top-6 right-2 text-base" aria-hidden="true">
                  🚩
                </span>
              </div>

              {/* Moving Pip */}
              <div
                style={{ left: pipLeft }}
                className="absolute bottom-4 -translate-x-1/2 transition-all duration-300 ease-out"
              >
                <TinyBunnyIcon className="h-9 w-9" />
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons: See It Work on Stage + Try It Yourself (returns to editor without completing level) */}
        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          {onSeeItWork && (
            <button
              type="button"
              onClick={onSeeItWork}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#B8DEF9] bg-[#E7F4FF] px-4 py-2 font-[var(--font-display)] text-sm font-bold text-[#274B7A] shadow-xs transition-colors hover:bg-[#D7ECFC] sm:w-auto"
            >
              <span>▶ See It Work</span>
            </button>
          )}
          <GameButton
            variant="primary"
            size="md"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            <span>Try It Yourself</span>
          </GameButton>
        </div>
      </div>
    </div>
  );
}
