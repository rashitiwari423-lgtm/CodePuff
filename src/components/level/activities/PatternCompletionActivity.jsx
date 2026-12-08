import React from 'react';

export default function PatternCompletionActivity({
  question,
  revealedCount = 0,
  phase = 0,
  showHint = false,
  isAnswerShown = false,
}) {
  if (question.visualType === 'money') {
    const totalCoins = (question.coins || []).reduce((a, b) => a + b, 0);
    return (
      <div className="flex w-full flex-col items-center rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-4 shadow-inner">
        {/* Tiny WonderPuff Bakery Shop Sign */}
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#F4C2DA] bg-[#FFF4F9] px-3 py-0.5 text-[11px] font-extrabold text-[#B82D6F]">
          <span>🏪 WonderPuff Cupcake Shop</span>
          <span>🧁</span>
        </div>

        <div className="flex items-center justify-center gap-3 py-1">
          {question.coins.map((amt, idx) => (
            <div
              key={idx}
              className={`flex h-14 w-14 items-center justify-center rounded-full border-3 border-[#C8841B] bg-gradient-to-b from-[#FFE68A] to-[#FFD66B] font-[var(--font-display)] text-lg font-extrabold text-[#7A4E10] shadow-sm transition-all duration-700 ${
                phase >= 1 && idx === 1 ? 'translate-x-4 scale-105' : ''
              } ${phase >= 1 && idx === 0 ? 'translate-x-5' : ''}`}
            >
              ₹{amt}
            </div>
          ))}
          <span className="font-[var(--font-display)] text-xl font-extrabold text-[#9B7CF6]">
            →
          </span>
          <div
            className={`relative flex h-17 w-20 flex-col items-center justify-center rounded-2xl border-2 transition-all duration-500 ${
              isAnswerShown
                ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2]'
                : showHint
                  ? 'border-[#FFD66B] bg-[#FFFDF0]'
                  : 'border-[#F4C2DA] bg-[#FFF3F9]'
            }`}
          >
            <span className="text-2xl leading-none">{isAnswerShown ? '🧁' : '👛'}</span>
            <span className="font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82]">
              {isAnswerShown ? `₹${totalCoins} Paid!` : '?'}
            </span>
          </div>
        </div>

        <div className="mt-2.5 rounded-full border border-[#F2D99A] bg-[#FFF9E6] px-4 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#8A540E]">
          {isAnswerShown
            ? `🎉 Pip bought a cupcake for ${question.correctAnswer}! 🧁`
            : `₹${question.coins[0]} + ₹${question.coins[1]} = ?`}
        </div>
      </div>
    );
  }

  if (question.visualType === 'clock') {
    return (
      <div className="flex w-full flex-col items-center rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-3.5 shadow-inner">
        {/* 4-Stage Sky Timeline (Morning -> Afternoon -> Evening -> Night) */}
        <div className="mb-2 flex w-full max-w-[300px] items-center justify-between gap-1 rounded-full border border-[#CFE7FB] bg-gradient-to-r from-[#FFF7DB] via-[#E5F4FF] to-[#E6DAFA] px-3 py-1 text-[10px] font-extrabold text-[#45315D]">
          <span className="opacity-70">🌅 Morning</span>
          <span className="rounded-full bg-[#FFE68A] px-2 py-0.5 text-[#8A540E] shadow-2xs">
            ☀️ Afternoon
          </span>
          <span className="opacity-70">🌆 Eve</span>
          <span className="opacity-70">🌙 Night</span>
        </div>

        <svg viewBox="0 0 120 120" className="h-26 w-26 drop-shadow-xs" aria-label="Analog clock">
          <circle cx="60" cy="60" r="52" fill="#FFFDF9" stroke="#45315D" strokeWidth="4" />
          <circle cx="60" cy="60" r="46" fill="#FAF6FF" />
          <text x="60" y="24" textAnchor="middle" fill="#45315D" fontSize="11" fontWeight="800">12</text>
          <text x="98" y="64" textAnchor="middle" fill="#45315D" fontSize="11" fontWeight="800">3</text>
          <text x="60" y="103" textAnchor="middle" fill="#45315D" fontSize="11" fontWeight="800">6</text>
          <text x="22" y="64" textAnchor="middle" fill="#45315D" fontSize="11" fontWeight="800">9</text>
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="27"
            stroke="#5B3E82"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{
              transformOrigin: '60px 60px',
              transform: `rotate(${phase >= 1 ? 0 : -45}deg)`,
              transition: 'transform 700ms ease-out',
            }}
          />
          <line
            x1="60"
            y1="60"
            x2="60"
            y2="37"
            stroke={showHint ? '#FFD66B' : '#EC549D'}
            strokeWidth="4.5"
            strokeLinecap="round"
            style={{
              transformOrigin: '60px 60px',
              transform: `rotate(${phase >= 1 ? (question.hour || 3) * 30 : 0}deg)`,
              transition: 'transform 850ms ease-out',
            }}
          />
          <circle cx="60" cy="60" r="4.5" fill="#45315D" />
        </svg>

        <p className="mt-1 font-[var(--font-display)] text-xs font-bold text-[#5B3E82]">
          {isAnswerShown
            ? `🎉 Short hand on ${question.hour} → ${question.correctAnswer}!`
            : 'Watch the pink hour hand move!'}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-3 py-5 shadow-inner">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
        {question.items.map((item, idx) => {
          const visible = idx < revealedCount || isAnswerShown;
          return (
            <span
              key={idx}
              className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-2xl shadow-xs transition-all duration-300 sm:h-13 sm:w-13 ${
                visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              } ${
                isAnswerShown
                  ? 'animate-puff-basket-bounce border-[#FFD66B] bg-[#FFFDF0]'
                  : showHint && idx === 0
                    ? 'border-[#EC549D] bg-[#FFF4F9] ring-2 ring-[#FFE0EF]'
                    : 'border-[#DFCEFA] bg-[#FAF6FF]'
              }`}
            >
              {item}
            </span>
          );
        })}

        <span
          className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border-3 font-[var(--font-display)] text-xl font-extrabold shadow-xs transition-all duration-300 sm:h-13 sm:w-13 ${
            revealedCount > question.items.length || isAnswerShown
              ? 'scale-100 opacity-100'
              : 'scale-50 opacity-0'
          } ${
            isAnswerShown
              ? 'animate-puff-basket-bounce scale-110 border-[#57C785] bg-[#ECFFF2] text-2xl'
              : 'animate-puff-twinkle border-dashed border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
          }`}
        >
          {isAnswerShown ? question.correctAnswer : '?'}
          {isAnswerShown && (
            <span
              aria-hidden="true"
              className="animate-puff-sparkle-pop absolute -top-2.5 -right-2 text-base"
            >
              ✨
            </span>
          )}
        </span>
      </div>

      <p className="mt-3 text-center font-[var(--font-display)] text-xs font-bold text-[#6D4D9A]">
        {isAnswerShown
          ? '🎉 Magical pattern complete!'
          : 'Say the pattern rhythm out loud to spot what comes next! ✨'}
      </p>
    </div>
  );
}
