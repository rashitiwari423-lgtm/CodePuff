import React from 'react';

function WovenBasketSvg({ emoji, count, isAnswerShown }) {
  return (
    <div className={`relative flex flex-col items-center ${isAnswerShown ? 'animate-puff-basket-bounce' : ''}`}>
      <div className="-mb-3 z-10 flex max-w-[180px] flex-wrap items-center justify-center gap-1 rounded-2xl px-2 py-1">
        {Array.from({ length: count }, (_, idx) => (
          <span
            key={idx}
            className="animate-puff-float-slow text-2xl leading-none sm:text-3xl"
            style={{ animationDelay: `${idx * 70}ms` }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <svg viewBox="0 0 150 74" className="h-auto w-36 drop-shadow-sm sm:w-40" aria-hidden="true">
        <rect x="10" y="14" width="130" height="14" rx="7" fill="#E3AF74" stroke="#45315D" strokeWidth="2.6" />
        <path
          d="M18 28H132L120 64C118 68 114 70 109 70H41C36 70 32 68 30 64L18 28Z"
          fill="#CE9156"
          stroke="#45315D"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M26 42H124M30 55H120" stroke="#9F6A3B" strokeWidth="2" strokeLinecap="round" />
        <path d="M62 44L75 50L62 56Z" fill="#B59DF0" stroke="#45315D" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M88 44L75 50L88 56Z" fill="#B59DF0" stroke="#45315D" strokeWidth="1.8" strokeLinejoin="round" />
        <path
          d="M75 41L77.5 46.5L83 47L79 51L80 56.5L75 53.5L70 56.5L71 51L67 47L72.5 46.5Z"
          fill="#FFD66B"
          stroke="#45315D"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function AdditionActivity({
  question,
  phase = 0,
  isAnswerShown = false,
}) {
  if (question.visualType === 'subtraction') {
    const keepCount = question.totalCount - question.removeCount;
    const liveLeftCount =
      isAnswerShown || phase >= 2
        ? keepCount
        : phase >= 1
          ? Math.max(keepCount, question.totalCount - 1)
          : question.totalCount;

    return (
      <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-4 shadow-inner">
        <div className="flex flex-wrap items-center justify-center gap-2.5 py-2">
          {Array.from({ length: question.totalCount }, (_, idx) => {
            const isTakenAway = idx >= keepCount;
            const floatingAway = isTakenAway && phase >= 1;
            const gone = isTakenAway && (phase >= 2 || isAnswerShown);

            return (
              <div key={idx} className="relative flex flex-col items-center">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-3xl transition-all duration-700 ${
                    gone
                      ? '-translate-y-8 scale-50 border-dashed border-[#DFCEFA] bg-transparent opacity-20'
                      : floatingAway
                        ? '-translate-y-4 scale-95 border-[#F4C2DA] bg-[#FFF4F9] opacity-65'
                        : phase >= 2 || isAnswerShown
                          ? 'animate-puff-float-slow border-[#57C785] bg-[#ECFFF2]'
                          : 'border-[#DFCEFA] bg-[#FAF6FF]'
                  }`}
                >
                  {question.emoji}
                </span>
                {floatingAway && !gone && (
                  <span className="mt-1 text-[10px] font-extrabold text-[#B82D6F]">
                    bye!
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Subtraction Step Counter */}
        <p className="mt-2 text-center font-[var(--font-display)] text-sm font-extrabold text-[#45315D]">
          {phase === 0
            ? `Start: ${question.totalCount} → take away ${question.removeCount}`
            : phase === 1
              ? `${question.totalCount} → ${liveLeftCount} ...`
              : isAnswerShown
                ? `🎉 ${keepCount} are left! (${question.totalCount} − ${question.removeCount} = ${keepCount})`
                : `${question.totalCount} − ${question.removeCount} = ?`}
        </p>
      </div>
    );
  }

  // Mini Apple Tree Story + Basket Counter (2 -> 3 -> 4 -> 5)
  const combinedTotal = question.leftCount + question.rightCount;

  return (
    <div className="relative w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-3.5 shadow-inner">
      {/* Mini Tree Canopy Dropping Items */}
      <div className="mb-1 flex items-center justify-center gap-1 text-xs font-extrabold text-[#237443]">
        <span>🌳</span>
        <span>Dropping into Pip&apos;s basket...</span>
      </div>

      {/* Top Two Groups */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-4">
        <div
          className={`flex flex-wrap items-center justify-center gap-1 rounded-2xl border-2 border-[#F4C2DA] bg-[#FFF4F9] px-3 py-1.5 transition-all duration-500 ${
            phase >= 1 ? 'translate-y-1 scale-95 opacity-80' : 'scale-100'
          }`}
        >
          {Array.from({ length: question.leftCount }, (_, idx) => (
            <span key={idx} className="text-2xl leading-none">
              {question.emoji}
            </span>
          ))}
        </div>

        <span
          className={`font-[var(--font-display)] text-2xl font-extrabold text-[#9B7CF6] transition-transform duration-500 ${
            phase === 1 ? 'scale-125 text-[#EC549D]' : ''
          }`}
        >
          +
        </span>

        <div
          className={`flex flex-wrap items-center justify-center gap-1 rounded-2xl border-2 border-[#BBE49E] bg-[#F2FCEB] px-3 py-1.5 transition-all duration-500 ${
            phase >= 1 ? 'translate-y-1 scale-95 opacity-80' : 'scale-100'
          }`}
        >
          {Array.from({ length: question.rightCount }, (_, idx) => (
            <span key={idx} className="text-2xl leading-none">
              {question.emoji}
            </span>
          ))}
        </div>
      </div>

      <div className="my-0.5 flex items-center justify-center gap-6" aria-hidden="true">
        <span className={`text-sm font-extrabold text-[#EC549D] transition-opacity ${phase >= 1 ? 'opacity-100' : 'opacity-35'}`}>
          ↘ ✨
        </span>
        <span className={`text-sm font-extrabold text-[#EC549D] transition-opacity ${phase >= 1 ? 'opacity-100' : 'opacity-35'}`}>
          ✨ ↙
        </span>
      </div>

      {/* Combined Basket + Live Number Star Counter */}
      <div className="flex flex-wrap items-center justify-center gap-3.5">
        <div className={`transition-all duration-500 ${phase >= 2 || isAnswerShown ? 'scale-100 opacity-100' : 'scale-90 opacity-50'}`}>
          <WovenBasketSvg
            emoji={question.emoji}
            count={phase >= 2 || isAnswerShown ? combinedTotal : 0}
            isAnswerShown={isAnswerShown}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="font-[var(--font-display)] text-xl font-extrabold text-[#9B7CF6]">
            =
          </span>
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full border-3 font-[var(--font-display)] text-2xl font-extrabold shadow-sm transition-all duration-500 ${
              isAnswerShown
                ? 'animate-puff-basket-bounce scale-110 border-[#FFD66B] bg-[#FFF4C2] text-[#8A540E] shadow-[0_0_18px_rgba(255,214,107,0.65)]'
                : 'border-dashed border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
            }`}
          >
            {isAnswerShown ? question.correctAnswer : '?'}
          </div>
        </div>
      </div>

      <p className="mt-1.5 text-center font-[var(--font-display)] text-xs font-bold text-[#6D4D9A]">
        {isAnswerShown
          ? `${Array.from({ length: combinedTotal }, (_, i) => i + 1).join(' → ')} = ${combinedTotal}! 🎉`
          : phase >= 2
            ? `${question.leftCount} + ${question.rightCount} together inside the basket — count them! 🧺`
            : `Start with ${question.leftCount}... adding ${question.rightCount} more! ✨`}
      </p>
    </div>
  );
}
