import React from 'react';
import { ArrowLeft, Heart, X } from 'lucide-react';

/**
 * Shared top bar for Question / Activity screens:
 * - Close / Back arrow returning cleanly to the unit map
 * - Dynamic percentage progress bar
 * - Contextual status pill (Hearts, Level badge, or Step ratio)
 */
export default function QuestionHeader({
  questionIdx,
  totalQuestions,
  isCompletedCurrent = false,
  hearts = 5,
  activityType = 'mathMCQ',
  levelLabel,
  onClose,
  isDarkTheme = false,
}) {
  const safeTotal = Math.max(1, totalQuestions || 1);
  const progressPct = Math.max(
    14,
    Math.round(((questionIdx + (isCompletedCurrent ? 1 : 0)) / safeTotal) * 100)
  );

  return (
    <header className="flex items-center gap-3">
      <button
        type="button"
        onClick={onClose}
        aria-label="Back to lesson map"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#231D3F] shadow-xs transition-transform hover:scale-105 active:scale-95"
      >
        {activityType === 'visualReasoning' ? (
          <ArrowLeft className="h-5 w-5" strokeWidth={2.6} />
        ) : (
          <X className="h-5 w-5" strokeWidth={2.6} />
        )}
      </button>

      <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-white/85 shadow-inner">
        <div
          className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {activityType === 'pathCoding' && levelLabel ? (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/92 px-3 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#15803D] shadow-xs tabular-nums">
          <Heart className="h-4 w-4 fill-[#F43F5E] text-[#F43F5E]" />
          <span>{hearts}</span>
        </span>
      ) : (
        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-xs tabular-nums"
          style={isDarkTheme ? { backgroundColor: '#FFFFFF' } : undefined}
        >
          <Heart className="h-4 w-4 fill-[#F43F5E] text-[#F43F5E]" />
          <span>{hearts}</span>
        </span>
      )}
    </header>
  );
}
