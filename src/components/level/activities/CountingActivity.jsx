import React from 'react';

export default function CountingActivity({
  question,
  revealedCount = 0,
  activeHighlight = -1,
  isAnswerShown = false,
}) {
  const total = question.count || 1;

  return (
    <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
        {Array.from({ length: total }, (_, idx) => {
          const visible = idx < revealedCount || isAnswerShown;
          const isCountingNow = !isAnswerShown && idx === activeHighlight;
          const isPast = idx < revealedCount;

          return (
            <div
              key={idx}
              className={`relative flex flex-col items-center transition-all duration-300 ${
                visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              }`}
            >
              {/* Number Speech Bubble sequentially above item */}
              <span
                className={`mb-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full border px-1.5 font-[var(--font-display)] text-xs font-extrabold transition-all duration-300 ${
                  isCountingNow
                    ? 'scale-115 border-[#EC549D] bg-[#FFE3F0] text-[#B82D6F] shadow-xs'
                    : isPast || isAnswerShown
                      ? 'border-[#DFCEFA] bg-[#F3E9FF] text-[#5B3E82]'
                      : 'border-transparent bg-transparent text-transparent'
                }`}
              >
                {idx + 1}
              </span>

              {/* Object Tile */}
              <div
                className={`relative flex h-13 w-13 items-center justify-center rounded-2xl border-2 text-3xl shadow-xs transition-all duration-300 sm:h-14 sm:w-14 ${
                  isAnswerShown
                    ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2]'
                    : isCountingNow
                      ? '-translate-y-1.5 scale-110 border-[#FFD66B] bg-[#FFFDF0] shadow-[0_0_16px_rgba(255,214,107,0.6)]'
                      : 'animate-puff-float-slow border-[#F4C2DA] bg-[#FFF4F9]'
                }`}
                style={{ animationDelay: `${idx * 90}ms` }}
              >
                {question.emoji}

                {(isCountingNow || isAnswerShown) && (
                  <span
                    aria-hidden="true"
                    className="animate-puff-twinkle pointer-events-none absolute -top-2 -right-2 text-xs"
                  >
                    ✨
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3.5 text-center font-[var(--font-display)] text-sm font-bold text-[#5B3E82]">
        {isAnswerShown
          ? `🎉 Yay! There are ${question.correctAnswer} ${question.itemName}!`
          : revealedCount < total
            ? `Counting ${question.itemName}: ${revealedCount}... ✨`
            : `Total counted: ${total} — tap the matching number!`}
      </p>
    </div>
  );
}
