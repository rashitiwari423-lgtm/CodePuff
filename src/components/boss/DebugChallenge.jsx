import React from 'react';
import { Code2, Play } from 'lucide-react';
import GameButton from '../common/GameButton';
import { HeartIcon, TinyBunnyIcon } from '../common/GameIcon';
import CodeEditor from './CodeEditor';
import HintButton from './HintButton';
import HintPanel from './HintPanel';
import { SolutionToggleButton } from './SolutionPanel';

export default function DebugChallenge({
  phase,
  totalPhases = 5,
  code,
  onChange,
  onRunCode,
  onToggleHint,
  onOpenSolution,
  showHint = false,
  status = 'idle', // 'idle' | 'hit' | 'error'
  feedbackMessage = '',
  hearts = 5,
  maxHearts = 5,
  nextHeartRefillLabel = '',
  onOpenZeroHeartsModal,
}) {
  const outOfHearts = hearts <= 0;

  return (
    <section
      aria-label="Debug the Code challenge"
      className="flex h-full flex-col justify-between gap-4 rounded-[2rem] border-3 border-[#DFCEFA] bg-[#FFFDF9] p-5 shadow-[0_18px_40px_-10px_rgba(32,16,64,0.45)] md:p-6"
    >
      <div className="space-y-3.5">
        {/* Top Header: </> Debug the Code! + Phase X / 5 Badge */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#DFCEFA] bg-[#F3E9FF] text-[#6D4D9A]">
              <Code2 className="h-5 w-5" />
            </span>
            <h2 className="font-[var(--font-display)] text-xl font-extrabold text-[#45315D]">
              {phase.panelTitle || 'Debug the Code!'}
            </h2>
          </div>

          <span className="rounded-full border border-[#DFCEFA] bg-[#F6F1FF] px-3.5 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82]">
            Phase {phase.number} / {totalPhases}
          </span>
        </div>

        {/* Question Prompt Card */}
        <div className="rounded-2xl border-2 border-[#F4DFC8] bg-[#FFF7EC] p-4">
          <p className="text-[10px] font-extrabold tracking-wider uppercase text-[#8A619B]">
            {phase.label}
          </p>
          <p className="mt-0.5 text-sm font-bold leading-relaxed text-[#45315D]">
            {phase.description}
          </p>
        </div>

        {/* Dark Syntax-Highlighted Java Editor with Bug Highlight */}
        <CodeEditor
          code={code}
          onChange={onChange}
          bugToken={phase.bugToken}
          languageLabel="java"
        />

        {/* Conceptual Clue (never spoils solution) */}
        <HintPanel hint={phase.hint} visible={showHint && status !== 'hit'} />

        {/* Phase Hit Success Feedback */}
        {status === 'hit' && (
          <div className="rounded-2xl border-2 border-[#8ADBA3] bg-[#ECFFF2] px-4 py-2.5 text-sm font-extrabold text-[#1E6B3E]">
            ✨ CODE SPELL! Direct Hit! Moving to next phase...
          </div>
        )}

        {/* Rest Notice when Out of Hearts */}
        {outOfHearts && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#E6D8FA] bg-[#F8F1FF] px-4 py-2.5 text-xs font-extrabold text-[#5B3E82]">
            <span>
              🐰 Pip needs a tiny break — Refill in{' '}
              <span className="tabular-nums text-[#B82D6F]">
                {nextHeartRefillLabel || '30:00'}
              </span>
            </span>
            {onOpenZeroHeartsModal && (
              <button
                type="button"
                onClick={onOpenZeroHeartsModal}
                className="cursor-pointer rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-2.5 py-0.5 text-[11px] font-extrabold text-[#B82D6F]"
              >
                Options
              </button>
            )}
          </div>
        )}
      </div>

      {/* Controls Row + Friendly Heart Reaction Bar */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <HintButton active={showHint} onClick={onToggleHint} />
            <SolutionToggleButton onOpen={onOpenSolution} />
          </div>

          <GameButton
            variant="primary"
            size="md"
            silent
            onClick={onRunCode}
            disabled={status === 'hit' || outOfHearts}
            className="px-6 py-2.5 text-base"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>
              {status === 'hit'
                ? 'Striking...'
                : outOfHearts
                  ? 'Resting (0 ❤️)'
                  : 'Run Code'}
            </span>
          </GameButton>
        </div>

        {/* Friendly Error Reaction Strip matching reference */}
        {status === 'error' && feedbackMessage && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#F4C2DA] bg-[#FFF2F8] px-3.5 py-2.5 text-xs font-extrabold text-[#A82764]">
            <div className="flex items-center gap-2">
              <TinyBunnyIcon className="h-6 w-6 shrink-0" />
              <span>{feedbackMessage}</span>
            </div>

            <div className="flex items-center gap-1" aria-label={`${hearts} of ${maxHearts} hearts`}>
              {Array.from({ length: maxHearts }, (_, idx) => (
                <HeartIcon
                  key={idx}
                  className={`h-4 w-4 ${idx < hearts ? '' : 'opacity-25 grayscale'}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
