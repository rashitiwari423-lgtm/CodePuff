import React from 'react';
import { Volume2 } from 'lucide-react';

export const PIP_STATES = {
  IDLE: 'idle',
  CURIOUS: 'curious',
  THINKING: 'thinking',
  LOOKING: 'looking',
  POINTING: 'pointing',
  COUNTING: 'counting',
  EXPLAINING: 'explaining',
  SURPRISED: 'surprised',
  CONFUSED: 'confused',
  HAPPY: 'happy',
  EXCITED: 'excited',
  CELEBRATING: 'celebrating',
  ENCOURAGING: 'encouraging',
};

const MOOD_BADGES = {
  idle: null,
  curious: '🧐',
  thinking: '💭',
  looking: '👀',
  pointing: '👉',
  counting: '🔢',
  explaining: '💬',
  surprised: '😮',
  confused: '🌸',
  happy: '😊',
  excited: '🤩',
  celebrating: '🎉',
  encouraging: '💗',
};

/**
 * Reusable WonderPuff Pip mascot supporting 13 active learning states:
 * idle | curious | thinking | looking | pointing | counting | explaining |
 * surprised | confused | happy | excited | celebrating | encouraging
 */
export default function PipLearningCompanion({
  state = PIP_STATES.IDLE,
  facing = 'E',
  holdingUmbrella = false,
  holdingCupcake = false,
  className = 'h-auto w-20 drop-shadow-[0_6px_12px_rgba(69,49,93,0.18)] sm:w-24 lg:w-28',
  bubbleText = '',
  onSpeakBubble,
  vertical = false,
}) {
  const normalizedState =
    state === 'gentle-confused'
      ? PIP_STATES.CONFUSED
      : state || PIP_STATES.IDLE;

  const badge = MOOD_BADGES[normalizedState];
  const isCelebrating =
    normalizedState === PIP_STATES.CELEBRATING ||
    normalizedState === PIP_STATES.EXCITED;
  const isHappy =
    normalizedState === PIP_STATES.HAPPY ||
    normalizedState === PIP_STATES.ENCOURAGING;
  const isConfused = normalizedState === PIP_STATES.CONFUSED;
  const isThinking =
    normalizedState === PIP_STATES.THINKING ||
    normalizedState === PIP_STATES.CURIOUS;
  const isLooking = normalizedState === PIP_STATES.LOOKING;
  const isPointing =
    normalizedState === PIP_STATES.POINTING ||
    normalizedState === PIP_STATES.COUNTING;
  const isExplaining = normalizedState === PIP_STATES.EXPLAINING;
  const isSurprised = normalizedState === PIP_STATES.SURPRISED;

  const animClass = isCelebrating
    ? 'animate-puff-pip-hop'
    : isExplaining
      ? 'animate-puff-talking-bob'
      : isConfused
        ? 'animate-puff-gentle-wiggle'
        : '';

  return (
    <div
      className={`flex items-center gap-2.5 ${
        vertical ? 'flex-col-reverse items-start sm:items-center' : 'flex-row justify-center'
      }`}
    >
      <div
        data-pip-state={normalizedState}
        className={`relative shrink-0 ${animClass}`}
        style={{
          transform: facing === 'W' ? 'scaleX(-1)' : undefined,
        }}
      >
        {badge && (
          <span
            aria-hidden="true"
            className="absolute -top-2.5 -right-1 z-20 rounded-full border border-[#DFCEFA] bg-[#FFFDF9] px-1.5 py-0.5 text-xs shadow-2xs select-none"
          >
            {badge}
          </span>
        )}

        {isCelebrating && (
          <>
            <span
              aria-hidden="true"
              className="animate-puff-sparkle-pop pointer-events-none absolute -top-4 -left-3 z-20 text-lg"
            >
              ✨
            </span>
            <span
              aria-hidden="true"
              className="animate-puff-sparkle-pop pointer-events-none absolute -top-2 -right-4 z-20 text-lg"
            >
              ⭐
            </span>
          </>
        )}

        <svg
          viewBox="0 0 118 122"
          fill="none"
          className={className}
          role="img"
          aria-label={`Pip the learning bunny (${normalizedState})`}
        >
          {/* Optional Pastel Umbrella during rainy Weather activities */}
          {holdingUmbrella && (
            <g>
              <line x1="94" y1="22" x2="94" y2="76" stroke="#7A5648" strokeWidth="3" strokeLinecap="round" />
              <path
                d="M54 24 C62 4 114 4 116 24 Z"
                fill="#FF98C3"
                stroke="#45315D"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Soft Floor Shadow */}
          <ellipse cx="58" cy="113" rx="28" ry="5.5" fill="#45315D" opacity="0.2" />

          {/* Bunny Ears (bounce when celebrating, tilt gently when confused/curious) */}
          <g
            className={isCelebrating ? 'animate-puff-ear-bounce' : undefined}
            transform={
              isConfused
                ? 'rotate(-6 58 55)'
                : isThinking
                  ? 'rotate(-2 58 55)'
                  : undefined
            }
          >
            <path
              d="M42 44 C35 21 38 8 46 7 C53 7 56 21 53 42"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path d="M44 38 C39 23 41 12 46 12 C50 12 52 23 50 37" fill="#FFC2DC" />
            <path
              d="M68 42 C73 20 81 8 88 11 C94 14 90 30 77 47"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path d="M71 39 C75 24 81 14 85 16 C88 17 85 29 75 42" fill="#FFC2DC" />
          </g>

          {/* Chubby Body */}
          <path
            d="M36 89 C35 72 44 64 58 64 C72 64 81 72 79 89 C78 102 70 108 58 108 C46 108 37 102 36 89 Z"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
          />
          <ellipse cx="58" cy="92" rx="13" ry="11" fill="#FFF0F6" />

          {/* Feet */}
          <ellipse cx="47" cy="108" rx="8.5" ry="4.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.4" />
          <ellipse cx="69" cy="108" rx="8.5" ry="4.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.4" />

          {/* Left Arm */}
          <ellipse
            cx={isPointing || isExplaining ? 34 : 37}
            cy={isPointing || isExplaining ? 74 : 82}
            rx="7"
            ry="5"
            transform={isPointing || isExplaining ? 'rotate(20 34 74)' : 'rotate(-20 37 82)'}
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.4"
          />

          {/* Right Arm */}
          {isPointing || isExplaining ? (
            <ellipse
              cx="88"
              cy="68"
              rx="9"
              ry="5"
              transform="rotate(-32 88 68)"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.4"
            />
          ) : isCelebrating ? (
            <ellipse
              cx="84"
              cy="68"
              rx="7.5"
              ry="5"
              transform="rotate(-48 84 68)"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.4"
            />
          ) : isThinking ? (
            <ellipse
              cx="75"
              cy="67"
              rx="6.5"
              ry="5"
              transform="rotate(-25 75 67)"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.4"
            />
          ) : (
            <ellipse
              cx="79"
              cy="81"
              rx="7"
              ry="5"
              transform="rotate(20 79 81)"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.4"
            />
          )}

          {/* Optional Cupcake held in Pip's paw during Shop Money activity */}
          {holdingCupcake && (
            <g transform="translate(82, 62)">
              <path d="M4 14 H18 L15 24 H7 Z" fill="#F2D0AA" stroke="#45315D" strokeWidth="1.8" />
              <circle cx="11" cy="11" r="7" fill="#FF98C3" stroke="#45315D" strokeWidth="1.8" />
              <circle cx="11" cy="4" r="2.2" fill="#EC549D" />
            </g>
          )}

          {/* Adventure Scarf + Gold Star */}
          <path
            d="M39 67 C48 74 68 74 76 66 C77 71 74 77 68 79 C58 81 47 80 41 75 C38 73 37 69 39 67 Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="2.4"
          />
          <circle cx="58" cy="77" r="3.2" fill="#FFD66B" stroke="#45315D" strokeWidth="1.5" />

          {/* Round Head */}
          <ellipse cx="58" cy="52" rx="23.5" ry="20" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />
          <ellipse cx="44" cy="57" rx="4.2" ry="2.4" fill="#FFB3D1" opacity="0.85" />
          <ellipse cx="72" cy="57" rx="4.2" ry="2.4" fill="#FFB3D1" opacity="0.85" />

          {/* Facial Expressions */}
          {isCelebrating || isHappy ? (
            <>
              <path d="M45 52 C47 47 52 47 54 52" stroke="#45315D" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M62 52 C64 47 69 47 71 52" stroke="#45315D" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="58" cy="56" rx="2.2" ry="1.5" fill="#F472B6" />
              <path d="M53 60 C55 64 61 64 63 60" stroke="#45315D" strokeWidth="2.3" strokeLinecap="round" />
            </>
          ) : isExplaining ? (
            <>
              <circle cx="49" cy="51" r="2.7" fill="#45315D" />
              <circle cx="48" cy="49.8" r="1" fill="#FFFFFF" />
              <circle cx="67" cy="51" r="2.7" fill="#45315D" />
              <circle cx="66" cy="49.8" r="1" fill="#FFFFFF" />
              <ellipse cx="58" cy="59" rx="3.4" ry="2.6" fill="#F472B6" stroke="#45315D" strokeWidth="1.6" />
            </>
          ) : isSurprised ? (
            <>
              <circle cx="49" cy="51" r="3" fill="#45315D" />
              <circle cx="48" cy="49.8" r="1" fill="#FFFFFF" />
              <circle cx="67" cy="51" r="3" fill="#45315D" />
              <circle cx="66" cy="49.8" r="1" fill="#FFFFFF" />
              <circle cx="58" cy="60" r="3.2" fill="#FFB3D1" stroke="#45315D" strokeWidth="2" />
            </>
          ) : isConfused ? (
            <>
              <circle cx="49" cy="52" r="2.3" fill="#45315D" />
              <circle cx="67" cy="52" r="2.3" fill="#45315D" />
              <path d="M63 46 L71 45" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
              <path d="M54 60 C56 58 60 58 62 60" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : isLooking ? (
            <>
              <circle cx="51" cy="51" r="2.6" fill="#45315D" />
              <circle cx="69" cy="51" r="2.6" fill="#45315D" />
              <ellipse cx="58" cy="55.5" rx="2.1" ry="1.4" fill="#F472B6" />
              <path d="M54 59.5 H62" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : isThinking ? (
            <>
              <circle cx="50" cy="49" r="2.5" fill="#45315D" />
              <circle cx="68" cy="49" r="2.5" fill="#45315D" />
              <ellipse cx="58" cy="55" rx="2" ry="1.3" fill="#F472B6" />
              <path d="M55 60 H62" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="49" cy="51" r="2.7" fill="#45315D" />
              <circle cx="48" cy="49.8" r="1" fill="#FFFFFF" />
              <circle cx="67" cy="51" r="2.7" fill="#45315D" />
              <circle cx="66" cy="49.8" r="1" fill="#FFFFFF" />
              <ellipse cx="58" cy="55.5" rx="2.1" ry="1.4" fill="#F472B6" />
              <path d="M53.5 59 C55 61.5 57.5 61.5 58 59.5 C58.5 61.5 61 61.5 62.5 59" stroke="#45315D" strokeWidth="2.1" strokeLinecap="round" />
            </>
          )}
        </svg>
      </div>

      {bubbleText && (
        <div className="relative flex max-w-[245px] items-start gap-2 rounded-2xl border-2 border-[#E3D1FA] bg-[#FFFDF9]/96 px-3.5 py-2 shadow-sm">
          {onSpeakBubble && (
            <button
              type="button"
              onClick={onSpeakBubble}
              aria-label="Read Pip's message aloud"
              className="mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#EFE6FC] text-[#6D4D9A] transition-colors hover:bg-[#DFCEFA]"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          )}
          <p className="font-[var(--font-display)] text-xs font-bold leading-snug text-[#45315D] sm:text-[13px]">
            {bubbleText}
          </p>
        </div>
      )}
    </div>
  );
}
