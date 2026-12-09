import React from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import GameButton from '../common/GameButton';
import PipLearningCompanion, { PIP_STATES } from './PipLearningCompanion';
import { CoinIcon } from '../common/GameIcon';
import { soundManager } from '../../utils/soundManager';
import { MathShapeSvg } from './MathVisualStage';

export function getShortInstruction(question) {
  if (!question) return 'Tap your answer!';
  if (question.shortInstruction) return question.shortInstruction;
  switch (question.visualType) {
    case 'compare':
      return question.mode === 'bigger'
        ? 'Tap the bigger number!'
        : 'Tap the matching number!';
    case 'counting':
      return 'Count and tap the number!';
    case 'addition':
      return 'Tap the total altogether!';
    case 'subtraction':
      return 'Tap how many are left!';
    case 'shape-pick':
      return 'Drag or tap the matching shape!';
    case 'shape-sides':
    case 'shape-object':
      return 'Tap the matching shape or number!';
    case 'pattern':
    case 'sequence':
    case 'sequence-cards':
      return 'Tap what comes next!';
    case 'memory-match':
      return 'Peek at cards and pick the pair!';
    case 'letter-match':
      return 'Tap the matching little letter!';
    default:
      return question.type === 'path-puzzle'
        ? 'Tap arrows to guide Pip!'
        : 'Tap the right answer!';
  }
}

function getSuccessExplanation(question) {
  if (!question) return 'You solved it!';
  if (question.visualType === 'compare') {
    const big = Math.max(question.leftNumber || 0, question.rightNumber || 0);
    const small = Math.min(question.leftNumber || 0, question.rightNumber || 0);
    return `${big} is bigger than ${small}!`;
  }
  if (question.visualType === 'addition') {
    return `${question.leftCount} + ${question.rightCount} = ${question.correctAnswer}!`;
  }
  if (question.visualType === 'subtraction') {
    return `${question.totalCount} − ${question.removeCount} = ${question.correctAnswer}!`;
  }
  return question.hint || 'Great thinking!';
}

export default function MathChallengePanel({
  questions = [],
  questionIndex = 0,
  selectedOption = null,
  roundSolved = false,
  isLevelSolved = false,
  status = 'idle',
  gentleFeedback = '',
  showHint = false,
  hintText = '',
  onSelectOption,
  onNextQuestion,
  pathSteps = [],
  onAddPathStep,
  onUndoPathStep,
  onRunPath,
  onOpenSolution,
  onReset,
  rewards = { xp: 50, coins: 20, stars: 3 },
  earnedStars = 3,
  isReplay = false,
  level = null,
  onNextLevel,
}) {
  const currentQuestion = questions[questionIndex] || null;
  const options = currentQuestion?.options || [];
  const isPathPuzzle = currentQuestion?.type === 'path-puzzle';
  const hasMoreRounds = questionIndex + 1 < questions.length;
  const roundXp = Math.max(10, Math.round((rewards?.xp || 50) / Math.max(1, questions.length)));
  const roundCoins = Math.max(5, Math.round((rewards?.coins || 20) / Math.max(1, questions.length)));

  return (
    <div className="flex flex-1 flex-col justify-between gap-3">
      {/* Progress Dots Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#E6D8FA] bg-[#FAF6FF] px-3.5 py-2">
        <span className="font-[var(--font-display)] text-xs font-bold text-[#5B3E82]">
          Activity {Math.min(questionIndex + 1, Math.max(1, questions.length))} of{' '}
          {Math.max(1, questions.length)}
        </span>

        <div className="flex items-center gap-1.5" aria-label="Question progress">
          {questions.map((q, idx) => {
            const isDone =
              isLevelSolved ||
              idx < questionIndex ||
              (idx === questionIndex && roundSolved);
            const isCurrent = idx === questionIndex && !isLevelSolved;
            return (
              <span
                key={q.id || idx}
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 text-[11px] font-extrabold transition-all ${
                  isDone
                    ? 'border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
                    : isCurrent
                      ? 'border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
                      : 'border-[#DFCEFA] bg-white text-[#8A71A8]'
                }`}
              >
                {isDone ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : idx + 1}
              </span>
            );
          })}
        </div>
      </div>

      {/* Main Answer & Feedback Card */}
      <div className="flex flex-1 flex-col justify-center gap-3 rounded-3xl border-2 border-[#E6D8FA] bg-[#F8F3FF]/70 p-4">
        {isPathPuzzle ? (
          <>
            <div className="mx-auto rounded-full border border-[#EFE3FA] bg-white px-4 py-1 text-center font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82]">
              {getShortInstruction(currentQuestion)}
            </div>
            <div className="mx-auto grid max-w-[260px] grid-cols-4 gap-2.5">
              {[
                { dir: 'LEFT', icon: '⬅️', label: 'Left' },
                { dir: 'UP', icon: '⬆️', label: 'Up' },
                { dir: 'DOWN', icon: '⬇️', label: 'Down' },
                { dir: 'RIGHT', icon: '➡️', label: 'Right' },
              ].map((btn) => (
                <button
                  key={btn.dir}
                  type="button"
                  disabled={status === 'running' || isLevelSolved || roundSolved}
                  onClick={() => {
                    soundManager.play('click');
                    onAddPathStep?.(btn.dir);
                  }}
                  aria-label={`Move ${btn.label}`}
                  className="flex h-15 cursor-pointer flex-col items-center justify-center rounded-2xl border-3 border-[#DFCEFA] bg-[#FFFDF9] font-[var(--font-display)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#EC549D] hover:bg-[#FFF5FA] active:translate-y-0.5 disabled:opacity-60"
                >
                  <span className="text-2xl leading-none">{btn.icon}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                disabled={pathSteps.length === 0 || status === 'running' || roundSolved}
                onClick={() => {
                  soundManager.play('click');
                  onUndoPathStep?.();
                }}
                className="min-h-[44px] cursor-pointer rounded-full border-2 border-[#DFCEFA] bg-white px-4 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] hover:bg-[#F5EEFF] disabled:opacity-50"
              >
                Undo
              </button>
              <GameButton
                variant="primary"
                size="sm"
                silent
                disabled={pathSteps.length === 0 || status === 'running' || roundSolved}
                onClick={() => onRunPath?.()}
                className="px-5 py-2 text-sm"
              >
                <span>Go Pip! 🐰</span>
              </GameButton>
            </div>
          </>
        ) : (
          <>
            <div className="mx-auto rounded-full border border-[#EFE3FA] bg-white px-5 py-1.5 text-center shadow-2xs">
              <p className="font-[var(--font-display)] text-sm font-extrabold text-[#45315D] sm:text-base">
                {getShortInstruction(currentQuestion)}
              </p>
            </div>

            <div
              className={`grid gap-3 ${
                options.length === 2
                  ? 'grid-cols-2'
                  : options.some((opt) => {
                        const isObj = typeof opt === 'object' && opt !== null;
                        const label = isObj ? String(opt.label ?? '') : String(opt);
                        return Boolean(isObj && opt.shape) || label.length > 5;
                      })
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-3'
              }`}
            >
              {options.map((opt) => {
                const isObj = typeof opt === 'object' && opt !== null;
                const value = isObj ? opt.value : String(opt);
                const label = isObj ? opt.label : String(opt);
                const shape = isObj ? opt.shape : null;

                const isPicked = selectedOption === value;
                const isRight =
                  (roundSolved || isLevelSolved) &&
                  value.toLowerCase() ===
                    String(currentQuestion?.correctAnswer || '').toLowerCase();
                const isGentleTryAgain = isPicked && status === 'error';

                return (
                  <button
                    key={value}
                    type="button"
                    disabled={status === 'running' || isLevelSolved || roundSolved}
                    onClick={() => {
                      soundManager.play('click');
                      onSelectOption?.(value);
                    }}
                    aria-label={`Choose ${label}`}
                    className={`group relative flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-3xl border-3 px-3 py-3 font-[var(--font-display)] shadow-sm transition-all duration-150 active:translate-y-0.5 disabled:cursor-default ${
                      isRight
                        ? 'animate-puff-basket-bounce scale-[1.03] border-[#EC549D] bg-gradient-to-b from-[#FFF3F9] to-[#FFE1F0] text-[#B82D6F] shadow-[0_0_20px_rgba(236,84,157,0.35)] ring-3 ring-[#F4B3D1]/60'
                        : isGentleTryAgain
                          ? 'animate-puff-gentle-wiggle border-[#F2B86B] bg-[#FFF8E6] text-[#8A540E]'
                          : 'border-[#DFCEFA] bg-[#FFFDF9] text-[#45315D] hover:-translate-y-0.5 hover:border-[#EC549D] hover:bg-[#FFF5FA]'
                    }`}
                  >
                    {isRight && (
                      <span
                        aria-hidden="true"
                        className="animate-puff-sparkle-pop pointer-events-none absolute -top-2.5 right-1 text-lg"
                      >
                        ✨
                      </span>
                    )}
                    {shape ? (
                      <>
                        <MathShapeSvg shape={shape} className="h-12 w-12" />
                        <span className="text-sm font-bold">{label}</span>
                      </>
                    ) : (
                      <span
                        className={`font-extrabold leading-tight ${
                          label.length > 6
                            ? 'text-base sm:text-lg'
                            : 'text-3xl sm:text-4xl'
                        }`}
                      >
                        {label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Celebratory Feedback + Reward Panel when Right */}
        {(roundSolved || isLevelSolved) && (
          <div
            aria-live="polite"
            className="animate-puff-item-pop flex flex-col gap-2.5 rounded-3xl border-2 border-[#A6DFB8] bg-gradient-to-r from-[#FFFDF9] via-[#FFF6FA] to-[#F3FFF7] p-3.5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <PipLearningCompanion
                state={PIP_STATES.HAPPY}
                className="h-auto w-14 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="font-[var(--font-display)] text-lg font-extrabold text-[#B82D6F]">
                  Yay! Correct! 🎉
                </p>
                <p className="text-xs font-bold text-[#5B3E82] sm:text-sm">
                  {getSuccessExplanation(currentQuestion)}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-extrabold">
                  <span className="rounded-full border border-[#B8DEF9] bg-[#EFF8FF] px-3 py-0.5 text-[#36629B]">
                    ✨ +{roundXp} XP
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#F2D99A] bg-[#FFF8DF] px-3 py-0.5 text-[#8C581A]">
                    <CoinIcon className="h-3.5 w-3.5" />+{roundCoins} Coins
                  </span>
                </div>
              </div>
            </div>

            {hasMoreRounds && !isLevelSolved && (
              <button
                type="button"
                onClick={() => {
                  soundManager.play('click');
                  onNextQuestion?.();
                }}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-2 border-[#B69DF5] bg-gradient-to-b from-[#9F82F6] to-[#7F61DF] px-5 py-2.5 font-[var(--font-display)] text-sm font-bold text-white shadow-[0_6px_14px_-4px_rgba(127,97,223,0.42)] transition-all hover:from-[#AC90FA] hover:to-[#8B6EE9] active:scale-95"
              >
                <span>Next Activity</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* Gentle Try-Again Feedback when Incorrect (never punishing) */}
        {!roundSolved && !isLevelSolved && (
          <div
            aria-live="polite"
            className={`min-h-[44px] rounded-2xl border px-3.5 py-2 text-center transition-colors ${
              gentleFeedback
                ? 'border-[#F2D99A] bg-[#FFF8E6]'
                : 'border-[#E6D8FA] bg-[#FFFDF9]'
            }`}
          >
            {gentleFeedback ? (
              <p className="text-xs font-extrabold text-[#8A540E] sm:text-sm">
                🌸 Not quite! {gentleFeedback}
              </p>
            ) : (
              <p className="text-xs font-bold text-[#7D639B]">
                Take your time and tap the answer that matches! ✨
              </p>
            )}
          </div>
        )}
      </div>

      {/* Hint Box */}
      {showHint && !isLevelSolved && !roundSolved && (
        <div className="rounded-2xl border-2 border-[#E9C98E] bg-[#FFF8E2] px-4 py-2 text-xs font-bold text-[#6A4A17]">
          <span className="mr-1 font-extrabold">💡 Hint:</span>
          {currentQuestion?.hint || hintText}
        </div>
      )}

      {/* Secondary Controls: Show Solution | Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundManager.play('click');
              onOpenSolution?.();
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#D7ECFC] bg-[#F2F9FF] px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#36629B] shadow-xs transition-all duration-150 hover:bg-[#E4F3FF] active:translate-y-0.5 sm:text-sm"
          >
            <span>📖 Show Solution</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.play('click');
              onReset?.();
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E6D8FA] bg-[#FFFDF9] px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] shadow-xs transition-all duration-150 hover:border-[#F4B3D1] hover:bg-[#FFE6F1] hover:text-[#B82D6F] active:translate-y-0.5 sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Final Level Complete Banner */}
      {isLevelSolved && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#8ADBA3] bg-[#ECFFF2] px-4 py-3 shadow-sm">
          <div>
            <p className="font-[var(--font-display)] text-base font-bold text-[#1E6B3E]">
              {level?.levelInWorld === level?.totalLevelsInWorld
                ? `✨ Level Complete! 🎉 ${level.worldName} Complete!`
                : '✨ Level Complete!'}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="rounded-full bg-[#FFE6F1] px-2.5 py-0.5 text-[#B82D6F]">
                {'⭐ '.repeat(Math.max(1, Math.min(3, earnedStars))).trim()}
              </span>
              {!isReplay ? (
                <>
                  <span className="rounded-full bg-[#DFF2FF] px-2.5 py-0.5 text-[#36629B]">
                    +{rewards.xp} XP
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7D6] px-2.5 py-0.5 text-[#8C581A]">
                    <CoinIcon className="h-3.5 w-3.5" />+{rewards.coins} Coins
                  </span>
                </>
              ) : (
                <span className="rounded-full bg-[#EDE4FA] px-2.5 py-0.5 text-[#5B3E82]">
                  Replay Cleared ✓
                </span>
              )}
            </div>
          </div>

          <GameButton
            variant="primary"
            size="sm"
            onClick={onNextLevel}
            className="px-4 py-2 text-sm"
          >
            <span>
              {level?.levelInWorld === level?.totalLevelsInWorld
                ? (level?.worldNumber || 1) >= 5
                  ? 'Back to Worlds'
                  : 'Next World'
                : 'Next Level'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </GameButton>
        </div>
      )}
    </div>
  );
}
