import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Heart, Phone, Play, Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useEquipment } from '../../context/EquipmentContext';
import { useSound } from '../../hooks/useSound';
import { PDF_WORLDS } from '../../data/curriculumData';
import { BuddyCharacter, BuddyPortrait } from '../characters/BuddyCharacter';
import ThemeSceneGround from '../themes/ThemeSceneGround';
import PdfBottomNav from '../layout/PdfBottomNav';
import PdfDesktopHeader from '../layout/PdfDesktopHeader';

function NumberValleyIslandArt({ className = 'w-[142px] sm:w-[152px]' }) {
  return (
    <svg viewBox="0 0 180 112" fill="none" className={`h-auto ${className}`} aria-hidden="true">
      <ellipse cx="90" cy="95" rx="76" ry="14" fill="#90CDF4" opacity="0.55" />
      <ellipse cx="90" cy="86" rx="70" ry="18" fill="#DFC3A0" />
      <ellipse cx="90" cy="79" rx="64" ry="15" fill="#63C776" />
      <ellipse cx="90" cy="74" rx="46" ry="12" fill="#4EB664" />
      <rect x="44" y="42" width="26" height="28" rx="6" fill="#EC4899" />
      <text x="57" y="61" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">1</text>
      <rect x="76" y="28" width="28" height="30" rx="6" fill="#F59E0B" />
      <text x="90" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">2</text>
      <rect x="110" y="40" width="26" height="28" rx="6" fill="#9333EA" />
      <text x="123" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">3</text>
    </svg>
  );
}

function RoboCodeIslandArt({ className = 'w-[144px] sm:w-[154px]' }) {
  return (
    <svg viewBox="0 0 180 120" fill="none" className={`h-auto ${className}`} aria-hidden="true">
      <ellipse cx="90" cy="100" rx="76" ry="14" fill="#90CDF4" opacity="0.5" />
      <ellipse cx="90" cy="90" rx="70" ry="18" fill="#DFC3A0" />
      <ellipse cx="90" cy="83" rx="64" ry="15" fill="#A7E3CE" />
      <rect x="40" y="76" width="16" height="10" rx="3" fill="#DCFCE7" />
      <rect x="64" y="76" width="16" height="10" rx="3" fill="#DCFCE7" />
      <rect x="100" y="76" width="16" height="10" rx="3" fill="#DCFCE7" />
      <rect x="124" y="76" width="16" height="10" rx="3" fill="#DCFCE7" />
      <rect x="74" y="54" width="32" height="24" rx="6" fill="#067652" />
      <line x1="90" y1="16" x2="90" y2="27" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="90" cy="14" r="4.5" fill="#FACC15" />
      <rect x="67" y="26" width="46" height="34" rx="10" fill="#10A36E" />
      <rect x="74" y="35" width="32" height="14" rx="7" fill="#FFFFFF" />
      <circle cx="83" cy="42" r="3" fill="#0F172A" />
      <circle cx="97" cy="42" r="3" fill="#0F172A" />
    </svg>
  );
}

function ThinkTownIslandArt({ className = 'w-[146px] sm:w-[156px]' }) {
  return (
    <svg viewBox="0 0 180 122" fill="none" className={`h-auto ${className}`} aria-hidden="true">
      <ellipse cx="90" cy="104" rx="76" ry="13" fill="#90CDF4" opacity="0.5" />
      <ellipse cx="90" cy="95" rx="70" ry="17" fill="#DFC3A0" />
      <ellipse cx="90" cy="88" rx="62" ry="14" fill="#60A5FA" opacity="0.72" />
      <rect x="44" y="56" width="32" height="28" rx="3" fill="#FFFFFF" />
      <polygon points="40,58 60,36 80,58" fill="#1D4ED8" />
      <rect x="56" y="70" width="9" height="14" rx="2" fill="#F59E0B" />
      <circle cx="91" cy="76" r="8" fill="#16A34A" />
      <rect x="104" y="42" width="32" height="42" rx="3" fill="#FFFFFF" />
      <polygon points="100,44 120,22 140,44" fill="#E11D48" />
      <text x="120" y="68" textAnchor="middle" fill="#1E293B" fontSize="20" fontWeight="800">?</text>
    </svg>
  );
}

/**
 * Shared Home Screen:
 * - Mobile (< 768px): Exact PDF Page 1 & Pages 11-14 portrait experience
 * - Tablet/Desktop (>= 768px): Dedicated horizontal game layout with top nav bar
 */
export default function PdfHomeScreen() {
  const navigate = useNavigate();
  const { user, profile, progress, stats } = useAuth();
  const {
    themeId,
    theme,
    themes,
    selectAndSaveTheme,
    activeBuddyId,
    activeBuddy,
    playerName,
  } = useTheme();
  const { starsBalance } = useEquipment();
  const { playSound } = useSound();

  const displayName = playerName;
  const totalStars = starsBalance;
  const displayHearts = user ? profile?.hearts ?? 5 : 5;
  const headerBuddyId = activeBuddyId;

  const handleSelectTheme = async (nextId) => {
    playSound('click');
    try {
      await selectAndSaveTheme(nextId);
    } catch {
      // Visual state already updated in ThemeContext
    }
  };

  // Next uncompleted lesson across Number Valley -> Robo Code -> Think Town
  let nextLesson = PDF_WORLDS[0].lessons[0];
  let nextWorld = PDF_WORLDS[0];
  outer: for (const w of PDF_WORLDS) {
    for (const l of w.lessons) {
      if (!progress?.[l.progressKey]?.completed) {
        nextLesson = l;
        nextWorld = w;
        break outer;
      }
    }
  }

  const pdf = theme.pdf || {};
  const isSpace = theme.id === 'space';
  const accentColor = pdf.accentColor || '#EC4899';

  const completedTotal = PDF_WORLDS.reduce(
    (sum, w) =>
      sum + w.lessons.filter((l) => Boolean(progress?.[l.progressKey]?.completed)).length,
    0
  );
  const roomCareVisited = (() => {
    try {
      return Boolean(localStorage.getItem(user?.uid ? `codepuff_room_care_v1_${user.uid}` : 'codepuff_room_care_v1_guest'));
    } catch {
      return false;
    }
  })();

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 transition-colors duration-300 md:pb-10"
      style={{ backgroundColor: pdf.pageBg || theme.colors.background }}
    >
      {/* DESKTOP / TABLET TOP HEADER (>= 768px) */}
      <PdfDesktopHeader />

      {/* =================================================================
          MOBILE HOME (< 768px) — Exact PDF Page 1 & Pages 11-14
         ================================================================= */}
      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 px-4 pt-4 md:hidden">
        <header className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              navigate('/profile');
            }}
            className="flex min-w-0 cursor-pointer items-center gap-3 text-left transition-transform active:scale-98"
          >
            <BuddyPortrait
              buddyId={headerBuddyId}
              mood="happy"
              className="h-13 w-13 rounded-2xl shadow-sm ring-2 ring-white"
              ariaLabel={`${displayName} buddy profile`}
            />
            <div className="min-w-0">
              <h1
                className="truncate font-[var(--font-display)] text-[1.45rem] font-extrabold leading-tight"
                style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}
              >
                Hi {displayName}!
              </h1>
              <p
                className="text-[13px] font-bold leading-snug"
                style={{ color: isSpace ? '#CBD5E1' : '#5E5278' }}
              >
                Where shall we play today?
              </p>
            </div>
          </button>

          <div data-theme-isolated="true" className="flex shrink-0 items-center gap-1.5">
            <div className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-sm font-extrabold text-[#231D3F] shadow-xs">
              <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="tabular-nums">{totalStars}</span>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-sm font-extrabold text-[#231D3F] shadow-xs">
              <Heart className="h-4 w-4 fill-[#F43F5E] text-[#F43F5E]" />
              <span className="tabular-nums">{displayHearts}</span>
            </div>
          </div>
        </header>

        <section aria-label="My theme">
          <p
            className="mb-2 font-[var(--font-display)] text-xs font-extrabold tracking-wider uppercase"
            style={{ color: isSpace ? '#CBD5E1' : '#5E5278' }}
          >
            MY THEME
          </p>
          <div data-theme-isolated="true" className="grid grid-cols-5 gap-2">
            {themes.map((item) => {
              const active = item.id === themeId;
              const dotColor = item.pdf?.dotColor || item.colors.primary;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTheme(item.id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 px-1 transition-all duration-150 active:scale-95 ${
                    active ? 'shadow-md' : 'shadow-xs opacity-95 hover:-translate-y-0.5'
                  }`}
                  style={{
                    border: active ? `2.5px solid ${dotColor}` : '2px solid transparent',
                  }}
                >
                  <span
                    className="h-7 w-7 rounded-full shadow-inner"
                    style={{ backgroundColor: dotColor }}
                    aria-hidden="true"
                  />
                  <span className="font-[var(--font-display)] text-[11px] font-bold text-[#231D3F]">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          aria-label="WonderPuff Worlds"
          className="relative min-h-[450px] flex-1 overflow-hidden rounded-[2rem] p-4 shadow-[0_14px_34px_-12px_rgba(30,27,75,0.18)] transition-colors duration-300"
          style={{ backgroundColor: pdf.worldCardBg || '#BCE2FA' }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <ThemeSceneGround themeId={themeId} showHills={false} />
            <svg viewBox="0 0 360 440" fill="none" className="relative h-full w-full opacity-35">
              <path d="M270 55 Q282 48 294 55 Q306 62 318 55" stroke={isSpace ? '#6366F1' : '#60A5FA'} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M276 235 Q288 228 300 235 Q312 242 324 235" stroke={isSpace ? '#6366F1' : '#60A5FA'} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M36 375 Q48 368 60 375 Q72 382 84 375" stroke={isSpace ? '#6366F1' : '#60A5FA'} strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>

          <div data-theme-isolated="true" className="relative z-10 flex h-full min-h-[420px] flex-col justify-between py-2">
            <div className="flex justify-start pl-1">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/world/number-valley');
                }}
                className="group flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.03] active:scale-95"
              >
                <NumberValleyIslandArt />
                <span className="-mt-2 rounded-full bg-white px-4 py-1.5 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-[0_6px_14px_-4px_rgba(236,72,153,0.35)]">
                  Number Valley
                </span>
              </button>
            </div>

            <div className="-mt-6 flex justify-end pr-1">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/world/robo-code');
                }}
                className="group flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.03] active:scale-95"
              >
                <RoboCodeIslandArt />
                <span className="-mt-2 rounded-full bg-white px-4 py-1.5 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-[0_6px_14px_-4px_rgba(16,185,129,0.3)]">
                  Robo Code
                </span>
              </button>
            </div>

            <div className="-mt-6 flex justify-start pl-1">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/world/think-town');
                }}
                className="group flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.03] active:scale-95"
              >
                <ThinkTownIslandArt />
                <span className="-mt-2 rounded-full bg-white px-4 py-1.5 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-[0_6px_14px_-4px_rgba(59,130,246,0.3)]">
                  Think Town
                </span>
              </button>
            </div>

            <div className="-mt-6 flex justify-end pr-1">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/call');
                }}
                className="group relative flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.03] active:scale-95"
              >
                <div className="relative flex flex-col items-center">
                  <div className="relative z-10 -mb-5 overflow-visible">
                    <BuddyPortrait
                      buddyId={activeBuddyId}
                      mood="talking"
                      showCallBadge
                      className="h-20 w-20 rounded-full border-3 border-white shadow-md"
                    />
                  </div>
                  <div className="h-8 w-36 rounded-full bg-[#C084FC]/85 ring-4 ring-[#E9D5FF]/60" />
                </div>
                <span className="-mt-2 z-20 rounded-full bg-[#231D3F] px-3.5 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-white shadow-md">
                  Let&apos;s connect with {activeBuddy.name}
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* =================================================================
          DESKTOP & TABLET HOME (>= 768px) — Dedicated Horizontal Composition
         ================================================================= */}
      <main className="mx-auto hidden w-full max-w-[1240px] flex-1 flex-col gap-6 px-6 py-6 md:flex">
        {/* TOP HERO STAGE: Left Welcome + Buddy + Theme Switcher | Right Wide World Arena */}
        <div className="grid grid-cols-12 items-stretch gap-6">
          {/* Left Hero Column (5 cols) */}
          <div className="col-span-12 flex flex-col justify-between gap-5 lg:col-span-5">
            <div
              data-theme-isolated="true"
              className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[2.25rem] bg-white p-6 shadow-[0_16px_38px_-12px_rgba(30,27,75,0.16)]"
            >
              <div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-[var(--font-display)] text-xs font-extrabold tracking-wide uppercase"
                  style={{
                    backgroundColor: pdf.progressTrack || '#F3E8FF',
                    color: accentColor,
                  }}
                >
                  ✨ {theme.name} Adventure
                </span>

                <h1 className="mt-3 font-[var(--font-display)] text-3xl font-extrabold leading-tight text-[#231D3F] xl:text-[2.2rem]">
                  Hi {displayName}!
                </h1>
                <p className="mt-1 text-base font-bold text-[#5E5278]">
                  Where shall we play today? {activeBuddy.name} is ready!
                </p>
              </div>

              {/* Prominent Buddy Illustration + Primary & Call CTAs */}
              <div className="my-4 flex items-center justify-between gap-4 rounded-3xl p-4" style={{ backgroundColor: pdf.worldCardBg || '#BCE2FA' }}>
                <div className="flex flex-col gap-2.5">
                  <p
                    className="font-[var(--font-display)] text-sm font-extrabold"
                    style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}
                  >
                    Up next: {nextWorld.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      navigate(`/round/${nextLesson.id}`);
                    }}
                    style={{ backgroundColor: accentColor }}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 font-[var(--font-display)] text-sm font-extrabold text-white shadow-md transition-transform hover:brightness-105 active:scale-95"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    <span>Continue Adventure</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      navigate('/call');
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-4 py-2 font-[var(--font-display)] text-xs font-extrabold text-[#231D3F] shadow-xs transition-transform hover:-translate-y-0.5 active:scale-95"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#16A34A]" />
                    <span>Call {activeBuddy.name}</span>
                  </button>
                </div>

                <div className="shrink-0 pr-1">
                  <BuddyCharacter
                    buddyId={activeBuddyId}
                    mood="happy"
                    className="h-auto w-[124px] drop-shadow-md xl:w-[138px]"
                  />
                </div>
              </div>

              {/* Desktop MY THEME 5-Tile Switcher */}
              <div>
                <p className="mb-2 font-[var(--font-display)] text-xs font-extrabold tracking-wider text-[#5E5278] uppercase">
                  MY THEME
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {themes.map((item) => {
                    const active = item.id === themeId;
                    const dotColor = item.pdf?.dotColor || item.colors.primary;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectTheme(item.id)}
                        aria-pressed={active}
                        className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl bg-[#FAF7FE] py-2 px-1 transition-all duration-150 active:scale-95 ${
                          active ? 'shadow-sm' : 'opacity-90 hover:-translate-y-0.5'
                        }`}
                        style={{
                          border: active ? `2.5px solid ${dotColor}` : '2px solid transparent',
                        }}
                      >
                        <span
                          className="h-6 w-6 rounded-full shadow-inner"
                          style={{ backgroundColor: dotColor }}
                          aria-hidden="true"
                        />
                        <span className="font-[var(--font-display)] text-[11px] font-bold text-[#231D3F]">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Wide World Adventure Arena (7 cols) */}
          <section
            aria-label="Adventure Worlds Map"
            className="relative col-span-12 flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[2.25rem] p-6 shadow-[0_16px_38px_-12px_rgba(30,27,75,0.18)] transition-colors duration-300 lg:col-span-7"
            style={{ backgroundColor: pdf.worldCardBg || '#BCE2FA' }}
          >
            {/* Ambient Sky / Space / Hero Decor */}
            <ThemeSceneGround themeId={themeId} showHills={false} />

            <div className="relative z-10 flex items-center justify-between">
              <h2
                className="font-[var(--font-display)] text-xl font-extrabold"
                style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}
              >
                Explore CodePuff Worlds
              </h2>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/worlds');
                }}
                data-theme-isolated="true"
                className="cursor-pointer rounded-full bg-white/92 px-4 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#231D3F] shadow-xs transition-transform hover:scale-105"
              >
                All Worlds →
              </button>
            </div>

            {/* Spacious 2x2 Desktop Floating Islands */}
            <div data-theme-isolated="true" className="relative z-10 my-auto grid grid-cols-2 items-center gap-6 py-4">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/world/number-valley');
                }}
                className="flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.04] active:scale-95"
              >
                <NumberValleyIslandArt className="w-[172px]" />
                <span className="-mt-2 rounded-full bg-white px-5 py-1.5 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-md">
                  Number Valley
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/world/robo-code');
                }}
                className="flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.04] active:scale-95"
              >
                <RoboCodeIslandArt className="w-[174px]" />
                <span className="-mt-2 rounded-full bg-white px-5 py-1.5 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-md">
                  Robo Code
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/world/think-town');
                }}
                className="flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.04] active:scale-95"
              >
                <ThinkTownIslandArt className="w-[174px]" />
                <span className="-mt-2 rounded-full bg-white px-5 py-1.5 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-md">
                  Think Town
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate('/call');
                }}
                className="flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.04] active:scale-95"
              >
                <div className="relative flex flex-col items-center">
                  <div className="relative z-10 -mb-5">
                    <BuddyPortrait
                      buddyId={activeBuddyId}
                      mood="talking"
                      showCallBadge
                      className="h-22 w-22 rounded-full border-3 border-white shadow-md"
                    />
                  </div>
                  <div className="h-8 w-40 rounded-full bg-[#C084FC]/85 ring-4 ring-[#E9D5FF]/60" />
                </div>
                <span className="-mt-2 z-20 rounded-full bg-[#231D3F] px-4 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-white shadow-md">
                  Let&apos;s connect with {activeBuddy.name}
                </span>
              </button>
            </div>
          </section>
        </div>

        {/* BOTTOM STRIP: Daily Quest | Progress (Clean Desktop Cards) */}
        <div data-theme-isolated="true" className="grid grid-cols-12 gap-6">
          <section className="col-span-12 rounded-[2rem] bg-white p-5 shadow-[0_12px_28px_-10px_rgba(30,27,75,0.12)] md:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="font-[var(--font-display)] text-lg font-extrabold text-[#231D3F]">
                Daily Quest
              </h2>
              <button
                type="button"
                onClick={() => navigate('/quests')}
                className="cursor-pointer text-xs font-extrabold"
                style={{ color: accentColor }}
              >
                View All →
              </button>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/round/tt-1')}
                className="flex cursor-pointer items-center gap-2 rounded-2xl bg-[#FAF7FE] p-3 text-left transition-colors hover:bg-[#F3EAFF]"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    completedTotal >= 3 ? 'bg-[#22C55E] text-white' : 'bg-white border-2 border-[#D8CEEC]'
                  }`}
                >
                  {completedTotal >= 3 && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="text-xs font-bold text-[#231D3F]">Solve 3 puzzles</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/world/number-valley')}
                className="flex cursor-pointer items-center gap-2 rounded-2xl bg-[#FAF7FE] p-3 text-left transition-colors hover:bg-[#F3EAFF]"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    totalStars >= 10 ? 'bg-[#22C55E] text-white' : 'bg-white border-2 border-[#D8CEEC]'
                  }`}
                >
                  {totalStars >= 10 && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="text-xs font-bold text-[#231D3F]">Collect 10 stars</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/room')}
                className="flex cursor-pointer items-center gap-2 rounded-2xl bg-[#FAF7FE] p-3 text-left transition-colors hover:bg-[#F3EAFF]"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    roomCareVisited ? 'bg-[#22C55E] text-white' : 'bg-white border-2 border-[#D8CEEC]'
                  }`}
                >
                  {roomCareVisited && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="text-xs font-bold text-[#231D3F]">Care for {activeBuddy.name}</span>
              </button>
            </div>
          </section>

          <section className="col-span-12 rounded-[2rem] bg-white p-5 shadow-[0_12px_28px_-10px_rgba(30,27,75,0.12)] md:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="font-[var(--font-display)] text-lg font-extrabold text-[#231D3F]">
                Learning Progress
              </h2>
              <span className="text-xs font-extrabold text-[#6E5C89]">
                {nextWorld.name} &bull; Lesson {nextLesson.number}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {PDF_WORLDS.map((w) => {
                const done = w.lessons.filter((l) => progress?.[l.progressKey]?.completed).length;
                const pct = Math.round((done / Math.max(1, w.lessons.length)) * 100);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => navigate(w.route)}
                    className="flex cursor-pointer flex-col rounded-2xl bg-[#FAF7FE] p-3 text-left transition-colors hover:bg-[#F3EAFF]"
                  >
                    <span className="truncate font-[var(--font-display)] text-xs font-extrabold text-[#231D3F]">
                      {w.name}
                    </span>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E5DCF5]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: accentColor }}
                      />
                    </div>
                    <span className="mt-1 text-[11px] font-bold text-[#6E5C89]">
                      {done}/{w.lessons.length} lessons
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* MOBILE BOTTOM NAV (< 768px ONLY) */}
      <PdfBottomNav />
    </div>
  );
}
