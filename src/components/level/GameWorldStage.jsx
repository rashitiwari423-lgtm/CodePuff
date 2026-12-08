import React, { useState } from 'react';
import {
  BlossomFlowerIcon,
  CoinIcon,
  CrystalIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';
import MathVisualStage from './MathVisualStage';
import PipLearningCompanion, { PIP_STATES } from './PipLearningCompanion';

const PIP_PLATFORM_POSITIONS = [
  { left: '14%', bottom: '30%' }, // Start
  { left: '36%', bottom: '40%' }, // Step 1
  { left: '58%', bottom: '35%' }, // Step 2
  { left: '78%', bottom: '44%' }, // Step 3 (Destination Flag)
];

const DIR_ARROW = {
  N: '↑',
  E: '→',
  S: '↓',
  W: '←',
};

function PipMiniSprite({ status, showHint = false, facing = 'E', mood = null }) {
  const effectiveMood =
    mood ||
    (status === 'success'
      ? 'celebrating'
      : status === 'error'
        ? 'gentle-confused'
        : showHint
          ? 'thinking'
          : status === 'running'
            ? 'excited'
            : 'idle');

  const isConfused = effectiveMood === 'gentle-confused';
  const isThinking = effectiveMood === 'thinking';
  const isCelebrating = effectiveMood === 'celebrating';
  const isExcited = effectiveMood === 'excited';
  const isSurprised = effectiveMood === 'surprised';
  const isHappy = effectiveMood === 'happy';

  return (
    <div
      className={`relative ${
        effectiveMood === 'idle' || isCelebrating || isHappy
          ? 'animate-puff-float-slow'
          : ''
      }`}
      style={{
        transform: facing === 'W' ? 'scaleX(-1)' : undefined,
      }}
    >
      {/* Expressive mood tag above Pip */}
      {isThinking && (
        <span className="absolute -top-3 -right-1 z-20 text-sm select-none">
          🤔
        </span>
      )}
      {isConfused && (
        <span className="absolute -top-3 -right-1 z-20 text-sm select-none">
          🌸
        </span>
      )}
      {isCelebrating && (
        <span className="absolute -top-3 -right-1 z-20 text-sm select-none">
          🎉
        </span>
      )}
      {isExcited && (
        <span className="absolute -top-3 -right-1 z-20 text-sm select-none">
          🤩
        </span>
      )}
      {isSurprised && (
        <span className="absolute -top-3 -right-1 z-20 text-sm select-none">
          😮
        </span>
      )}
      {isHappy && (
        <span className="absolute -top-3 -right-1 z-20 text-sm select-none">
          😊
        </span>
      )}

      <svg
        viewBox="0 0 110 118"
        fill="none"
        className="h-auto w-14 drop-shadow-[0_6px_8px_rgba(69,49,93,0.2)] sm:w-20"
        aria-label="Pip learning companion on stage"
      >
        <ellipse cx="55" cy="110" rx="26" ry="5" fill="#45315D" opacity="0.2" />
        <path
          d="M40 42C33 20 36 8 44 7C51 7 54 20 51 40"
          fill="#FFF9F6"
          stroke="#45315D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M42 36C37 22 39 12 44 12C48 12 50 22 48 36" fill="#FFC2DC" />
        <path
          d="M66 40C71 19 79 8 86 11C92 14 88 29 75 45"
          fill="#FFF9F6"
          stroke="#45315D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M69 37C73 23 79 14 83 16C86 17 83 28 73 40" fill="#FFC2DC" />

        <path
          d="M34 86C33 70 42 62 55 62C68 62 77 70 75 86C74 99 66 105 54 105C42 105 35 99 34 86Z"
          fill="#FFF9F6"
          stroke="#45315D"
          strokeWidth="2.8"
        />
        <ellipse cx="45" cy="105" rx="8" ry="4.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.4" />
        <ellipse cx="66" cy="105" rx="8" ry="4.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.4" />

        <path
          d="M37 65C46 72 64 72 72 64C73 69 70 75 64 77C54 79 44 78 38 73C35 71 35 67 37 65Z"
          fill="#A78BFA"
          stroke="#45315D"
          strokeWidth="2.4"
        />
        <circle cx="55" cy="75" r="3" fill="#FFD66B" stroke="#45315D" strokeWidth="1.5" />

        <ellipse cx="55" cy="51" rx="22" ry="19" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />
        <ellipse cx="42" cy="55" rx="3.8" ry="2.2" fill="#FFB3D1" />
        <ellipse cx="68" cy="55" rx="3.8" ry="2.2" fill="#FFB3D1" />

        {isConfused ? (
          <>
            <circle cx="46" cy="51" r="2.2" fill="#45315D" />
            <circle cx="64" cy="51" r="2.2" fill="#45315D" />
            <path d="M52 58C54 56 56 56 58 58" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : isThinking ? (
          <>
            <circle cx="46" cy="50" r="2.4" fill="#45315D" />
            <circle cx="64" cy="50" r="2.4" fill="#45315D" />
            <circle cx="55" cy="57" r="2" fill="#45315D" />
          </>
        ) : (
          <>
            <path d="M43 51C44.5 47.5 48.5 47.5 50 51" stroke="#45315D" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M60 51C61.5 47.5 65.5 47.5 67 51" stroke="#45315D" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M52 57C53.5 59 56.5 59 58 57" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        <circle cx="46" cy="38" r="6.5" fill="#E8B87D" stroke="#45315D" strokeWidth="2" />
        <circle cx="46" cy="38" r="4" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.4" />
        <circle cx="64" cy="38" r="6.5" fill="#E8B87D" stroke="#45315D" strokeWidth="2" />
        <circle cx="64" cy="38" r="4" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

function FloatingPlatform({ widthClass, hasFlower = true, hasCrystal = false }) {
  return (
    <div className={`relative flex flex-col items-center ${widthClass}`}>
      <div className="pointer-events-none flex w-full items-end justify-between px-3">
        {hasFlower ? <BlossomFlowerIcon className="-mb-1.5 h-5 w-5" /> : <span />}
        {hasCrystal ? <CrystalIcon className="-mb-1.5 h-5 w-5" /> : <span />}
      </div>
      <div className="relative z-10 h-5 w-full rounded-full border-2 border-[#45315D] bg-[#BBE49E] shadow-xs">
        <div className="mx-2 mt-0.5 h-1.5 rounded-full bg-[#D5F3BE]" />
      </div>
      <div className="-mt-2 h-6 w-[82%] rounded-b-3xl border-2 border-t-0 border-[#45315D] bg-[#C9AD9E]" />
    </div>
  );
}

export default function GameWorldStage({
  pipStep = 0,
  pipFrame = null,
  status = 'idle', // 'idle' | 'running' | 'success' | 'error'
  showHint = false,
  pipMessage = '',
  level = null,
  mathState = null,
}) {
  const board = level?.board || null;
  const activePos = PIP_PLATFORM_POSITIONS[pipStep] ?? PIP_PLATFORM_POSITIONS[0];
  const isCodeOrDebug = level?.mode === 'code' || level?.mode === 'debug';
  const isMath = level?.mode === 'math' || level?.mode === 'activity';
  const [isActivityAnimating, setIsActivityAnimating] = useState(false);

  const getPipStorySpeech = (q) => {
    if (!q) return `${level?.worldEmoji || '🌸'} Pick your answer!`;
    if (status === 'success') {
      if (q.visualType === 'plant-growth') return 'Look! It grew into a flower! 🌸';
      if (q.visualType === 'subtraction') return `${q.correctAnswer} left! Great job! 🎉`;
      return 'Yay! You found it! 🎉⭐';
    }
    if (showHint) {
      return q.visualType === 'counting'
        ? "Let's count 1 by 1 together! ✨"
        : 'Look closely at the glowing clue! 💡';
    }
    switch (q.visualType) {
      case 'compare':
        return 'Hmm... which group has more? 👀';
      case 'counting':
        return "Let's count each one together! 1, 2... 🔢";
      case 'addition':
        return 'Watch them join into my basket! 🧺';
      case 'subtraction':
        return 'Watch carefully as some fly away! 🎈';
      case 'plant-growth':
        return 'Watch our little seed grow! 🌱';
      default:
        return q.prompt;
    }
  };

  const effectiveMathPipState =
    status === 'success'
      ? PIP_STATES.CELEBRATING
      : status === 'error'
        ? PIP_STATES.CONFUSED
        : mathState?.isSpeaking
          ? PIP_STATES.EXPLAINING
          : showHint
            ? PIP_STATES.THINKING
            : isActivityAnimating
              ? mathState?.currentQuestion?.visualType === 'counting' ||
                mathState?.currentQuestion?.visualType === 'addition'
                ? PIP_STATES.COUNTING
                : mathState?.currentQuestion?.visualType === 'compare'
                  ? PIP_STATES.LOOKING
                  : PIP_STATES.CURIOUS
              : mathState?.pipMood || PIP_STATES.ENCOURAGING;

  const currentFrame = pipFrame || (board
    ? {
        r: board.start.r,
        c: board.start.c,
        dir: board.start.dir,
        action: 'idle',
        collected: [],
        jumped: false,
        bonked: false,
      }
    : null);

  const collectedSet = new Set(currentFrame?.collected || []);

  const bubbleText =
    status === 'success'
      ? level?.isBoss
        ? 'Bug Boss Defeated! 🎉👾'
        : isMath
          ? 'Yay! You did it! 🎉⭐'
          : isCodeOrDebug
            ? '⭐ Challenge Complete! Code passed! 🎉'
            : '⭐ Challenge Complete! Yay! 🎉'
      : status === 'running'
        ? isMath
          ? 'Great answer! ⭐🎉'
          : currentFrame?.action === 'turn_left' || currentFrame?.action === 'turn_right'
            ? 'Turning around! 💫'
            : currentFrame?.action === 'jump'
              ? 'Wheee! Jump! ✨'
              : currentFrame?.action === 'collect'
                ? 'Got a star! ⭐'
                : isCodeOrDebug
                  ? 'Running test cases...! ✨'
                  : 'Following your code...! ✨'
        : showHint
          ? getPipStorySpeech(mathState?.currentQuestion)
          : pipMessage ||
            (isMath
              ? getPipStorySpeech(mathState?.currentQuestion)
              : isCodeOrDebug
                ? `${level.worldEmoji || '✨'} ${level.topic} Challenge!`
                : level?.goalLabel || 'Help me reach the flag! 🌸');

  const tileThemeClass =
    level?.worldNumber === 2
      ? 'border-[#74BEEB] bg-[#D9F2FF]'
      : level?.worldNumber === 3
        ? 'border-[#C5A4EC] bg-[#F1E6FF]'
        : 'border-[#8AD173] bg-[#D6F3BE]';

  return (
    <div
      data-theme-isolated="true"
      className="relative h-full min-h-[340px] w-full overflow-hidden rounded-[2rem] border-3 border-[var(--theme-card-border)] bg-[#FDF1F8] shadow-[0_14px_32px_-8px_rgba(91,62,130,0.18)] sm:min-h-[380px] lg:min-h-[455px]"
    >
      {/* Pastel Sky & Soft Meadow Hills */}
      <svg
        viewBox="0 0 600 420"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="600" height="420" fill="#FBEFF9" />
        <path
          d="M0 280C120 232 245 250 360 278C468 302 535 262 600 245V420H0V280Z"
          fill="#EBDDFB"
        />
        <path
          d="M0 338C160 310 335 322 600 348V420H0V338Z"
          fill="#D4EEBC"
        />
        <path
          d="M0 372C185 358 410 360 600 378V420H0V372Z"
          fill="#BBE29D"
        />
      </svg>

      {/* Soft Cherry Blossom Canopy Top-Left */}
      <svg
        viewBox="0 0 180 170"
        fill="none"
        className="pointer-events-none absolute -top-2 -left-3 h-36 w-36 opacity-95"
        aria-hidden="true"
      >
        <path
          d="M0 140C24 108 42 78 58 50M36 86C62 74 86 66 108 64"
          stroke="#8B635C"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M0 74C0 34 28 0 82 0H122C132 14 130 36 114 46C121 60 110 78 92 78C83 92 62 94 46 84C30 92 10 88 0 74Z"
          fill="#FFB8D6"
          stroke="#45315D"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="58" cy="50" r="4.5" fill="#FFF7FB" stroke="#EC549D" strokeWidth="1.5" />
        <circle cx="92" cy="54" r="4" fill="#FFF7FB" stroke="#EC549D" strokeWidth="1.5" />
      </svg>

      {/* Subtle Clouds & Living Environment Accents */}
      <TinyCloudIcon className="animate-puff-cloud pointer-events-none absolute top-6 left-[34%] w-20 opacity-85" />
      <TinyCloudIcon className="animate-puff-cloud pointer-events-none absolute top-14 right-[10%] w-16 opacity-80" />
      <span
        aria-hidden="true"
        className="animate-puff-butterfly pointer-events-none absolute top-22 left-[24%] z-10 text-lg select-none opacity-85"
      >
        🦋
      </span>
      <StarSparkleIcon className="animate-puff-twinkle pointer-events-none absolute top-11 left-[58%] h-3.5 w-3.5 opacity-60" />

      {/* Top-Right Goal / Test Case Chip */}
      <div className="pointer-events-none absolute top-3.5 right-3.5 z-20 rounded-2xl border-2 border-[#E6D8FA] bg-[#FFFDF9]/92 px-3 py-1.5 text-right shadow-xs">
        <p className="text-[10px] font-extrabold tracking-wide uppercase text-[#8A71A8]">
          {isCodeOrDebug
            ? level.mode === 'debug'
              ? '👾 Bug Hunt Goal'
              : '🏰 Test Case'
            : `${level?.worldEmoji || '🌸'} Goal`}
        </p>
        <p className="font-[var(--font-display)] text-xs font-bold text-[#45315D]">
          {isCodeOrDebug
            ? level?.exampleLabel
            : board?.collectibles?.length
              ? `${level?.goalLabel} (${collectedSet.size}/${board.collectibles.length} ⭐)`
              : level?.goalLabel || 'Reach the flag'}
        </p>
      </div>

      {/* Compact Bottom Rewards Pill matching reference scene */}
      {level?.rewards && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-[#E6D8FA] bg-[#FFFDF9]/95 px-4 py-1 text-[11px] font-extrabold text-[#45315D] shadow-xs">
          <span className="text-[#8A71A8]">🎁 Rewards:</span>
          <span className="inline-flex items-center gap-1 text-[#8C581A]">
            <CoinIcon className="h-3.5 w-3.5 shrink-0" />+{level.rewards.coins}
          </span>
          <span className="text-[#36629B]">+{level.rewards.xp} XP</span>
          <span className="text-[#B9781D]">⭐</span>
        </div>
      )}

      {/* Simple Swaying Foreground Flowers */}
      <div className="pointer-events-none absolute bottom-3 left-6 flex items-end gap-3">
        <BlossomFlowerIcon className="animate-puff-plant-sway h-6 w-6" />
        <BlossomFlowerIcon className="animate-puff-plant-sway h-5 w-5" petalColor="#DCCBFF" />
      </div>
      <div className="pointer-events-none absolute right-7 bottom-3 flex items-end gap-2.5">
        <BlossomFlowerIcon className="animate-puff-plant-sway h-5 w-5" petalColor="#FFE68A" />
        <BlossomFlowerIcon className="animate-puff-plant-sway h-6 w-6" />
      </div>

      {/* INTERACTIVE LEARNING STAGE (All 5 Worlds) */}
      {isMath && mathState ? (
        <div className="relative z-20 flex h-full min-h-[340px] flex-col items-center justify-between gap-3 px-4 pt-15 pb-14 sm:min-h-[400px] lg:min-h-[455px]">
          <div className="flex w-full flex-1 items-center justify-center">
            <MathVisualStage
              question={mathState.currentQuestion}
              animKey={mathState.animKey}
              roundSolved={mathState.roundSolved}
              levelSolved={status === 'success'}
              showHint={showHint}
              pathSteps={mathState.pathSteps}
              pathFrame={mathState.pathFrame}
              onSelectOption={mathState.onSelectOption}
              onAnimatingChange={setIsActivityAnimating}
            />
          </div>

          {/* Participating Pip Companion standing on the meadow with Read-Aloud bubble */}
          <div className="self-start sm:pl-1">
            <PipLearningCompanion
              state={effectiveMathPipState}
              holdingUmbrella={mathState?.currentQuestion?.skyMode === 'rain'}
              holdingCupcake={status === 'success' && mathState?.currentQuestion?.visualType === 'money'}
              bubbleText={bubbleText}
              onSpeakBubble={mathState.onReadAloud}
            />
          </div>
        </div>
      ) : board && currentFrame ? (
        <div className="relative z-20 flex h-full min-h-[340px] flex-col items-center justify-center px-4 pt-16 pb-16 sm:min-h-[380px] lg:min-h-[455px]">
          {/* Pip Floating Speech Bubble */}
          <div className="mb-3 max-w-[270px] rounded-2xl border-2 border-[#E3D1FA] bg-[#FFF9F3]/95 px-3.5 py-1.5 text-center shadow-sm">
            <p className="font-[var(--font-display)] text-xs font-bold text-[#45315D]">
              {bubbleText}
            </p>
          </div>

          <div
            role="grid"
            aria-label="Pip adventure board"
            className="relative rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/55 p-3 shadow-inner backdrop-blur-[1px]"
            style={{
              width: 'min(92%, 440px)',
              aspectRatio: `${board.cols} / ${board.rows}`,
            }}
          >
            {/* Stepping Stone Tiles Grid */}
            <div
              className="grid h-full w-full gap-2"
              style={{
                gridTemplateColumns: `repeat(${board.cols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${board.rows}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: board.rows * board.cols }, (_, idx) => {
                const r = Math.floor(idx / board.cols);
                const c = idx % board.cols;
                const isTile = !board.tiles || board.tiles.some(([tr, tc]) => tr === r && tc === c);
                const obstacle = board.obstacles?.find((o) => o.r === r && o.c === c);
                const collectible = board.collectibles?.find((item) => item.r === r && item.c === c);
                const isCollected = collectible && (collectedSet.has(`${r},${c}`) || status === 'success');
                const isGoal = board.goal.r === r && board.goal.c === c;
                const isStart = board.start.r === r && board.start.c === c;

                if (!isTile) {
                  return <div key={`${r}-${c}`} className="pointer-events-none" />;
                }

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`relative flex items-center justify-center rounded-2xl border-2 shadow-xs transition-colors ${
                      obstacle
                        ? 'border-[#C5A4EC] bg-[#E8E2F9]'
                        : isGoal
                          ? 'border-[#F2B8D4] bg-[#FFEBF4]'
                          : tileThemeClass
                    }`}
                  >
                    {isStart && !isGoal && (
                      <span className="absolute bottom-1 left-1.5 text-[9px] font-extrabold uppercase text-[#5B3E82]/60">
                        Start
                      </span>
                    )}

                    {/* Obstacle visual */}
                    {obstacle && (
                      <span
                        className="text-xl select-none sm:text-2xl"
                        title={obstacle.type === 'puddle' ? 'Garden puddle (jump!)' : 'Rock obstacle'}
                      >
                        {obstacle.type === 'puddle' ? '💧' : '🪨'}
                      </span>
                    )}

                    {/* Star Collectible */}
                    {collectible && !isCollected && (
                      <StarSparkleIcon
                        className="animate-puff-twinkle h-6 w-6 sm:h-7 sm:w-7"
                        fill="#FFD66B"
                        stroke="#B9781D"
                      />
                    )}
                    {collectible && isCollected && (
                      <span className="rounded-full bg-[#ECFFF2] px-1.5 py-0.5 text-[10px] font-extrabold text-[#237443]">
                        ✓⭐
                      </span>
                    )}

                    {/* Destination Flag / Gate */}
                    {isGoal && (
                      <span
                        className={`text-xl select-none sm:text-2xl ${
                          status === 'success' ? 'scale-115' : ''
                        }`}
                        title={board.goal.type === 'gate' ? 'Portal Gate' : 'Goal Flag'}
                      >
                        {board.goal.type === 'gate' ? '⛩️' : '🏁'}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Smooth Animated Pip Positioned Directly Over Active Cell */}
            <div
              data-pip-pos={`${currentFrame.r},${currentFrame.c}`}
              data-pip-dir={currentFrame.dir}
              style={{
                width: `${100 / board.cols}%`,
                height: `${100 / board.rows}%`,
                left: `${(currentFrame.c / board.cols) * 100}%`,
                top: `${(currentFrame.r / board.rows) * 100}%`,
              }}
              className={`pointer-events-none absolute z-30 flex items-center justify-center p-1 transition-all duration-240 ease-out ${
                currentFrame.jumped ? '-translate-y-4 scale-110' : ''
              } ${currentFrame.bonked ? 'translate-x-1 rotate-6' : ''}`}
            >
              <PipMiniSprite status={status} showHint={showHint} facing={currentFrame.dir} />
              <span
                aria-label={`Facing ${currentFrame.dir}`}
                className="absolute right-1 bottom-1 rounded-full border border-[#DFCEFA] bg-[#FFFDF9]/95 px-1.5 py-0.2 text-[10px] font-extrabold text-[#5B3E82] shadow-2xs"
              >
                {DIR_ARROW[currentFrame.dir] || '→'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* SCENIC PLATFORMS VIEW (Worlds 4–5 Code & Debugging Trace Playback) */
        <>
          {/* Cozy Wooden {</>} Chalkboard inside garden scene */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[16%] bottom-[38%] z-10 hidden sm:block"
          >
            <svg viewBox="0 0 110 92" fill="none" className="h-20 w-24 drop-shadow-sm">
              <line x1="25" y1="74" x2="18" y2="90" stroke="#8B635C" strokeWidth="5" strokeLinecap="round" />
              <line x1="85" y1="74" x2="92" y2="90" stroke="#8B635C" strokeWidth="5" strokeLinecap="round" />
              <rect x="8" y="8" width="94" height="66" rx="10" fill="#2F2442" stroke="#9B6E5C" strokeWidth="5" />
              <text
                x="55"
                y="49"
                textAnchor="middle"
                fill="#FFF7FA"
                fontSize="22"
                fontWeight="800"
                fontFamily="monospace"
              >
                {'{</>}' }
              </text>
            </svg>
          </div>

          {[
            { stepNeeded: 1, left: '36%', bottom: '58%' },
            { stepNeeded: 2, left: '58%', bottom: '53%' },
            { stepNeeded: 3, left: '76%', bottom: '63%' },
          ].map((star, idx) => {
            const collected = pipStep >= star.stepNeeded || status === 'success';
            return (
              <div
                key={idx}
                style={{ left: star.left, bottom: star.bottom }}
                className={`animate-puff-twinkle pointer-events-none absolute z-20 -translate-x-1/2 transition-transform duration-300 ${
                  collected ? 'scale-115' : 'opacity-90'
                }`}
              >
                <StarSparkleIcon
                  className="h-7 w-7 drop-shadow-xs"
                  fill={collected ? '#FFD66B' : '#FFF4C8'}
                  stroke="#B9781D"
                />
              </div>
            );
          })}

          <div className="absolute bottom-[18%] left-[4%] w-[21%]">
            <FloatingPlatform widthClass="w-full" hasFlower hasCrystal />
          </div>
          <div className="absolute bottom-[28%] left-[27%] w-[18%]">
            <FloatingPlatform widthClass="w-full" hasFlower={false} />
          </div>
          <div className="absolute bottom-[23%] left-[49%] w-[18%]">
            <FloatingPlatform widthClass="w-full" hasFlower />
          </div>
          <div className="absolute right-[4%] bottom-[32%] w-[24%]">
            <div className="pointer-events-none absolute -top-14 right-5 z-20 flex flex-col items-center">
              <svg viewBox="0 0 64 76" fill="none" className="h-16 w-14">
                <line x1="14" y1="6" x2="14" y2="72" stroke="#45315D" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="14" cy="6" r="4.5" fill="#FFD66B" stroke="#45315D" strokeWidth="2.2" />
                <path
                  d="M16 10H56L47 22L56 34H16V10Z"
                  fill={status === 'success' ? '#FFD66B' : '#EC549D'}
                  stroke="#45315D"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <FloatingPlatform widthClass="w-full" hasFlower />
          </div>

          <div
            style={{ left: activePos.left, bottom: activePos.bottom }}
            className={`pointer-events-none absolute z-30 -translate-x-1/2 transition-all duration-300 ease-out ${
              status === 'success' ? '-translate-y-2' : ''
            }`}
          >
            <div
              className={`absolute -top-12 w-max max-w-[210px] rounded-2xl border-2 border-[#E3D1FA] bg-[#FFF9F3]/95 px-3 py-1.5 text-center shadow-sm ${
                pipStep === 0
                  ? 'left-0'
                  : pipStep === 3
                    ? 'right-0'
                    : 'left-1/2 -translate-x-1/2'
              }`}
            >
              <p className="font-[var(--font-display)] text-xs font-bold leading-snug text-[#45315D]">
                {bubbleText}
              </p>
              <span
                aria-hidden="true"
                className={`absolute -bottom-1.5 h-3 w-3 rotate-45 border-r-2 border-b-2 border-[#E3D1FA] bg-[#FFF9F3] ${
                  pipStep === 0
                    ? 'left-7'
                    : pipStep === 3
                      ? 'right-7'
                      : 'left-1/2 -translate-x-1/2'
                }`}
              />
            </div>
            <PipMiniSprite status={status} showHint={showHint} />
          </div>
        </>
      )}
    </div>
  );
}
