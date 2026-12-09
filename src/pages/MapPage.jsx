import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../hooks/useSound';
import { PDF_WORLDS } from '../data/curriculumData';
import { BuddyCharacter, BuddyPortrait } from '../components/characters/BuddyCharacter';
import PdfBottomNav from '../components/layout/PdfBottomNav';
import PdfDesktopHeader from '../components/layout/PdfDesktopHeader';

/**
 * Shared Worlds Hub:
 * - Mobile (< 768px): Vertical world cards matching PDF design
 * - Desktop (>= 768px): Spacious 3-column world grid + buddy call card
 */
export default function MapPage() {
  const navigate = useNavigate();
  const { progress } = useAuth();
  const { theme, activeBuddyId, activeBuddy } = useTheme();
  const { playSound } = useSound();

  const pdf = theme.pdf || {};
  const isSpace = theme.id === 'space';
  const accentColor = pdf.accentColor || theme.colors.primary;

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 transition-colors duration-300 md:pb-10"
      style={{ backgroundColor: pdf.pageBg || theme.colors.background }}
    >
      <PdfDesktopHeader />

      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-5 px-4 pt-5 md:max-w-[1180px] md:px-6 md:py-7">
        <header className="flex items-center justify-between gap-3">
          <div>
            <h1
              className="font-[var(--font-display)] text-2xl font-extrabold md:text-3xl"
              style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}
            >
              Explore Worlds
            </h1>
            <p
              className="text-sm font-bold md:text-base"
              style={{ color: isSpace ? '#CBD5E1' : '#5E5278' }}
            >
              Tap any world to jump straight into learning!
            </p>
          </div>
          <BuddyPortrait
            buddyId={activeBuddyId}
            mood="happy"
            className="h-12 w-12 rounded-2xl ring-2 ring-white md:hidden"
          />
        </header>

        <div
          data-theme-isolated="true"
          className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-6"
        >
          {PDF_WORLDS.map((world) => {
            const doneCount = world.lessons.filter(
              (l) => progress?.[l.progressKey]?.completed
            ).length;
            const total = world.lessons.length;
            const pct = Math.round((doneCount / Math.max(1, total)) * 100);

            return (
              <button
                key={world.id}
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate(world.route);
                }}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-[1.75rem] bg-white p-4 text-left shadow-[0_10px_24px_-8px_rgba(30,27,75,0.14)] transition-transform duration-150 hover:-translate-y-1 active:scale-[0.98] md:flex-col md:items-stretch md:justify-between md:p-6"
              >
                <div className="min-w-0 flex-1">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase"
                    style={{
                      backgroundColor: pdf.progressTrack || '#F3E8FF',
                      color: accentColor,
                    }}
                  >
                    Unit {world.unitNumber} &bull; {doneCount}/{total} done
                  </span>
                  <h2 className="mt-2 font-[var(--font-display)] text-xl font-extrabold text-[#231D3F] md:text-2xl">
                    {world.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-bold text-[#6E5C89] md:text-sm">
                    {world.subtitle}
                  </p>
                  <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#EFE8FA]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: accentColor,
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end md:mt-5 md:justify-between">
                  <span
                    className="hidden font-[var(--font-display)] text-sm font-extrabold md:inline"
                    style={{ color: accentColor }}
                  >
                    Open World
                  </span>
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
                    style={{ backgroundColor: accentColor }}
                  >
                    <ChevronRight className="h-6 w-6" strokeWidth={2.8} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Desktop Buddy Call Companion Banner */}
        <div
          data-theme-isolated="true"
          className="hidden items-center justify-between gap-6 rounded-[2rem] bg-white px-7 py-5 shadow-[0_12px_28px_-10px_rgba(30,27,75,0.12)] md:flex"
        >
          <div className="flex items-center gap-5">
            <BuddyCharacter
              buddyId={activeBuddyId}
              mood="happy"
              className="h-auto w-24 shrink-0"
            />
            <div>
              <h2 className="font-[var(--font-display)] text-xl font-extrabold text-[#231D3F]">
                Want to practice speaking with {activeBuddy.name}?
              </h2>
              <p className="mt-0.5 text-sm font-bold text-[#6E5C89]">
                Start a voice call and solve questions out loud together!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              navigate('/call');
            }}
            style={{ backgroundColor: accentColor }}
            className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 font-[var(--font-display)] text-sm font-extrabold text-white shadow-md transition-transform hover:brightness-105 active:scale-95"
          >
            <Phone className="h-4 w-4" />
            <span>Connect with {activeBuddy.name}</span>
          </button>
        </div>
      </div>

      <PdfBottomNav />
    </div>
  );
}
