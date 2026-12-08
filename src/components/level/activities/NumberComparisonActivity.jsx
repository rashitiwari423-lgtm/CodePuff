import React from 'react';
import { soundManager } from '../../../utils/soundManager';

function InteractiveBasketChest({
  count,
  itemsVisible,
  emoji,
  isWinnerHighlighted,
  isAnswerShown,
  onSelect,
}) {
  return (
    <button
      type="button"
      disabled={isAnswerShown}
      onClick={() => {
        soundManager.play('click');
        onSelect?.(String(count));
      }}
      aria-label={`Choose group with ${count}`}
      className={`group relative flex cursor-pointer flex-col items-center rounded-3xl border-2 px-3 pt-4 pb-3 transition-all duration-300 disabled:cursor-default ${
        isAnswerShown && isWinnerHighlighted
          ? 'animate-puff-basket-bounce border-[#FFD66B] bg-[#FFFDF0]/96 shadow-[0_0_24px_rgba(255,214,107,0.65)]'
          : isWinnerHighlighted
            ? 'border-[#FFD66B] bg-[#FFFDF0]/92 shadow-[0_0_18px_rgba(255,214,107,0.45)]'
            : 'border-[#E6D8FA]/85 bg-[#FFFDF9]/90 shadow-xs hover:-translate-y-1 hover:border-[#EC549D]'
      }`}
    >
      {isAnswerShown && isWinnerHighlighted && (
        <>
          <span
            aria-hidden="true"
            className="animate-puff-sparkle-pop absolute -top-3 right-2 text-lg"
          >
            ✨
          </span>
          <span
            aria-hidden="true"
            className="animate-puff-sparkle-pop absolute -top-3 left-2 text-base"
          >
            ⭐
          </span>
        </>
      )}

      {/* Bouncing Items in Basket */}
      <div className="z-10 -mb-2.5 flex min-h-[72px] max-w-[148px] flex-wrap items-center justify-center gap-1 px-1">
        {Array.from({ length: count }, (_, idx) => {
          const visible = idx < itemsVisible || isAnswerShown;
          return (
            <span
              key={idx}
              className={`text-2xl leading-none transition-all duration-300 sm:text-[1.7rem] ${
                visible
                  ? isWinnerHighlighted && isAnswerShown
                    ? 'animate-puff-float scale-110 opacity-100'
                    : 'scale-100 opacity-100'
                  : 'scale-50 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 45}ms` }}
            >
              {emoji}
            </span>
          );
        })}
      </div>

      {/* Woven Basket + Wooden Tree Stump with Number Placard */}
      <div className="relative flex flex-col items-center">
        <svg viewBox="0 0 130 56" className="h-auto w-28 sm:w-32" aria-hidden="true">
          <rect x="8" y="2" width="114" height="9" rx="4.5" fill="#E3AF74" stroke="#45315D" strokeWidth="2.2" />
          <path
            d="M14 11H116L107 32C105 36 101 38 96 38H34C29 38 25 36 23 32L14 11Z"
            fill="#CE9156"
            stroke="#45315D"
            strokeWidth="2.2"
          />
          <path d="M22 23H108" stroke="#9F6A3B" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M28 38H102L108 54H22L28 38Z"
            fill="#B78459"
            stroke="#45315D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>

        <span className="-mt-6 z-20 inline-flex min-w-10 items-center justify-center rounded-xl border-2 border-[#C7A17A] bg-[#FFFDF9] px-3 py-0.5 font-[var(--font-display)] text-lg font-extrabold text-[#45315D] shadow-2xs">
          {isAnswerShown ? count : Math.min(itemsVisible, count)}
        </span>
      </div>
    </button>
  );
}

export default function NumberComparisonActivity({
  question,
  revealedCount = 0,
  showHint = false,
  isAnswerShown = false,
  onSelectOption,
}) {
  if (question.visualType === 'sequence') {
    return (
      <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-3 py-5 shadow-inner">
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5">
          {question.sequence.map((item, idx) => {
            const visible = idx < revealedCount || isAnswerShown;
            const isMissing = item === '?';
            return (
              <div
                key={idx}
                className={`relative flex h-16 w-16 items-center justify-center rounded-full border-3 font-[var(--font-display)] text-2xl font-extrabold shadow-sm transition-all duration-300 sm:h-18 sm:w-18 ${
                  visible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                } ${
                  isMissing
                    ? isAnswerShown
                      ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
                      : 'animate-puff-twinkle border-dashed border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
                    : 'border-[#CFE7FB] bg-[#EFF8FF] text-[#45315D]'
                }`}
              >
                {isMissing && isAnswerShown ? question.correctAnswer : item}
                {isMissing && isAnswerShown && (
                  <span aria-hidden="true" className="animate-puff-sparkle-pop absolute -top-2 -right-2 text-base">
                    ✨
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-center font-[var(--font-display)] text-xs font-bold text-[#6D4D9A]">
          {isAnswerShown
            ? `🌟 Yes! ${question.correctAnswer} fits right in order!`
            : 'Follow the number clouds in order! ☁️'}
        </p>
      </div>
    );
  }

  const maxVal = Math.max(question.leftNumber, question.rightNumber);
  const minVal = Math.min(question.leftNumber, question.rightNumber);
  const emoji = question.itemEmoji || '🍎';

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {[question.leftNumber, question.rightNumber].map((num, sideIdx) => {
          const isWinner = num === maxVal;
          const isWinnerHighlighted = (isAnswerShown || showHint) && isWinner;

          return (
            <InteractiveBasketChest
              key={sideIdx}
              count={num}
              itemsVisible={revealedCount}
              emoji={emoji}
              isWinnerHighlighted={isWinnerHighlighted}
              isAnswerShown={isAnswerShown}
              onSelect={onSelectOption}
            />
          );
        })}
      </div>

      {/* Educational teaching takeaway when answered */}
      <p className="mt-2.5 text-center font-[var(--font-display)] text-xs font-bold text-[#5B3E82]">
        {isAnswerShown
          ? `${Array.from({ length: maxVal }, (_, i) => i + 1).join('... ')} → ${maxVal} is bigger than ${minVal}! 🎉`
          : 'Tap a basket or pick the bigger number! ✨'}
      </p>
    </div>
  );
}
