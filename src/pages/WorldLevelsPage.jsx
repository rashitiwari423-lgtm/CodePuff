import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Lock, Play, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';
import { findExactPdfWorldById } from '../data/curriculumData';
import { BuddyCharacter } from '../components/characters/BuddyCharacter';
import { TinyBunnyIcon } from '../components/common/GameIcon';
import PdfDesktopHeader from '../components/layout/PdfDesktopHeader';
import ThemeSceneGround from '../components/themes/ThemeSceneGround';

function getIslandPalette(themeId, isLocked) {
  if (isLocked) {
    return {
      top: '#E2D8F2',
      side: '#C8BFE0',
      dot: '#94A3B8',
    };
  }
  switch (themeId) {
    case 'space':
      return { top: '#6366F1', side: '#312E81', dot: '#C7D2FE' };
    case 'ocean':
      return { top: '#2DD4BF', side: '#0E7490', dot: '#CCFBF1' };
    case 'unicorn':
      return { top: '#86EFAC', side: '#C4B5FD', dot: '#F472B6' };
    case 'hero':
    case 'bunny':
    default:
      return { top: '#63C776', side: '#D4B08C', dot: '#16A34A' };
  }
}

const COMPLETED_CUBE_COLORS = ['#EC4899', '#F59E0B', '#3B82F6', '#10B981'];

function FloatingIslandBase({ themeId, isLocked, widthClass = 'w-[116px] md:w-[138px]' }) {
  const pal = getIslandPalette(themeId, isLocked);
  return (
    <svg
      viewBox="0 0 140 54"
      fill="none"
      className={`-mt-3 h-auto ${widthClass} drop-shadow-[0_10px_14px_rgba(30,27,75,0.2)]`}
      aria-hidden="true"
    >
      {/* Layered 3D rock/crystal underside */}
      <path
        d="M14 22 Q70 54 126 22 L114 40 Q70 52 26 40 Z"
        fill={pal.side}
      />
      <ellipse cx="70" cy="22" rx="60" ry="15" fill={pal.side} />
      <ellipse cx="70" cy="17" rx="55" ry="12" fill={pal.top} />
      <circle cx="28" cy="15" r="3.5" fill={pal.dot} opacity="0.8" />
      <circle cx="110" cy="16" r="3" fill={pal.dot} opacity="0.8" />
    </svg>
  );
}

/**
 * Mobile / Desktop Floating Lesson Node:
 * - Completed: Golden check disc on mobile, numbered block + check badge on desktop
 * - Current: Glowing START! speech badge + prominent orb/play disc
 * - Locked: Muted stone island + padlock icon
 */
function LessonIslandNode({
  lesson,
  idx,
  themeId,
  accentColor,
  onClick,
  variant = 'mobile',
}) {
  const isCompleted = lesson.state === 'completed';
  const isCurrent = lesson.state === 'current';
  const isLocked = lesson.state === 'locked';
  const cubeColor = COMPLETED_CUBE_COLORS[idx % COMPLETED_CUBE_COLORS.length];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${lesson.title} (${lesson.state})`}
      className={`group relative flex flex-col items-center transition-transform duration-150 focus:outline-none ${
        isLocked
          ? 'cursor-not-allowed opacity-90'
          : 'cursor-pointer hover:-translate-y-1 hover:scale-[1.04] active:scale-95'
      } ${isCurrent ? 'z-20' : 'z-10'}`}
    >
      {isCurrent && (
        <span
          className="animate-puff-float-slow mb-2 rounded-full border-2 border-[#FCE7F3] bg-white px-4 py-1 font-[var(--font-display)] text-xs font-extrabold tracking-wide shadow-[0_6px_14px_-4px_rgba(236,72,153,0.45)] md:text-sm"
          style={{ color: accentColor }}
        >
          START!
        </span>
      )}

      <div className="relative flex flex-col items-center">
        {/* Glow halo for Current node */}
        {isCurrent && (
          <span
            aria-hidden="true"
            className="animate-pulse absolute -top-2 h-24 w-24 rounded-full opacity-35 blur-md md:h-28 md:w-28"
            style={{ backgroundColor: accentColor }}
          />
        )}

        {variant === 'desktop' ? (
          isCompleted ? (
            <div className="relative z-10 flex h-18 w-18 items-center justify-center rounded-2xl border-3 border-white text-white shadow-lg" style={{ backgroundColor: cubeColor }}>
              <span className="font-[var(--font-display)] text-2xl font-extrabold">
                {lesson.number}
              </span>
              <span
                aria-hidden="true"
                className="animate-puff-item-pop -top-2.5 -right-2.5 absolute flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#22C55E] text-white shadow-sm"
              >
                <Check className="h-4 w-4" strokeWidth={3.2} />
              </span>
            </div>
          ) : isCurrent ? (
            <div
              className="relative z-10 flex h-21 w-21 items-center justify-center rounded-full border-4 border-white text-white shadow-[0_12px_26px_-4px_rgba(124,58,237,0.48)] ring-4 ring-[#FDE047]/65"
              style={{
                background: `linear-gradient(135deg, ${accentColor} 0%, #9333EA 100%)`,
              }}
            >
              <span className="font-[var(--font-display)] text-2xl font-extrabold">
                {lesson.number}
              </span>
            </div>
          ) : (
            <div className="relative z-10 flex h-17 w-17 items-center justify-center rounded-full border-3 border-white/80 bg-[#EDE9FE] text-[#6E5C89] shadow-sm">
              <Lock className="h-6 w-6" strokeWidth={2.5} />
            </div>
          )
        ) : (
          /* Mobile Discs matching PDF Page 2 */
          <div
            className={`relative z-10 flex items-center justify-center rounded-full border-4 transition-all ${
              isCurrent
                ? 'h-21 w-21 border-white/80 shadow-[0_12px_24px_-6px_rgba(236,72,153,0.45)] ring-4 ring-[#FDE047]/55'
                : isCompleted
                  ? 'h-17 w-17 border-[#FDE68A] bg-[#F59E0B] shadow-md'
                  : 'h-16 w-16 border-white/75 bg-[#E6DDF5] shadow-sm'
            }`}
            style={
              isCurrent
                ? { backgroundColor: accentColor }
                : isCompleted
                  ? { backgroundColor: '#F59E0B' }
                  : undefined
            }
          >
            {isCompleted && <Check className="h-8 w-8 text-white" strokeWidth={3.5} />}
            {isCurrent && <Play className="ml-1 h-8 w-8 fill-white text-white" />}
            {isLocked && <Lock className="h-6 w-6 text-[#6E5C89]" strokeWidth={2.5} />}
          </div>
        )}

        <FloatingIslandBase
          themeId={themeId}
          isLocked={isLocked}
          widthClass={variant === 'desktop' ? 'w-[144px]' : 'w-[114px]'}
        />
      </div>
    </button>
  );
}

function TreasureIslandNode({ unlocked, claimed, themeId, textColor, onTap }) {
  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={claimed ? 'Treasure opened' : 'Tap the treasure'}
      className="group relative flex cursor-pointer flex-col items-center transition-transform duration-150 hover:-translate-y-1 hover:scale-[1.05] active:scale-95"
    >
      {unlocked && !claimed && (
        <span
          aria-hidden="true"
          className="animate-puff-sparkle-pop mb-1 inline-flex items-center gap-1 rounded-full bg-[#FEF08A] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400E] shadow-xs"
        >
          <Sparkles className="h-3 w-3" /> Open!
        </span>
      )}

      <div className="relative flex flex-col items-center">
        {unlocked && (
          <span
            aria-hidden="true"
            className="animate-pulse absolute -top-2 h-20 w-24 rounded-full bg-[#FDE047] opacity-40 blur-md"
          />
        )}
        <svg
          viewBox="0 0 96 76"
          fill="none"
          className={`relative z-10 h-auto w-[84px] drop-shadow-md md:w-[100px] ${
            unlocked && !claimed ? 'animate-puff-float-slow' : ''
          }`}
          aria-hidden="true"
        >
          <rect
            x="12"
            y="28"
            width="72"
            height="40"
            rx="8"
            fill={claimed ? '#B45309' : '#8B5A2B'}
            stroke="#4A2C11"
            strokeWidth="3"
          />
          <path
            d="M12 28 C12 12 84 12 84 28 Z"
            fill={claimed ? '#D97706' : '#A66D36'}
            stroke="#4A2C11"
            strokeWidth="3"
          />
          <rect x="42" y="16" width="12" height="52" fill="#F59E0B" stroke="#4A2C11" strokeWidth="2.5" />
          <circle cx="48" cy="36" r="5" fill="#FDE047" stroke="#4A2C11" strokeWidth="2" />
        </svg>

        <FloatingIslandBase themeId={themeId} isLocked={false} widthClass="w-[118px] md:w-[144px]" />
      </div>

      <span
        className="mt-1 rounded-full bg-white/85 px-3 py-0.5 font-[var(--font-display)] text-xs font-extrabold shadow-2xs md:text-sm"
        style={{ color: textColor === '#FACC15' ? '#451A03' : '#231D3F' }}
      >
        {claimed ? 'Treasure opened! ✨' : 'Tap the treasure!'}
      </span>
    </button>
  );
}

/**
 * Reusable Phase 3 World / Unit / Lesson Map:
 * - Mobile (< 768px): Winding adventure journey matching PDF Page 2 & Pages 15-18
 * - Desktop (>= 768px): Wide scenic adventure canvas with floating 3D islands
 */
export default function WorldLevelsPage() {
  const { worldId } = useParams();
  const navigate = useNavigate();
  const { user, profile, progress, authLoading, claimUnitTreasure } = useAuth();
  const { theme, activeBuddyId } = useTheme();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const exactWorld = findExactPdfWorldById(worldId);
  const pdf = theme.pdf || {};
  const isSpace = theme.id === 'space';
  const accentColor = pdf.accentColor || theme.colors.primary;

  const storageKey = user?.uid
    ? `codepuff_claimed_treasures_${user.uid}`
    : 'codepuff_claimed_treasures_guest';

  const [treasureClaimed, setTreasureClaimed] = useState(false);

  useEffect(() => {
    if (!exactWorld) return;
    if (profile?.claimedUnitTreasures?.[exactWorld.id]) {
      setTreasureClaimed(true);
      return;
    }
    try {
      const cached = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
      setTreasureClaimed(Boolean(cached[exactWorld.id]));
    } catch {
      setTreasureClaimed(false);
    }
  }, [exactWorld, profile?.claimedUnitTreasures, storageKey]);

  // Existing loading state while progress hydrates
  if (authLoading) {
    return (
      <div
        className="flex min-h-screen w-full items-center justify-center px-4"
        style={{ backgroundColor: pdf.unitBg || '#BCE2FA' }}
      >
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md">
          <TinyBunnyIcon className="h-8 w-8 animate-pulse" />
          <span className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F]">
            Loading your adventure...
          </span>
        </div>
      </div>
    );
  }

  // Safe fallback if an invalid worldId is opened directly
  if (!exactWorld) {
    return (
      <div
        className="flex min-h-screen w-full flex-col items-center justify-center px-4 py-10"
        style={{ backgroundColor: pdf.unitBg || '#BCE2FA' }}
      >
        <div
          data-theme-isolated="true"
          className="flex w-full max-w-md flex-col items-center gap-4 rounded-[2rem] bg-white p-7 text-center shadow-xl"
        >
          <span className="text-4xl" aria-hidden="true">🗺️</span>
          <h1 className="font-[var(--font-display)] text-2xl font-extrabold text-[#231D3F]">
            World not found
          </h1>
          <p className="text-sm font-bold text-[#6E5C89]">
            Let&apos;s jump back to your CodePuff adventure map!
          </p>
          <div className="flex w-full gap-3">
            <button
              type="button"
              onClick={() => navigate('/worlds')}
              style={{ backgroundColor: accentColor }}
              className="min-h-[46px] flex-1 cursor-pointer rounded-full px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-white shadow-sm"
            >
              Back to Worlds
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="min-h-[46px] flex-1 cursor-pointer rounded-full border-2 border-[#E5DDF5] bg-[#FAF7FE] px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F]"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const world = exactWorld;
  const lessons = world.lessons;
  let firstIncompleteIdx = lessons.findIndex(
    (l) => !progress?.[l.progressKey]?.completed
  );
  if (firstIncompleteIdx === -1) {
    firstIncompleteIdx = lessons.length;
  }

  const hydratedLessons = lessons.map((lesson, idx) => {
    const completed = Boolean(progress?.[lesson.progressKey]?.completed);
    const unlocked = completed || idx <= firstIncompleteIdx;
    const isCurrent = !completed && idx === firstIncompleteIdx;
    const state = completed
      ? 'completed'
      : isCurrent
        ? 'current'
        : unlocked
          ? 'completed'
          : 'locked';

    return { ...lesson, completed, unlocked, isCurrent, state };
  });

  const completedCount = hydratedLessons.filter((l) => l.completed).length;
  const totalCount = hydratedLessons.length || 1;
  const progressPct = Math.round((completedCount / totalCount) * 100);
  const treasureUnlocked = completedCount >= totalCount;

  const alignments = [
    'justify-center',
    'justify-start pl-5',
    'justify-end pr-4',
    'justify-start pl-7',
  ];

  const handleBack = () => {
    playSound('click');
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/worlds');
    }
  };

  const handleLessonClick = (lesson) => {
    if (lesson.state === 'locked') {
      playSound('wrong');
      showToast({
        type: 'warning',
        message: '🔒 Finish the previous lesson to unlock this one!',
      });
      return;
    }
    playSound('click');
    navigate(`/round/${lesson.id}`);
  };

  const handleTreasureTap = async () => {
    if (!treasureUnlocked) {
      playSound('click');
      showToast({
        type: 'info',
        message: '🎁 Finish all lessons in this unit to open the treasure!',
      });
      return;
    }
    if (treasureClaimed) {
      playSound('click');
      showToast({
        type: 'info',
        message: '✨ You already claimed this unit treasure!',
      });
      return;
    }

    playSound('levelComplete');
    setTreasureClaimed(true);
    try {
      await claimUnitTreasure?.({
        worldId: world.id,
        bonusStars: 25,
        coinsReward: 25,
      });
    } catch {
      // UI state already updated gracefully
    }
    showToast({
      type: 'reward',
      message: '🏆 Unit Treasure Opened! +25 Bonus Stars!',
    });
  };

  const worldSubjectBadge =
    world.id === 'robo-code' ? '🤖' : world.id === 'think-town' ? '🧩' : '🧮';

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-6 transition-colors duration-300 md:pb-8"
      style={{ backgroundColor: pdf.unitBg || '#BCE2FA' }}
    >
      {/* Shared Scenery Landscape across Themes */}
      <ThemeSceneGround themeId={theme.id} showHills showCastle />

      {/* Desktop Header (>= 768px) */}
      <PdfDesktopHeader />

      {/* =================================================================
          MOBILE WINDING ADVENTURE MAP (< 768px) — PDF Page 2 & Pages 15-18
         ================================================================= */}
      <div
        data-theme-isolated="true"
        className="relative z-10 mx-auto flex w-full max-w-[430px] flex-1 flex-col md:hidden"
      >
        <header
          className="flex items-center gap-3.5 rounded-b-[2rem] px-4 pt-4 pb-5 text-white shadow-[0_10px_24px_-6px_rgba(30,27,75,0.28)]"
          style={{
            background: `linear-gradient(135deg, ${pdf.unitHeaderBg || theme.colors.primary} 0%, ${accentColor} 100%)`,
          }}
        >
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back to World or Home"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#231D3F] shadow-sm transition-transform active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2.8} />
          </button>

          <div className="min-w-0 flex-1 text-center pr-8">
            <h1 className="truncate font-[var(--font-display)] text-lg font-extrabold leading-tight text-white">
              {world.name} &bull; Unit {world.unitNumber}
            </h1>
          </div>
        </header>

        <main className="relative flex flex-1 flex-col justify-between px-4 pt-5 pb-2">
          {/* Winding Dotted Path behind floating islands */}
          <svg
            aria-hidden="true"
            viewBox="0 0 380 560"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
          >
            <path
              d="M 190 55 Q 105 110, 125 180 T 255 295 T 135 425 Q 160 475, 255 505"
              fill="none"
              stroke={isSpace ? '#818CF8' : '#FFFFFF'}
              strokeWidth="8"
              strokeDasharray="10 14"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 flex flex-col gap-3.5">
            {hydratedLessons.map((lesson, idx) => {
              const align = alignments[idx % alignments.length];
              const showBuddyHere =
                lesson.isCurrent || (firstIncompleteIdx === lessons.length && idx === 0);

              return (
                <div key={lesson.id} className={`flex items-center ${align}`}>
                  {showBuddyHere && (
                    <div className="mr-2 shrink-0">
                      <BuddyCharacter
                        buddyId={activeBuddyId}
                        mood="excited"
                        className="h-auto w-[98px] drop-shadow-md"
                      />
                    </div>
                  )}
                  <LessonIslandNode
                    lesson={lesson}
                    idx={idx}
                    themeId={theme.id}
                    accentColor={pdf.lessonActiveBg || accentColor}
                    onClick={() => handleLessonClick(lesson)}
                    variant="mobile"
                  />
                </div>
              );
            })}

            <div className="mt-1 flex justify-end pr-4">
              <TreasureIslandNode
                unlocked={treasureUnlocked}
                claimed={treasureClaimed}
                themeId={theme.id}
                textColor={isSpace ? '#FACC15' : '#231D3F'}
                onTap={handleTreasureTap}
              />
            </div>
          </div>

          <div
            data-theme-isolated="true"
            className="relative z-20 mt-4 rounded-3xl bg-white p-4 shadow-[0_12px_28px_-8px_rgba(30,27,75,0.18)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-[var(--font-display)] text-sm font-extrabold text-[#231D3F]">
                Today: {completedCount} of {totalCount} lessons
              </span>
              <span
                className="font-[var(--font-display)] text-sm font-extrabold tabular-nums"
                style={{ color: accentColor }}
              >
                {progressPct}%
              </span>
            </div>

            <div
              className="mt-2.5 h-3 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: pdf.progressTrack || '#F3E8FF' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: pdf.progressFill || accentColor,
                }}
              />
            </div>
          </div>
        </main>
      </div>

      {/* =================================================================
          DESKTOP SCENIC FLOATING ISLAND MAP (>= 768px) — Matches Desktop Reference
         ================================================================= */}
      <div
        data-theme-isolated="true"
        className="relative z-10 mx-auto hidden w-full max-w-[1220px] flex-1 flex-col justify-between px-6 pt-6 md:flex"
      >
        {/* Centered Pill Unit Banner matching Desktop Reference */}
        <div className="mx-auto w-full max-w-[660px]">
          <header
            className="flex items-center justify-between gap-4 rounded-full border-3 border-white/55 px-4 py-3 text-white shadow-[0_14px_32px_-8px_rgba(30,27,75,0.28)]"
            style={{
              background: `linear-gradient(135deg, ${pdf.unitHeaderBg || theme.colors.primary} 0%, ${accentColor} 100%)`,
            }}
          >
            <button
              type="button"
              onClick={handleBack}
              aria-label="Back to World or Home"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#231D3F] shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2.8} />
            </button>

            <div className="flex min-w-0 flex-1 items-center justify-center gap-3 pr-6">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/22 text-2xl shadow-inner"
              >
                {worldSubjectBadge}
              </span>
              <div className="min-w-0 text-left">
                <h1 className="truncate font-[var(--font-display)] text-xl font-extrabold leading-tight text-white lg:text-2xl">
                  {world.name} &bull; Unit {world.unitNumber}
                </h1>
              </div>
            </div>
          </header>
        </div>

        {/* Wide Horizontal Floating Islands Stage */}
        <main className="relative my-auto flex w-full items-center justify-between gap-3 py-8">
          {/* Dotted Curving Connector Path behind Floating Islands */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute right-14 left-44 top-1/2 h-40 -translate-y-1/2 opacity-80"
          >
            <path
              d="M 40 90 Q 170 28, 300 95 T 560 85 T 820 95 L 1020 88"
              fill="none"
              stroke={isSpace ? '#818CF8' : '#FFFFFF'}
              strokeWidth="10"
              strokeDasharray="14 16"
              strokeLinecap="round"
            />
          </svg>

          {/* Left Hero Buddy Companion standing in Scene */}
          <div className="relative z-10 shrink-0 self-end pb-2">
            <BuddyCharacter
              buddyId={activeBuddyId}
              mood="excited"
              className="h-auto w-[142px] drop-shadow-[0_14px_20px_rgba(30,27,75,0.22)] lg:w-[168px]"
            />
          </div>

          {/* Floating Lesson Islands */}
          <div className="relative z-10 flex flex-1 items-center justify-around gap-3">
            {hydratedLessons.map((lesson, idx) => {
              const waveShift = idx % 2 === 0 ? '-translate-y-5' : 'translate-y-4';
              return (
                <div
                  key={lesson.id}
                  className={`flex flex-col items-center gap-2 ${waveShift}`}
                >
                  <LessonIslandNode
                    lesson={lesson}
                    idx={idx}
                    themeId={theme.id}
                    accentColor={pdf.lessonActiveBg || accentColor}
                    onClick={() => handleLessonClick(lesson)}
                    variant="desktop"
                  />
                  <span className="rounded-full bg-white/92 px-3 py-0.5 font-[var(--font-display)] text-xs font-extrabold text-[#231D3F] shadow-xs">
                    {lesson.title}
                  </span>
                </div>
              );
            })}

            <div className="-translate-y-3">
              <TreasureIslandNode
                unlocked={treasureUnlocked}
                claimed={treasureClaimed}
                themeId={theme.id}
                textColor={isSpace ? '#FACC15' : '#231D3F'}
                onTap={handleTreasureTap}
              />
            </div>
          </div>
        </main>

        {/* Centered Bottom Progress Pill Card */}
        <div
          data-theme-isolated="true"
          className="mx-auto mb-2 flex w-full max-w-[640px] items-center justify-between gap-5 rounded-full bg-white/95 px-7 py-4 shadow-[0_14px_34px_-10px_rgba(30,27,75,0.2)] backdrop-blur-xs"
        >
          <div className="flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F]">
                Today: {completedCount} of {totalCount} lessons
              </span>
              <span
                className="font-[var(--font-display)] text-base font-extrabold tabular-nums"
                style={{ color: accentColor }}
              >
                {progressPct}%
              </span>
            </div>
            <div
              className="mt-2 h-3 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: pdf.progressTrack || '#F3E8FF' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: pdf.progressFill || accentColor,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
