import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Flame, Heart, Star } from 'lucide-react';
import { BuddyCharacter, BuddyPortrait } from '../characters/BuddyCharacter';
import { resolveQuestionMood } from '../../data/characterMoods';
import PdfDesktopHeader from '../layout/PdfDesktopHeader';
import ThemeSceneGround from '../themes/ThemeSceneGround';

/**
 * Positive child-friendly copy helper avoiding failure/exam phrasing.
 */
function buildSummaryHeadline(correctCount, totalCount) {
  const safeTotal = Math.max(1, totalCount || 1);
  const ratio = correctCount / safeTotal;

  if (correctCount === safeTotal) {
    return `You got ${correctCount} out of ${safeTotal} right. Perfect!`;
  }
  if (ratio >= 0.75) {
    return `You got ${correctCount} out of ${safeTotal} right. Super!`;
  }
  if (ratio >= 0.5) {
    return `You got ${correctCount} out of ${safeTotal} right. Nice work!`;
  }
  if (correctCount > 0) {
    return `You got ${correctCount} out of ${safeTotal} right. Keep going!`;
  }
  return `You finished all ${safeTotal} puzzles! Keep going!`;
}

/**
 * Animated star counter giving a brief satisfying upward count on mount.
 */
function AnimatedStarNumber({ target }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const cleanTarget = Math.max(0, Number(target) || 0);
    if (cleanTarget === 0) {
      setDisplay(0);
      return undefined;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(cleanTarget);
      return undefined;
    }

    let current = 0;
    const step = Math.max(1, Math.ceil(cleanTarget / 12));
    const timer = window.setInterval(() => {
      current = Math.min(cleanTarget, current + step);
      setDisplay(current);
      if (current >= cleanTarget) {
        window.clearInterval(timer);
      }
    }, 38);

    return () => window.clearInterval(timer);
  }, [target]);

  return <>+{display}</>;
}

/**
 * Phase 6 Round Complete screen:
 * - Mobile (< 768px): Exact PDF Page 6 portrait layout (Header, Proud Buddy, Score/Stars/Streak, Retry Practice, Continue)
 * - Desktop (>= 768px): Top navbar + Left celebrating Buddy in Theme Scenery + Right Summary & Rewards card
 */
export default function RoundCompleteView({
  roundNumber = 1,
  correctCount = 4,
  totalCount = 5,
  starsEarned = 20,
  streakDays = 3,
  hearts = 5,
  missedQuestion = null,
  remainingMistakesCount = 0,
  retriedSuccess = false,
  buddy,
  theme,
  onBackToMap,
  onRetryMissed,
  onContinue,
}) {
  const [isContinuing, setIsContinuing] = useState(false);
  const continuedRef = useRef(false);

  const isSpace = theme?.id === 'space';
  const primaryBtnBg = theme?.pdf?.accentColor || '#EC4899';
  const buddyId = buddy?.id || 'bunny';
  const buddyName = buddy?.name || 'Pip';
  const summaryCopy = buildSummaryHeadline(correctCount, totalCount);

  const handleSingleContinue = () => {
    if (continuedRef.current || isContinuing) return;
    continuedRef.current = true;
    setIsContinuing(true);
    onContinue?.();
  };

  const retryLabel =
    missedQuestion?.visual?.equation ||
    missedQuestion?.prompt ||
    'that puzzle';

  const summaryCards = (
    <div className="grid w-full grid-cols-3 gap-2.5 sm:gap-3">
      {/* CORRECT */}
      <div className="animate-puff-item-pop flex flex-col items-center rounded-2xl border-2 border-[#BBF7D0] bg-[#ECFDF5] px-2 py-3.5 text-center shadow-xs">
        <span className="flex items-center gap-1 font-[var(--font-display)] text-2xl font-extrabold text-[#15803D] tabular-nums">
          <CheckCircle2 className="h-5 w-5 text-[#22C55E]" />
          <span>
            {correctCount}/{totalCount}
          </span>
        </span>
        <span className="mt-0.5 text-[11px] font-extrabold tracking-wide text-[#166534] uppercase">
          CORRECT
        </span>
      </div>

      {/* STARS */}
      <div className="animate-puff-item-pop flex flex-col items-center rounded-2xl border-2 border-[#FDE68A] bg-[#FFFBEB] px-2 py-3.5 text-center shadow-xs">
        <span className="flex items-center gap-1 font-[var(--font-display)] text-2xl font-extrabold text-[#B45309] tabular-nums">
          <Star className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
          <span>
            <AnimatedStarNumber target={starsEarned} />
          </span>
        </span>
        <span className="mt-0.5 text-[11px] font-extrabold tracking-wide text-[#92400E] uppercase">
          STARS
        </span>
      </div>

      {/* STREAK */}
      <div className="animate-puff-item-pop flex flex-col items-center rounded-2xl border-2 border-[#FBCFE8] bg-[#FDF2F8] px-2 py-3.5 text-center shadow-xs">
        <span className="flex items-center gap-1 font-[var(--font-display)] text-xl font-extrabold text-[#BE185D] sm:text-2xl">
          <Flame className="h-5 w-5 fill-[#F97316] text-[#EA580C]" />
          <span>
            {streakDays} {streakDays === 1 ? 'day' : 'days'}
          </span>
        </span>
        <span className="mt-0.5 text-[11px] font-extrabold tracking-wide text-[#9D174D] uppercase">
          STREAK
        </span>
      </div>
    </div>
  );

  const retrySection = missedQuestion ? (
    <button
      type="button"
      onClick={onRetryMissed}
      className="group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border-2 border-[#E9DDF8] bg-white p-3.5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#EC4899]/50 active:scale-[0.98]"
    >
      <BuddyPortrait
        buddyId={buddyId}
        mood="happy"
        className="h-12 w-12 shrink-0 rounded-2xl border-2 border-[#F5EEFF] shadow-2xs"
      />
      <div className="min-w-0 flex-1">
        <span className="block font-[var(--font-display)] text-sm font-extrabold leading-snug text-[#231D3F]">
          Let&apos;s try{' '}
          <span className="text-[#EC4899]">{retryLabel}</span>{' '}
          once more with {buddyName}!
        </span>
        {remainingMistakesCount > 1 && (
          <span className="mt-0.5 block text-[11px] font-bold text-[#6E5C89]">
            {remainingMistakesCount} puzzles ready to practice
          </span>
        )}
      </div>
      <span className="shrink-0 rounded-full bg-[#FAF5FF] px-3 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#7C3AED] group-hover:bg-[#F3E8FF]">
        Practice
      </span>
    </button>
  ) : (
    <div className="flex w-full items-center gap-3.5 rounded-2xl border-2 border-[#BBF7D0] bg-[#ECFDF5] p-3.5 text-left shadow-xs">
      <BuddyPortrait
        buddyId={buddyId}
        mood="excited"
        className="h-12 w-12 shrink-0 rounded-2xl border-2 border-white shadow-2xs"
      />
      <span className="font-[var(--font-display)] text-sm font-extrabold leading-snug text-[#15803D]">
        {retriedSuccess
          ? `Woohoo! You practiced and mastered it with ${buddyName}!`
          : `Awesome focus! Every puzzle solved with ${buddyName}!`}
      </span>
    </div>
  );

  return (
    <div
      data-theme-isolated="true"
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden transition-colors duration-300"
      style={{ backgroundColor: theme?.pdf?.questionBg || '#F7EEFC' }}
    >
      {/* Shared Scenic Theme Atmosphere */}
      <ThemeSceneGround themeId={theme?.id || 'bunny'} showHills showCastle />

      {/* Desktop Top Nav (>= 768px) */}
      <PdfDesktopHeader />

      {/* =================================================================
          MOBILE ROUND COMPLETE (< 768px) — Matches PDF Page 6
         ================================================================= */}
      <div className="relative z-10 mx-auto flex w-full max-w-[430px] flex-1 flex-col justify-between gap-4 px-4 pt-4 pb-7 md:hidden">
        {/* Top Back | Completed 100% Progress | Hearts */}
        <header className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToMap || handleSingleContinue}
            aria-label="Back to Lesson Map"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#231D3F] shadow-xs transition-transform active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.6} />
          </button>

          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-white/85 shadow-inner">
            <div className="h-full w-full rounded-full bg-[#22C55E]" />
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-xs tabular-nums">
            <Heart className="h-4 w-4 fill-[#F43F5E] text-[#F43F5E]" />
            <span>{hearts}</span>
          </span>
        </header>

        {/* Celebration Hero: Stars + Proud Buddy */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-1 flex items-center justify-center gap-3">
            {[1, 2, 3].map((idx) => (
              <Star
                key={idx}
                className={`${idx === 2 ? '-translate-y-2 h-11 w-11' : 'h-8 w-8'} fill-[#FACC15] text-[#D97706] drop-shadow-xs`}
                strokeWidth={2}
              />
            ))}
          </div>

          <BuddyCharacter
            buddyId={buddyId}
            mood={resolveQuestionMood({ roundState: 'complete' })}
            className="h-auto w-[144px] drop-shadow-md"
          />

          <h1
            className="mt-2 font-[var(--font-display)] text-3xl font-extrabold"
            style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}
          >
            <span className="mr-1 text-[#FACC15]" aria-hidden="true">✨</span>
            Round {roundNumber} done!
            <span className="ml-1 text-[#FACC15]" aria-hidden="true">✨</span>
          </h1>
          <p
            className="mt-1 text-base font-bold"
            style={{ color: isSpace ? '#CBD5E1' : '#5E5278' }}
          >
            {summaryCopy}
          </p>
        </div>

        {/* Score Cards + Retry Practice + CONTINUE */}
        <div className="flex flex-col gap-3.5">
          {summaryCards}
          {retrySection}

          <button
            type="button"
            disabled={isContinuing}
            onClick={handleSingleContinue}
            style={{ backgroundColor: primaryBtnBg }}
            className="min-h-[56px] w-full cursor-pointer rounded-full px-6 py-3.5 font-[var(--font-display)] text-lg font-extrabold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(236,72,153,0.48)] transition-transform hover:brightness-105 active:scale-[0.98] disabled:opacity-65"
          >
            {isContinuing ? 'LOADING...' : 'CONTINUE'}
          </button>
        </div>
      </div>

      {/* =================================================================
          DESKTOP CELEBRATION (>= 768px) — Matches Phase 6 Desktop Reference
         ================================================================= */}
      <div className="relative z-10 mx-auto hidden w-full max-w-[1140px] flex-1 items-center justify-center px-6 py-8 md:flex">
        <div className="grid w-full grid-cols-12 items-center gap-8">
          {/* Left: Prominent Cheering Proud Buddy */}
          <div className="col-span-5 flex flex-col items-center justify-center">
            <div className="mb-2 flex items-end gap-3">
              {[1, 2, 3].map((idx) => (
                <Star
                  key={idx}
                  className={`${idx === 2 ? '-translate-y-2 h-14 w-14' : 'h-10 w-10'} fill-[#FACC15] text-[#D97706] drop-shadow-sm`}
                  strokeWidth={2.2}
                />
              ))}
            </div>
            <BuddyCharacter
              buddyId={buddyId}
              mood={resolveQuestionMood({ roundState: 'complete' })}
              className="h-auto w-[210px] drop-shadow-[0_16px_26px_rgba(30,27,75,0.22)] lg:w-[240px]"
            />
          </div>

          {/* Right: Frosted White Summary & Rewards Card */}
          <div className="col-span-7 flex flex-col gap-5 rounded-[2.5rem] bg-white/95 p-7 shadow-[0_22px_54px_-14px_rgba(30,27,75,0.22)] backdrop-blur-sm lg:p-8">
            <div className="text-center">
              <h1 className="font-[var(--font-display)] text-4xl font-extrabold text-[#231D3F]">
                <span className="mr-2 text-[#FACC15]" aria-hidden="true">✨</span>
                Round {roundNumber} done!
                <span className="ml-2 text-[#FACC15]" aria-hidden="true">✨</span>
              </h1>
              <p className="mt-1.5 text-lg font-bold text-[#5E5278]">
                {summaryCopy}
              </p>
            </div>

            {summaryCards}
            {retrySection}

            <button
              type="button"
              disabled={isContinuing}
              onClick={handleSingleContinue}
              style={{ backgroundColor: primaryBtnBg }}
              className="min-h-[58px] w-full cursor-pointer rounded-full px-8 py-4 font-[var(--font-display)] text-xl font-extrabold tracking-wide text-white shadow-[0_12px_28px_-6px_rgba(236,72,153,0.5)] transition-transform hover:brightness-105 active:scale-[0.98] disabled:opacity-65"
            >
              {isContinuing ? 'LOADING...' : 'CONTINUE'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
