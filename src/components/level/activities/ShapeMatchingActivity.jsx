import React, { useState } from 'react';
import { soundManager } from '../../../utils/soundManager';

export function MathShapeSvg({
  shape,
  className = 'h-16 w-16',
  highlightSide = 0,
  drawProgress = 1,
  dashedOutline = false,
}) {
  const dashOffset = drawProgress >= 1 ? 0 : 260;

  if (dashedOutline) {
    switch (shape) {
      case 'circle':
        return (
          <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
            <circle
              cx="40"
              cy="40"
              r="27"
              fill="#FAF5FF"
              stroke="#A78BFA"
              strokeWidth="3.5"
              strokeDasharray="6 5"
            />
          </svg>
        );
      case 'triangle':
        return (
          <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
            <polygon
              points="40,12 70,66 10,66"
              fill="#FAF5FF"
              stroke="#EC549D"
              strokeWidth="3.5"
              strokeLinejoin="round"
              strokeDasharray="6 5"
            />
          </svg>
        );
      case 'rectangle':
        return (
          <svg viewBox="0 0 96 72" className={className} aria-hidden="true">
            <rect
              x="8"
              y="16"
              width="80"
              height="40"
              rx="6"
              fill="#FAF5FF"
              stroke="#A78BFA"
              strokeWidth="3.5"
              strokeDasharray="6 5"
            />
          </svg>
        );
      case 'square':
      default:
        return (
          <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
            <rect
              x="14"
              y="14"
              width="52"
              height="52"
              rx="6"
              fill="#FAF5FF"
              stroke="#A78BFA"
              strokeWidth="3.5"
              strokeDasharray="6 5"
            />
          </svg>
        );
    }
  }

  switch (shape) {
    case 'circle':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r="28"
            fill="#8BD0FA"
            fillOpacity={drawProgress >= 1 ? 1 : 0.35}
            stroke="#45315D"
            strokeWidth="4"
            strokeDasharray="180"
            strokeDashoffset={drawProgress >= 1 ? 0 : 180}
            className="transition-all duration-700 ease-out"
          />
          <ellipse cx="31" cy="29" rx="7" ry="4" fill="#FFFDF9" opacity="0.7" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <polygon
            points="40,12 70,66 10,66"
            fill="#FFD66B"
            fillOpacity={drawProgress >= 1 ? 1 : 0.35}
            stroke="#45315D"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeDasharray="200"
            strokeDashoffset={drawProgress >= 1 ? 0 : 200}
            className="transition-all duration-700 ease-out"
          />
          <circle cx="40" cy="46" r="4" fill="#FFFDF5" opacity="0.65" />
        </svg>
      );
    case 'rectangle':
      return (
        <svg viewBox="0 0 96 72" className={className} aria-hidden="true">
          <rect
            x="8"
            y="16"
            width="80"
            height="40"
            rx="6"
            fill="#9AD9FF"
            fillOpacity={drawProgress >= 1 ? 1 : 0.35}
            stroke="#45315D"
            strokeWidth="4"
            strokeDasharray="240"
            strokeDashoffset={dashOffset}
            className="transition-all duration-700 ease-out"
          />
          <line
            x1="18"
            y1="25"
            x2="44"
            y2="25"
            stroke="#FFFDF9"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
    case 'square':
    default: {
      const sideStroke = (idx) => (highlightSide >= idx ? '#EC549D' : '#45315D');
      const sideWidth = (idx) => (highlightSide === idx ? 6 : 4);
      const sideVisible = (idx) =>
        drawProgress >= 1 || highlightSide >= idx ? 0 : 56;
      return (
        <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
          <rect
            x="14"
            y="14"
            width="52"
            height="52"
            rx="5"
            fill="#FFA8CF"
            fillOpacity={drawProgress >= 1 ? 0.95 : 0.35}
            className="transition-opacity duration-500"
          />
          <line
            x1="14"
            y1="14"
            x2="66"
            y2="14"
            stroke={sideStroke(1)}
            strokeWidth={sideWidth(1)}
            strokeLinecap="round"
            strokeDasharray="56"
            strokeDashoffset={sideVisible(1)}
            className="transition-all duration-400"
          />
          <line
            x1="66"
            y1="14"
            x2="66"
            y2="66"
            stroke={sideStroke(2)}
            strokeWidth={sideWidth(2)}
            strokeLinecap="round"
            strokeDasharray="56"
            strokeDashoffset={sideVisible(2)}
            className="transition-all duration-400"
          />
          <line
            x1="66"
            y1="66"
            x2="14"
            y2="66"
            stroke={sideStroke(3)}
            strokeWidth={sideWidth(3)}
            strokeLinecap="round"
            strokeDasharray="56"
            strokeDashoffset={sideVisible(3)}
            className="transition-all duration-400"
          />
          <line
            x1="14"
            y1="66"
            x2="14"
            y2="14"
            stroke={sideStroke(4)}
            strokeWidth={sideWidth(4)}
            strokeLinecap="round"
            strokeDasharray="56"
            strokeDashoffset={sideVisible(4)}
            className="transition-all duration-400"
          />
        </svg>
      );
    }
  }
}

export default function ShapeMatchingActivity({
  question,
  drawReady = false,
  sideStep = 0,
  showHint = false,
  isAnswerShown = false,
  onSelectOption,
}) {
  const [draggingShape, setDraggingShape] = useState(null);
  const [isDropHover, setIsDropHover] = useState(false);
  const [bouncedShape, setBouncedShape] = useState(null);

  const handleTryShape = (shapeName) => {
    if (isAnswerShown) return;
    soundManager.play('click');

    if (shapeName === question.correctAnswer) {
      setBouncedShape(null);
      onSelectOption?.(shapeName);
    } else {
      setBouncedShape(shapeName);
      setTimeout(() => setBouncedShape(null), 500);
      onSelectOption?.(shapeName);
    }
  };

  if (question.visualType === 'shape-sides') {
    const activeSides = showHint || isAnswerShown ? 4 : sideStep;
    return (
      <div className="flex w-full flex-col items-center rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-4 shadow-inner">
        <div className="relative flex items-center justify-center p-4">
          <MathShapeSvg
            shape={question.shape}
            className="h-28 w-28"
            highlightSide={activeSides}
            drawProgress={1}
          />
          {activeSides >= 1 && (
            <span className="absolute top-1 left-1/2 -translate-x-1/2 rounded-full bg-[#FFE3F0] px-2 text-xs font-extrabold text-[#B82D6F]">
              1
            </span>
          )}
          {activeSides >= 2 && (
            <span className="absolute top-1/2 right-0 -translate-y-1/2 rounded-full bg-[#FFE3F0] px-2 text-xs font-extrabold text-[#B82D6F]">
              2
            </span>
          )}
          {activeSides >= 3 && (
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#FFE3F0] px-2 text-xs font-extrabold text-[#B82D6F]">
              3
            </span>
          )}
          {activeSides >= 4 && (
            <span className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full bg-[#FFE3F0] px-2 text-xs font-extrabold text-[#B82D6F]">
              4
            </span>
          )}
        </div>

        <p className="mt-1 rounded-full bg-[#F3E9FF] px-3.5 py-1 font-[var(--font-display)] text-xs font-bold text-[#5B3E82]">
          {isAnswerShown
            ? `🎉 A square has ${question.correctAnswer} equal sides!`
            : sideStep > 0
              ? `Side ${sideStep} glowing... count all sides!`
              : 'Watch each side highlight!'}
        </p>
      </div>
    );
  }

  if (question.visualType === 'shape-object') {
    return (
      <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <div className="animate-puff-float flex flex-col items-center rounded-2xl border-2 border-[#F4C2DA] bg-[#FFF4F9] px-5 py-3 shadow-xs">
            <span className="text-5xl leading-none">{question.objectEmoji}</span>
            <span className="mt-1.5 font-[var(--font-display)] text-xs font-bold capitalize text-[#5B3E82]">
              {question.objectName}
            </span>
          </div>

          <span className="font-[var(--font-display)] text-2xl font-extrabold text-[#9B7CF6]">
            →
          </span>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDropHover(true);
            }}
            onDragLeave={() => setIsDropHover(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDropHover(false);
              const dropped = e.dataTransfer.getData('text/plain') || draggingShape;
              if (dropped) handleTryShape(dropped);
            }}
            className={`relative flex h-24 w-24 items-center justify-center rounded-2xl border-3 transition-all duration-300 ${
              isAnswerShown
                ? 'animate-puff-basket-bounce border-[#FFD66B] bg-[#FFFDF0] shadow-[0_0_20px_rgba(255,214,107,0.6)]'
                : isDropHover
                  ? 'scale-105 border-[#EC549D] bg-[#FFE6F1]'
                  : 'border-dashed border-[#C7B0EE] bg-[#FAF6FF]'
            }`}
          >
            {isAnswerShown ? (
              <>
                <MathShapeSvg shape={question.targetShape} className="h-16 w-16" drawProgress={1} />
                <span aria-hidden="true" className="animate-puff-sparkle-pop absolute -top-2 -right-2 text-lg">
                  ✨
                </span>
              </>
            ) : (
              <MathShapeSvg shape={question.targetShape} className="h-16 w-16 opacity-60" dashedOutline />
            )}
          </div>
        </div>

        <p className="mt-3 text-center font-[var(--font-display)] text-xs font-bold text-[#6D4D9A]">
          {isAnswerShown
            ? `🎉 Yes! The ${question.objectName} is shaped like a ${question.targetShape}!`
            : `Which shape matches the ${question.objectName}?`}
        </p>
      </div>
    );
  }

  // Interactive Drag-and-Drop / Tap Shape Matching (shape-pick)
  const shapes = question.shapes || ['circle', 'triangle', 'square'];

  return (
    <div className="flex w-full flex-col gap-3 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 p-4 shadow-inner">
      {/* Magic Wand Summon Pill */}
      <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-[#EFE3FA] bg-[#FAF6FF] px-3 py-0.5 text-[11px] font-extrabold text-[#6D4D9A]">
        <span className={drawReady ? 'animate-puff-talking-bob' : ''}>🪄</span>
        <span>✨ Magic Shape Summon!</span>
      </div>

      {/* Top Target Outlines Row */}
      <div className="flex items-center justify-around gap-2">
        {shapes.map((outlineShape) => {
          const isTarget = outlineShape === question.targetShape;
          const isMatched = isAnswerShown && isTarget;

          return (
            <div
              key={`outline-${outlineShape}`}
              onDragOver={(e) => {
                if (!isTarget) return;
                e.preventDefault();
                setIsDropHover(true);
              }}
              onDragLeave={() => setIsDropHover(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDropHover(false);
                const dropped = e.dataTransfer.getData('text/plain') || draggingShape;
                if (dropped) handleTryShape(dropped);
              }}
              className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border-2 transition-all duration-300 ${
                isMatched
                  ? 'animate-puff-basket-bounce scale-108 border-[#FFD66B] bg-[#FFFDF0] shadow-[0_0_20px_rgba(255,214,107,0.65)]'
                  : isTarget && (isDropHover || showHint)
                    ? 'scale-108 border-[#EC549D] bg-[#FFE6F1] ring-3 ring-[#FFD66B]/60'
                    : isTarget
                      ? 'animate-puff-twinkle border-dashed border-[#EC549D] bg-[#FFF5FA]'
                      : 'border-dashed border-[#DFCEFA] bg-[#FAF6FF] opacity-65'
              }`}
            >
              {isMatched ? (
                <>
                  <MathShapeSvg shape={outlineShape} className="h-14 w-14" drawProgress={1} />
                  <span aria-hidden="true" className="animate-puff-sparkle-pop absolute -top-2 -right-2 text-base">
                    ✨
                  </span>
                </>
              ) : (
                <MathShapeSvg shape={outlineShape} className="h-14 w-14" dashedOutline />
              )}
            </div>
          );
        })}
      </div>

      <p className="text-center text-[11px] font-extrabold text-[#7D639B]">
        {isAnswerShown
          ? '🎉 Matched! Great shape detective!'
          : `Drag or tap the matching ${question.targetShape} into the glowing outline!`}
      </p>

      {/* Bottom Draggable / Tappable Shapes Tray */}
      <div className="flex items-center justify-around gap-2 rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] p-2.5">
        {shapes.map((shapeName) => {
          const isMatched = isAnswerShown && shapeName === question.correctAnswer;
          const isWiggling = bouncedShape === shapeName;

          return (
            <button
              key={`tray-${shapeName}`}
              type="button"
              draggable={!isAnswerShown}
              disabled={isAnswerShown}
              onDragStart={(e) => {
                setDraggingShape(shapeName);
                e.dataTransfer?.setData('text/plain', shapeName);
              }}
              onDragEnd={() => {
                setDraggingShape(null);
                setIsDropHover(false);
              }}
              onClick={() => handleTryShape(shapeName)}
              aria-label={`Drag or tap ${shapeName}`}
              className={`flex h-17 w-17 cursor-grab items-center justify-center rounded-2xl border-2 bg-[#FFFDF9] shadow-sm transition-all duration-200 active:scale-95 active:cursor-grabbing ${
                isMatched
                  ? 'scale-90 border-[#57C785] bg-[#ECFFF2] opacity-35'
                  : isWiggling
                    ? 'animate-puff-gentle-wiggle border-[#F2B86B] bg-[#FFF8E6]'
                    : 'border-[#DFCEFA] hover:-translate-y-1 hover:border-[#EC549D]'
              }`}
            >
              <MathShapeSvg
                shape={shapeName}
                className="h-12 w-12"
                drawProgress={drawReady ? 1 : 0}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
