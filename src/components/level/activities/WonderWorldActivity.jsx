import React from 'react';

export default function WonderWorldActivity({
  question,
  phase = 0,
  showHint = false,
  isAnswerShown = false,
}) {
  if (question.visualType === 'plant-growth') {
    const stages = [
      { icon: '🌰', label: 'Seed' },
      { icon: '🌱', label: 'Sprout' },
      { icon: '🌿', label: 'Leaves' },
      { icon: '🌸', label: 'Bloom' },
    ];
    return (
      <div className="flex w-full flex-col items-center gap-2.5 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        <div className="flex items-center gap-2 sm:gap-3">
          {stages.map((st, idx) => {
            const visible = isAnswerShown || phase >= idx || (showHint && idx <= 2);
            const highlightStage =
              (showHint && idx === 2) || (isAnswerShown && idx === 3);

            return (
              <React.Fragment key={st.label}>
                <div
                  className={`flex flex-col items-center rounded-2xl border-2 px-2.5 py-2 transition-all duration-500 ${
                    visible ? 'scale-100 opacity-100' : 'scale-75 opacity-30'
                  } ${
                    highlightStage
                      ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2] shadow-sm'
                      : 'border-[#DFCEFA] bg-[#FAF6FF]'
                  }`}
                >
                  <span
                    className={`text-3xl leading-none sm:text-4xl ${
                      isAnswerShown && idx === 0 ? 'animate-puff-bush-shake' : ''
                    }`}
                  >
                    {st.icon}
                  </span>
                  <span className="mt-1 text-[10px] font-extrabold text-[#237443]">
                    {st.label}
                  </span>
                </div>
                {idx < stages.length - 1 && (
                  <span className="font-bold text-[#9B82BC]">→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
        <p className="font-[var(--font-display)] text-xs font-bold text-[#237443]">
          {isAnswerShown
            ? '🌸 Look! It grew into a happy flower!'
            : 'Watch the tiny seed sprout and grow! 🌱'}
        </p>
      </div>
    );
  }

  if (question.visualType === 'sky-cycle') {
    const isNight = question.skyMode === 'night';
    const isRain = question.skyMode === 'rain';

    return (
      <div
        className={`relative flex w-full flex-col items-center gap-2 overflow-hidden rounded-3xl border-2 px-4 py-5 shadow-inner transition-colors duration-700 ${
          isNight
            ? 'border-[#7E61A8] bg-[#2D1D49] text-white'
            : isRain
              ? 'border-[#9AD9FF] bg-[#E3F4FF] text-[#274B7A]'
              : 'border-[#F2D99A] bg-[#FFF9E3] text-[#8A540E]'
        }`}
      >
        <div
          className={`transition-transform duration-1000 ease-out ${
            phase >= 1 || isAnswerShown ? 'translate-x-5 -translate-y-1 scale-110' : '-translate-x-4'
          }`}
        >
          <span className="text-5xl leading-none">
            {isNight ? '🌙' : isRain ? '🌧️' : '☀️'}
          </span>
        </div>

        {isRain && (
          <div aria-hidden="true" className="flex gap-3 text-sm text-[#52B2F5]">
            <span className="animate-bounce">💧</span>
            <span className="animate-bounce" style={{ animationDelay: '0.15s' }}>💧</span>
            <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>💧</span>
          </div>
        )}

        <span className="font-[var(--font-display)] text-xs font-bold">
          {isNight
            ? 'Twinkling Night Sky ✨'
            : isRain
              ? 'Rainy Cloud Drops ☂️'
              : 'Bright Sunny Day ☁️'}
        </span>
      </div>
    );
  }

  if (question.visualType === 'transport') {
    return (
      <div className="relative flex w-full flex-col gap-2 overflow-hidden rounded-3xl border-2 border-[#CFE7FB] bg-[#EFF8FF] px-6 py-5 shadow-inner">
        <div className="flex items-center">
          <span
            className={`text-5xl leading-none transition-transform duration-1000 ease-out ${
              isAnswerShown
                ? 'translate-x-40 scale-110 sm:translate-x-56'
                : phase >= 1
                  ? 'translate-x-24 sm:translate-x-40'
                  : 'translate-x-0'
            }`}
          >
            {question.vehicleEmoji}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[#CBE6FA]" />
      </div>
    );
  }

  // habit-scene with mini celebratory bubbles/sparkles
  return (
    <div className="flex w-full flex-col items-center gap-2.5 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
      <div
        className={`flex items-center gap-2 ${
          isAnswerShown ? 'animate-puff-basket-bounce' : 'animate-puff-float'
        }`}
      >
        <span className="text-5xl leading-none">{question.habitEmoji}</span>
        <span className="text-xl">{isAnswerShown ? '✨🫧' : '🫧'}</span>
      </div>
      <span className="rounded-full bg-[#ECFFF2] px-3.5 py-1 text-xs font-extrabold text-[#237443]">
        {isAnswerShown ? `🎉 Healthy choice: ${question.correctAnswer}!` : 'Choose the healthy habit!'}
      </span>
    </div>
  );
}
