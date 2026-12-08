import React, { useState } from 'react';
import { soundManager } from '../../../utils/soundManager';

export default function LogicCreativeActivity({
  question,
  revealedCount = 0,
  phase = 0,
  showHint = false,
  isAnswerShown = false,
  pathSteps = [],
  pathFrame = null,
}) {
  const [flippedIndices, setFlippedIndices] = useState([]);

  if (question.visualType === 'memory-match') {
    const cards = question.cards || ['🍎', '🌸', '🍎'];
    const isMatchedPair =
      flippedIndices.length === 2 &&
      cards[flippedIndices[0]] === cards[flippedIndices[1]];

    return (
      <div className="flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        <div className="flex items-center justify-center gap-3">
          {cards.map((symbol, idx) => {
            const isFaceUp = isAnswerShown || flippedIndices.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  soundManager.play('click');
                  setFlippedIndices((prev) => {
                    if (prev.includes(idx)) return prev;
                    const next = prev.length >= 2 ? [idx] : [...prev, idx];
                    if (next.length === 2 && cards[next[0]] === cards[next[1]]) {
                      soundManager.play('sparkle');
                    }
                    return next;
                  });
                }}
                className={`flex h-18 w-16 cursor-pointer items-center justify-center rounded-2xl border-2 text-3xl shadow-sm transition-all duration-300 active:scale-95 ${
                  isFaceUp
                    ? isMatchedPair || isAnswerShown
                      ? 'animate-puff-basket-bounce scale-105 border-[#57C785] bg-[#ECFFF2]'
                      : 'border-[#B69DF5] bg-[#FFFDF9]'
                    : 'border-[#DFCEFA] bg-[#F5EEFF] hover:-translate-y-0.5'
                }`}
              >
                {isFaceUp ? symbol : '❓'}
              </button>
            );
          })}
        </div>
        <p className="text-xs font-bold text-[#6D4D9A]">
          {isMatchedPair || isAnswerShown
            ? '✨ Yay! Matching pair found!'
            : 'Tap two cards to flip them and spot the matching pair!'}
        </p>
      </div>
    );
  }

  if (question.visualType === 'sorting') {
    return (
      <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-4 shadow-inner">
        <div className="flex items-center justify-between gap-3">
          {/* Primary Target Basket */}
          <div
            className={`flex flex-col items-center rounded-2xl border-2 px-4 py-3 transition-all duration-300 ${
              isAnswerShown
                ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2]'
                : 'border-[#BBE49E] bg-[#F2FCEB]'
            }`}
          >
            <span className="text-4xl leading-none">{question.basketEmoji}</span>
            <span className="mt-1 text-[11px] font-extrabold text-[#237443]">
              {question.basketLabel}
            </span>
          </div>

          {/* Sortable Items gliding toward Basket when solved */}
          <div className="flex flex-wrap justify-center gap-2">
            {question.items.map((it, idx) => {
              const slidesIntoBasket = isAnswerShown && idx === 0;
              return (
                <span
                  key={idx}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 text-2xl transition-all duration-500 ${
                    slidesIntoBasket
                      ? '-translate-x-7 scale-110 border-[#57C785] bg-[#ECFFF2]'
                      : showHint && idx === 0
                        ? 'border-[#FFD66B] bg-[#FFFDF0]'
                        : 'border-[#DFCEFA] bg-[#FAF6FF]'
                  }`}
                >
                  {it}
                </span>
              );
            })}
          </div>

          {/* Second Basket (Other Items) */}
          <div className="flex flex-col items-center rounded-2xl border-2 border-[#E2D4F8] bg-[#FAF6FF] px-3 py-3 opacity-80">
            <span className="text-3xl leading-none">🧺</span>
            <span className="mt-1 text-[10px] font-extrabold text-[#7D639B]">
              Other
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (question.visualType === 'match-pair') {
    return (
      <div className="flex w-full items-center justify-center gap-3 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        <div className="flex flex-col items-center rounded-2xl border-2 border-[#DFCEFA] bg-[#FAF6FF] px-4 py-2.5">
          <span className="text-4xl leading-none">{question.clueEmoji}</span>
          <span className="mt-1 text-[11px] font-extrabold text-[#5B3E82]">
            {question.clueLabel}
          </span>
        </div>

        <svg viewBox="0 0 60 20" className="h-5 w-14 shrink-0" aria-hidden="true">
          <line
            x1="4"
            y1="10"
            x2="56"
            y2="10"
            stroke={isAnswerShown ? '#57C785' : '#EC549D'}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="60"
            strokeDashoffset={isAnswerShown || phase >= 1 ? 0 : 60}
            className="transition-all duration-700 ease-out"
          />
        </svg>

        <div
          className={`flex h-18 w-18 items-center justify-center rounded-2xl border-2 text-2xl font-extrabold transition-all ${
            isAnswerShown
              ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
              : 'animate-puff-twinkle border-dashed border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
          }`}
        >
          {isAnswerShown ? '✓' : '?'}
        </div>
      </div>
    );
  }

  if (question.visualType === 'odd-one-out') {
    return (
      <div className="flex w-full items-center justify-around gap-2 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-3 py-5 shadow-inner">
        {question.items.map((item, idx) => {
          const visible = idx < revealedCount || isAnswerShown;
          return (
            <span
              key={idx}
              className={`flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-[#DFCEFA] bg-[#FAF6FF] text-3xl transition-all duration-300 ${
                visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
              }`}
            >
              {item}
            </span>
          );
        })}
      </div>
    );
  }

  if (question.visualType === 'sequence-cards') {
    return (
      <div className="flex w-full items-center justify-center gap-2 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-3 py-5 shadow-inner">
        {question.cards.map((c, idx) => {
          const visible = idx < revealedCount || isAnswerShown;
          const isMissing = c === '?';
          return (
            <span
              key={idx}
              className={`rounded-2xl border-2 px-3 py-2 font-[var(--font-display)] text-sm font-bold transition-all duration-300 ${
                visible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
              } ${
                isMissing
                  ? isAnswerShown
                    ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
                    : 'animate-puff-twinkle border-dashed border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
                  : 'border-[#DFCEFA] bg-[#FAF6FF] text-[#45315D]'
              }`}
            >
              {isMissing && isAnswerShown ? question.correctAnswer : c}
            </span>
          );
        })}
      </div>
    );
  }

  if (question.type === 'path-puzzle' && question.grid) {
    return (
      <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 p-3 shadow-inner">
        <div
          className="grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${question.grid.cols}, minmax(0, 1fr))`,
          }}
        >
          {Array.from(
            { length: question.grid.rows * question.grid.cols },
            (_, idx) => {
              const r = Math.floor(idx / question.grid.cols);
              const c = idx % question.grid.cols;
              const isObstacle = question.grid.obstacles?.some(
                (o) => o.r === r && o.c === c
              );
              const isGoal =
                question.grid.goal.r === r && question.grid.goal.c === c;
              const activePos = pathFrame || question.grid.start;
              const isPip = activePos.r === r && activePos.c === c;

              return (
                <div
                  key={`${r}-${c}`}
                  className={`flex h-13 items-center justify-center rounded-2xl border-2 text-2xl transition-all ${
                    isObstacle
                      ? 'border-[#C5A4EC] bg-[#E8E2F9]'
                      : isGoal
                        ? 'border-[#FFD66B] bg-[#FFF8DC]'
                        : 'border-[#9AD98E] bg-[#DFF6D4]'
                  }`}
                >
                  {isPip ? (
                    <span className="animate-puff-pip-hop text-2xl">🐰</span>
                  ) : isObstacle ? (
                    <span>🪨</span>
                  ) : isGoal ? (
                    <span className="animate-puff-twinkle">⭐</span>
                  ) : null}
                </div>
              );
            }
          )}
        </div>
        {pathSteps.length > 0 && (
          <p className="mt-2 text-center text-xs font-extrabold text-[#5B3E82]">
            Steps:{' '}
            {pathSteps
              .map((d) =>
                d === 'UP' ? '⬆️' : d === 'DOWN' ? '⬇️' : d === 'LEFT' ? '⬅️' : '➡️'
              )
              .join(' ')}
          </p>
        )}
      </div>
    );
  }

  if (question.visualType === 'color-mix') {
    return (
      <div className="flex w-full items-center justify-center gap-3 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        <div
          className={`h-14 w-14 rounded-full border-3 border-[#45315D] shadow-xs transition-transform duration-700 ${
            phase >= 1 ? 'translate-x-4' : ''
          }`}
          style={{ backgroundColor: question.leftColor }}
        />
        <span className="font-[var(--font-display)] text-xl font-extrabold text-[#45315D]">+</span>
        <div
          className={`h-14 w-14 rounded-full border-3 border-[#45315D] shadow-xs transition-transform duration-700 ${
            phase >= 1 ? '-translate-x-4' : ''
          }`}
          style={{ backgroundColor: question.rightColor }}
        />
        <span className="font-[var(--font-display)] text-xl font-extrabold text-[#45315D]">=</span>
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full border-3 border-[#45315D] font-[var(--font-display)] text-xl font-extrabold shadow-sm transition-all duration-500 ${
            isAnswerShown ? 'animate-puff-basket-bounce' : ''
          }`}
          style={{
            backgroundColor: isAnswerShown ? question.resultColor : '#EFE5FF',
            color: isAnswerShown ? '#FFFFFF' : '#B82D6F',
          }}
        >
          {isAnswerShown ? '✨' : '?'}
        </div>
      </div>
    );
  }

  if (question.visualType === 'shape-build') {
    return (
      <div className="flex w-full flex-col items-center rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-3 shadow-inner">
        {question.buildPart === 'roof' && (
          <svg viewBox="0 0 120 110" className="h-28 w-28" aria-label="House shape puzzle">
            <polygon
              points="60,12 102,48 18,48"
              fill={isAnswerShown ? '#FFD66B' : '#FFE6F1'}
              stroke={isAnswerShown ? '#45315D' : '#EC549D'}
              strokeWidth="3"
              strokeDasharray={isAnswerShown ? '0' : '5 4'}
            />
            <rect x="26" y="48" width="68" height="48" rx="4" fill="#FFF2E0" stroke="#45315D" strokeWidth="3" />
            <rect x="52" y="66" width="16" height="30" rx="2" fill="#9AD9FF" stroke="#45315D" strokeWidth="2.5" />
          </svg>
        )}
        {question.buildPart === 'wheels' && (
          <svg viewBox="0 0 140 90" className="h-26 w-36" aria-label="Toy car shape puzzle">
            <rect x="22" y="34" width="96" height="28" rx="8" fill="#FFB8D6" stroke="#45315D" strokeWidth="3" />
            <rect x="42" y="16" width="52" height="20" rx="6" fill="#DFF2FF" stroke="#45315D" strokeWidth="3" />
            <circle cx="42" cy="66" r="13" fill={isAnswerShown ? '#45315D' : '#FFE6F1'} stroke="#EC549D" strokeWidth="3" strokeDasharray={isAnswerShown ? '0' : '4 3'} />
            <circle cx="98" cy="66" r="13" fill={isAnswerShown ? '#45315D' : '#FFE6F1'} stroke="#EC549D" strokeWidth="3" strokeDasharray={isAnswerShown ? '0' : '4 3'} />
          </svg>
        )}
        {question.buildPart === 'door' && (
          <svg viewBox="0 0 120 110" className="h-28 w-28" aria-label="Cottage door puzzle">
            <polygon points="60,12 102,48 18,48" fill="#FF9FCE" stroke="#45315D" strokeWidth="3" />
            <rect x="26" y="48" width="68" height="48" rx="4" fill="#FFF9F3" stroke="#45315D" strokeWidth="3" />
            <rect x="50" y="62" width="20" height="34" rx="3" fill={isAnswerShown ? '#9AD9FF' : '#FFE6F1'} stroke={isAnswerShown ? '#45315D' : '#EC549D'} strokeWidth="3" strokeDasharray={isAnswerShown ? '0' : '5 4'} />
          </svg>
        )}
      </div>
    );
  }

  // scene-decorate fallback
  return (
    <div className="flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-4 shadow-inner">
      <span className="rounded-full bg-[#F3E9FF] px-3 py-0.5 text-[11px] font-extrabold text-[#5B3E82]">
        {question.sceneTitle}
      </span>
      <div className="flex items-center justify-center gap-3 py-1">
        {(question.baseScene || []).map((s, idx) => (
          <span key={idx} className="text-3xl leading-none">
            {s}
          </span>
        ))}
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 text-3xl transition-all ${
            isAnswerShown
              ? 'animate-puff-basket-bounce scale-110 border-[#57C785] bg-[#ECFFF2]'
              : 'animate-puff-twinkle border-dashed border-[#EC549D] bg-[#FFE6F1] text-lg font-extrabold text-[#B82D6F]'
          }`}
        >
          {isAnswerShown ? question.targetSticker : '?'}
        </span>
      </div>
    </div>
  );
}
