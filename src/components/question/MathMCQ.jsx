import React from 'react';
import { useSound } from '../../hooks/useSound';
import { QuestionFeedback } from './QuestionFeedback';

function VisualProblemCard({ visual, accentColor, isCorrect }) {
  if (!visual) return null;

  const animClass = isCorrect ? 'animate-puff-item-pop' : '';

  if (visual.kind === 'addMissing') {
    return (
      <div className="flex flex-col items-center rounded-[1.75rem] border border-[#EDE5F8] bg-white px-5 py-5 shadow-[0_8px_22px_-8px_rgba(30,27,75,0.12)] md:py-6">
        <div className={`flex flex-wrap items-center justify-center gap-2.5 ${animClass}`}>
          {Array.from({ length: visual.leftCount }, (_, i) => (
            <span key={i} className="text-4xl leading-none select-none md:text-5xl">
              {visual.emoji}
            </span>
          ))}
          <span className="mx-1 font-[var(--font-display)] text-2xl font-extrabold text-[#94A3B8]">
            +
          </span>
          <span
            className="flex h-14 w-16 items-center justify-center rounded-2xl border-3 border-dashed font-[var(--font-display)] text-2xl font-extrabold md:h-16 md:w-20"
            style={{
              borderColor: accentColor,
              color: accentColor,
              backgroundColor: '#FFF9FC',
            }}
          >
            ?
          </span>
        </div>
        <p className="mt-4 font-[var(--font-display)] text-3xl font-extrabold tracking-wide text-[#231D3F] md:text-4xl">
          {visual.equation}
        </p>
      </div>
    );
  }

  if (visual.kind === 'addGroup') {
    return (
      <div className="flex flex-col items-center rounded-[1.75rem] border border-[#EDE5F8] bg-white px-5 py-5 shadow-[0_8px_22px_-8px_rgba(30,27,75,0.12)] md:py-6">
        <div className={`flex flex-wrap items-center justify-center gap-2 ${animClass}`}>
          {Array.from({ length: visual.leftCount }, (_, i) => (
            <span key={`l-${i}`} className="text-3xl leading-none select-none md:text-4xl">
              {visual.emoji}
            </span>
          ))}
          <span className="mx-1.5 font-[var(--font-display)] text-2xl font-extrabold text-[#94A3B8]">
            +
          </span>
          {Array.from({ length: visual.rightCount }, (_, i) => (
            <span key={`r-${i}`} className="text-3xl leading-none select-none md:text-4xl">
              {visual.emoji}
            </span>
          ))}
        </div>
        <p className="mt-4 font-[var(--font-display)] text-3xl font-extrabold tracking-wide text-[#231D3F] md:text-4xl">
          {visual.equation}
        </p>
      </div>
    );
  }

  if (visual.kind === 'subtract') {
    const keepCount = Math.max(0, visual.totalCount - visual.removeCount);
    return (
      <div className="flex flex-col items-center rounded-[1.75rem] border border-[#EDE5F8] bg-white px-5 py-5 shadow-[0_8px_22px_-8px_rgba(30,27,75,0.12)] md:py-6">
        <div className={`flex flex-wrap items-center justify-center gap-2 ${animClass}`}>
          {Array.from({ length: visual.totalCount }, (_, i) => {
            const removed = i >= keepCount;
            return (
              <span
                key={i}
                className={`text-3xl leading-none transition-opacity select-none md:text-4xl ${
                  removed ? 'opacity-30 line-through' : 'opacity-100'
                }`}
              >
                {visual.emoji}
              </span>
            );
          })}
        </div>
        <p className="mt-4 font-[var(--font-display)] text-3xl font-extrabold tracking-wide text-[#231D3F] md:text-4xl">
          {visual.equation}
        </p>
      </div>
    );
  }

  if (visual.kind === 'countGrid') {
    return (
      <div className="flex flex-col items-center rounded-[1.75rem] border border-[#EDE5F8] bg-white px-5 py-5 shadow-[0_8px_22px_-8px_rgba(30,27,75,0.12)] md:py-6">
        <div className={`flex flex-wrap items-center justify-center gap-3 ${animClass}`}>
          {Array.from({ length: visual.count }, (_, i) => (
            <span key={i} className="text-4xl leading-none select-none md:text-5xl">
              {visual.emoji}
            </span>
          ))}
        </div>
        <p className="mt-4 font-[var(--font-display)] text-2xl font-extrabold text-[#231D3F] md:text-3xl">
          {visual.equation}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center rounded-[1.75rem] border border-[#EDE5F8] bg-white px-5 py-5 shadow-[0_8px_22px_-8px_rgba(30,27,75,0.12)]">
      <div className={`flex flex-wrap items-center justify-center gap-2.5 text-3xl font-extrabold text-[#231D3F] ${animClass}`}>
        {(visual.items || []).map((item, i) => (
          <span key={i} className="rounded-xl bg-[#F5EEFF] px-3.5 py-1.5">
            {item}
          </span>
        ))}
      </div>
      <p className="mt-3 font-[var(--font-display)] text-2xl font-extrabold text-[#231D3F]">
        {visual.equation}
      </p>
    </div>
  );
}

/**
 * Math / Themed Multiple Choice Activity (PDF Pages 3 & 7 + Phase 4 Desktop layout).
 */
export default function MathMCQ({
  question,
  selectedAnswer,
  roundState,
  buddyName,
  accentColor = '#EC4899',
  optionBorder = '#DDD1F5',
  checkBtnColor = '#1FB954',
  onSelectAnswer,
  onSubmit,
}) {
  const { playSound } = useSound();

  return (
    <div className="flex flex-col gap-4">
      <VisualProblemCard
        visual={question.visual}
        accentColor={accentColor}
        isCorrect={roundState === 'correct'}
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {question.options.map((opt) => {
          const isSelected = String(selectedAnswer) === String(opt);
          const isRightShown =
            roundState === 'correct' && String(opt) === String(question.answer);
          const isWrongSelected = roundState === 'oops' && isSelected;

          return (
            <button
              key={String(opt)}
              type="button"
              onClick={() => {
                playSound('click');
                onSelectAnswer(opt);
              }}
              aria-pressed={isSelected}
              className={`flex min-h-[72px] cursor-pointer items-center justify-center rounded-3xl border-3 bg-white font-[var(--font-display)] text-3xl font-extrabold text-[#231D3F] shadow-xs transition-all duration-150 active:scale-96 ${
                isRightShown
                  ? 'animate-puff-item-pop scale-[1.03] border-[#1FB954] bg-[#ECFDF5] text-[#15803D]'
                  : isWrongSelected
                    ? 'animate-puff-gentle-wiggle border-[#F43F5E] bg-[#FFF1F2] text-[#BE123C]'
                    : isSelected
                      ? 'scale-[1.03] ring-4 ring-[#EC4899]/20'
                      : 'hover:-translate-y-0.5'
              }`}
              style={
                !isRightShown && !isWrongSelected
                  ? {
                      borderColor: isSelected ? accentColor : optionBorder,
                    }
                  : undefined
              }
            >
              {opt}
            </button>
          );
        })}
      </div>

      <QuestionFeedback
        status={roundState}
        buddyName={buddyName}
        activityType="mathMCQ"
      />

      <button
        type="button"
        disabled={selectedAnswer === null}
        onClick={onSubmit}
        style={{ backgroundColor: checkBtnColor }}
        className="min-h-[56px] w-full cursor-pointer rounded-full px-6 py-3.5 font-[var(--font-display)] text-lg font-extrabold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(31,185,84,0.45)] transition-transform hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {roundState === 'correct' ? 'CONTINUE' : 'CHECK'}
      </button>
    </div>
  );
}
