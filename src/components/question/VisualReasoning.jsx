import React from 'react';
import { useSound } from '../../hooks/useSound';
import { QuestionFeedback } from './QuestionFeedback';

function ShapeTileGraphic({ option }) {
  if (option.kind === 'emoji') {
    return <span className="text-6xl leading-none select-none md:text-7xl">{option.emoji}</span>;
  }
  if (option.kind === 'text') {
    return (
      <span
        className="font-[var(--font-display)] text-5xl font-extrabold select-none md:text-6xl"
        style={{ color: option.color || '#231D3F' }}
      >
        {option.text}
      </span>
    );
  }
  const color = option.color || '#EC4899';
  switch (option.shape) {
    case 'triangle':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 md:h-24 md:w-24" aria-hidden="true">
          <polygon points="50,14 88,84 12,84" fill={color} />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 md:h-24 md:w-24" aria-hidden="true">
          <rect x="18" y="18" width="64" height="64" rx="10" fill={color} />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 md:h-24 md:w-24" aria-hidden="true">
          <polygon
            points="50,12 61,37 88,39 67,57 73,84 50,70 27,84 33,57 12,39 39,37"
            fill={color}
          />
        </svg>
      );
    case 'circle':
    default:
      return (
        <svg viewBox="0 0 100 100" className="h-20 w-20 md:h-24 md:w-24" aria-hidden="true">
          <circle cx="50" cy="50" r="36" fill={color} />
        </svg>
      );
  }
}

/**
 * Visual Reasoning / Odd-One-Out Activity (PDF Page 9 + Phase 4 layout).
 */
export default function VisualReasoning({
  question,
  selectedAnswer,
  roundState,
  buddyName,
  optionBorder = '#CBD5F5',
  checkBtnColor = '#2563EB',
  onSelectAnswer,
  onSubmit,
}) {
  const { playSound } = useSound();

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-4">
        {question.options.map((opt) => {
          const isSelected = String(selectedAnswer) === String(opt.id);
          const isRightShown =
            roundState === 'correct' && String(opt.id) === String(question.answer);
          const isWrongSelected = roundState === 'oops' && isSelected;

          return (
            <button
              key={opt.id}
              type="button"
              aria-label={opt.label || opt.id}
              aria-pressed={isSelected}
              onClick={() => {
                playSound('click');
                onSelectAnswer(opt.id);
              }}
              className={`flex aspect-square max-h-[168px] w-full cursor-pointer items-center justify-center rounded-[1.75rem] border-3 bg-white p-4 shadow-[0_6px_16px_-6px_rgba(30,27,75,0.12)] transition-all duration-150 active:scale-95 ${
                isRightShown
                  ? 'animate-puff-item-pop scale-[1.03] border-[#1FB954] bg-[#ECFDF5]'
                  : isWrongSelected
                    ? 'animate-puff-gentle-wiggle border-[#F43F5E] bg-[#FFF1F2]'
                    : isSelected
                      ? 'scale-[1.03] ring-4 ring-[#2563EB]/25'
                      : 'hover:-translate-y-0.5'
              }`}
              style={
                !isRightShown && !isWrongSelected
                  ? { borderColor: isSelected ? '#2563EB' : optionBorder }
                  : undefined
              }
            >
              <ShapeTileGraphic option={opt} />
            </button>
          );
        })}
      </div>

      <QuestionFeedback
        status={roundState}
        buddyName={buddyName}
        activityType="visualReasoning"
      />

      <button
        type="button"
        disabled={selectedAnswer === null}
        onClick={onSubmit}
        style={{ backgroundColor: checkBtnColor }}
        className="min-h-[56px] w-full cursor-pointer rounded-full px-6 py-3.5 font-[var(--font-display)] text-lg font-extrabold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.42)] transition-transform hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {roundState === 'correct' ? 'CONTINUE' : 'CHECK'}
      </button>
    </div>
  );
}
