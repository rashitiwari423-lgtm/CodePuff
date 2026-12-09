import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Play, RotateCcw } from 'lucide-react';
import { BuddyPortrait } from '../characters/BuddyCharacter';
import { QuestionFeedback } from './QuestionFeedback';

const ARROW_META = {
  up: { symbol: '↑', bg: '#2563EB', label: 'Up' },
  right: { symbol: '→', bg: '#F59E0B', label: 'Right' },
  down: { symbol: '↓', bg: '#9333EA', label: 'Down' },
  left: { symbol: '←', bg: '#0D9488', label: 'Left' },
};

/**
 * Coding / Path Movement Activity (PDF Page 4 + Phase 4 Desktop layout).
 * Supports step-by-step animated buddy movement across the meadow grid, MY CODE tray,
 * directional controls, and gentle failure guidance.
 */
export default function PathCoding({
  question,
  roundState,
  buddyId,
  buddyName = 'Pip',
  pipPos,
  pathSteps,
  isPathRunning,
  wrongFeedbackMessage,
  onAddArrow,
  onUndoArrow,
  onResetPath,
  onRunPath,
}) {
  const { rows, cols, goal, obstacles = [] } = question.grid;
  const maxSteps = question.maxSteps || 4;

  return (
    <div className="flex flex-col gap-3.5">
      {/* Grid Board + Side MY CODE Dock matching attached design */}
      <div className="grid grid-cols-12 items-stretch gap-3">
        {/* Meadow / Space Grid */}
        <div className="col-span-9 rounded-[1.75rem] border border-[#D8F3E2] bg-white p-3 shadow-[0_8px_22px_-8px_rgba(30,27,75,0.12)] sm:p-4">
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: rows * cols }, (_, cellIdx) => {
              const r = Math.floor(cellIdx / cols);
              const c = cellIdx % cols;
              const isBuddy = pipPos.r === r && pipPos.c === c;
              const isGoal = goal.r === r && goal.c === c;
              const isObstacle = obstacles.some((o) => o.r === r && o.c === c);

              return (
                <div
                  key={`${r}-${c}`}
                  className={`flex aspect-square max-h-[86px] items-center justify-center rounded-2xl transition-all duration-200 ${
                    isBuddy && roundState === 'correct'
                      ? 'animate-puff-item-pop bg-[#DCFCE7] ring-3 ring-[#22C55E]'
                      : 'bg-[#7CE08A]/55 shadow-inner'
                  }`}
                >
                  {isBuddy ? (
                    <BuddyPortrait
                      buddyId={buddyId}
                      mood={
                        roundState === 'correct'
                          ? 'happy'
                          : roundState === 'oops'
                            ? 'sad'
                            : 'normal'
                      }
                      className="h-12 w-12 rounded-xl border-2 border-white shadow-sm md:h-14 md:w-14"
                    />
                  ) : isGoal ? (
                    <span className="animate-puff-float-slow text-4xl leading-none text-[#F59E0B] drop-shadow-xs select-none">
                      ⭐
                    </span>
                  ) : isObstacle ? (
                    <svg viewBox="0 0 60 40" className="h-8 w-10" aria-label="Rock obstacle">
                      <polygon points="10,36 20,10 42,10 52,36" fill="#94A3B8" />
                    </svg>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Vertical MY CODE Sequence Tray */}
        <div className="col-span-3 flex flex-col items-center justify-between rounded-[1.5rem] bg-[#7C3AED] p-2.5 text-white shadow-sm">
          <span className="text-center font-[var(--font-display)] text-[11px] font-extrabold leading-tight tracking-wide uppercase">
            MY CODE
          </span>

          <div className="my-2 flex w-full flex-1 flex-col items-center justify-center gap-1.5">
            {Array.from({ length: maxSteps }, (_, slotIdx) => {
              const step = pathSteps[slotIdx];
              const meta = step ? ARROW_META[step] : null;
              return (
                <div
                  key={slotIdx}
                  className="flex h-9 w-full items-center justify-center rounded-xl border-2 border-dashed border-white/35 bg-white/15 font-[var(--font-display)] text-lg font-extrabold text-white"
                  style={
                    meta
                      ? {
                          backgroundColor: meta.bg,
                          borderStyle: 'solid',
                          borderColor: '#FFFFFF',
                        }
                      : undefined
                  }
                >
                  {meta ? meta.symbol : ''}
                </div>
              );
            })}
          </div>

          {pathSteps.length > 0 && !isPathRunning && roundState !== 'correct' && (
            <button
              type="button"
              onClick={onResetPath}
              className="w-full cursor-pointer rounded-lg bg-white/20 py-1 text-[10px] font-extrabold tracking-wide uppercase hover:bg-white/30"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Large Directional Command Buttons + Undo */}
      <div className="grid grid-cols-5 gap-2">
        {[
          { dir: 'left', Icon: ArrowLeft, bg: '#0D9488', label: 'Left' },
          { dir: 'up', Icon: ArrowUp, bg: '#2563EB', label: 'Up' },
          { dir: 'right', Icon: ArrowRight, bg: '#F59E0B', label: 'Right' },
          { dir: 'down', Icon: ArrowDown, bg: '#9333EA', label: 'Down' },
        ].map(({ dir, Icon, bg, label }) => (
          <button
            key={dir}
            type="button"
            disabled={isPathRunning || roundState === 'correct'}
            aria-label={`Step ${label}`}
            onClick={() => onAddArrow(dir)}
            style={{ backgroundColor: bg }}
            className="flex h-14 cursor-pointer items-center justify-center rounded-2xl text-white shadow-sm transition-transform hover:brightness-105 active:scale-95 disabled:opacity-55"
          >
            <Icon className="h-7 w-7" strokeWidth={3} />
          </button>
        ))}

        <button
          type="button"
          disabled={isPathRunning || roundState === 'correct'}
          aria-label="Undo last step"
          onClick={onUndoArrow}
          className="flex h-14 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#D8F3E2] bg-white text-[#15803D] shadow-xs transition-transform active:scale-95 disabled:opacity-55"
        >
          <RotateCcw className="h-6 w-6" strokeWidth={2.6} />
        </button>
      </div>

      <QuestionFeedback
        status={roundState}
        buddyName={buddyName}
        activityType="pathCoding"
        message={roundState === 'oops' ? wrongFeedbackMessage : undefined}
      />

      <button
        type="button"
        disabled={isPathRunning}
        onClick={onRunPath}
        className="flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EC4899] px-6 py-3.5 font-[var(--font-display)] text-lg font-extrabold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(236,72,153,0.48)] transition-transform hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
      >
        <Play className="h-5 w-5 fill-white" />
        <span>
          {roundState === 'correct'
            ? 'CONTINUE'
            : isPathRunning
              ? 'MOVING...'
              : `GO, ${buddyName.toUpperCase()}!`}
        </span>
      </button>
    </div>
  );
}
