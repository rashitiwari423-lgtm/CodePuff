import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import MinimalNavHeader from '../layout/MinimalNavHeader';
import PipCompanion from './PipCompanion';
import HeroTitleGroup from './HeroTitleGroup';
import QuestInfoCard from './QuestInfoCard';
import ThemeBackdrop from '../themes/ThemeBackdrop';
import ProfileAvatarMenu from '../common/ProfileAvatarMenu';
import { StarSparkleIcon, TinyCloudIcon } from '../common/GameIcon';
import { useSound } from '../../hooks/useSound';

const BOTTOM_SHORTCUTS = [
  {
    to: '/worlds',
    icon: '🌍',
    label: 'Explore Worlds',
    mobileTone: 'bg-[#FAF6FF]/94 border-[#DFCEFA]',
  },
  {
    to: '/skills',
    icon: '🎒',
    label: 'Learning Skills',
    mobileTone: 'bg-[#FFF5FA]/94 border-[#F4C2DA]',
  },
  {
    to: '/room',
    icon: '🏠',
    label: "Pip's Room",
    mobileTone: 'bg-[#FFF9F3]/94 border-[#EADCF8]',
  },
  {
    to: '/lab',
    icon: '💻',
    label: 'Magic Code Lab',
    mobileTone: 'bg-[#F2F9FF]/94 border-[#D7ECFC]',
  },
];

export default function FantasyHeroScene() {
  const { pathname } = useLocation();
  const { playSound } = useSound();

  return (
    <section
      aria-label="Welcome to Puffland"
      className="relative flex min-h-screen w-full flex-col justify-start overflow-x-hidden bg-[#F7ECFC] lg:justify-between lg:overflow-hidden"
    >
      {/* Full-Screen Active Theme Environment */}
      <ThemeBackdrop variant="home" />

      {/* Subtle Ambient Floating Clouds & Sparkles on Mobile Hero Sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 h-56 overflow-hidden lg:hidden"
      >
        <TinyCloudIcon className="animate-puff-cloud absolute top-2 left-3 w-14 opacity-70" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-6 right-4 w-12 opacity-65" />
        <StarSparkleIcon className="animate-puff-twinkle absolute top-16 left-[18%] h-3.5 w-3.5 opacity-80" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-20 right-[16%] h-4 w-4 opacity-80"
          fill="#CFEFFF"
          stroke="#36629B"
        />
      </div>

      {/* TOP BAR: Light Minimal Floating Navigation + Compact HUD */}
      <MinimalNavHeader pathname={pathname} hideMobileAvatarInTopRow />

      {/* MOBILE-ONLY PLAYER LEVEL & XP PILL (tappable to open Profile/Logout menu) */}
      <div className="relative z-30 mx-auto mt-2 flex w-full max-w-[430px] justify-center px-3 md:hidden">
        <ProfileAvatarMenu showXpOnMobile />
      </div>

      {/* MAIN OPEN WORLD STAGE: Pip + Center Continue Adventure + Compact Right Cards */}
      <main className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-none flex-col justify-start gap-5 px-3.5 pt-2 pb-28 sm:px-6 md:pb-12 lg:flex-1 lg:justify-center lg:gap-6 lg:py-4">
        <div className="relative flex flex-col items-center justify-start gap-5 lg:flex-1 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          {/* Desktop Left Pip (UNCHANGED on desktop; mobile uses integrated hero slot inside HeroTitleGroup) */}
          <div className="order-2 hidden justify-center lg:order-1 lg:flex lg:w-[252px] lg:items-end lg:self-end lg:pb-2">
            <PipCompanion minimal />
          </div>

          {/* Center Main Action + Mobile Integrated Pip & Scenic Meadow */}
          <div className="order-1 flex w-full justify-center lg:order-2 lg:w-auto lg:flex-1 lg:pb-10">
            <HeroTitleGroup mobileSceneSlot={<PipCompanion mobileHero />} />
          </div>

          {/* Right Side (Desktop) / Compact 2-Card Row (Mobile): Daily Quest & Progress */}
          <div className="order-3 flex w-full justify-center lg:w-[252px] lg:justify-end">
            <QuestInfoCard />
          </div>
        </div>
      </main>

      {/* DESKTOP BOTTOM SHORTCUTS ONLY (hidden on mobile/tablet to keep mobile Home clean & breathable) */}
      <footer className="relative z-20 mx-auto hidden w-full max-w-[760px] px-6 pt-0 pb-5 lg:block">
        <div
          aria-label="Quick game shortcuts"
          className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
        >
          {BOTTOM_SHORTCUTS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => playSound('click')}
              className={`group flex min-h-[54px] flex-row items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-center font-[var(--font-display)] text-[13px] font-bold text-[#45315D] shadow-[0_8px_20px_-6px_rgba(78,56,118,0.16)] backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F4B3D1] hover:bg-[#FFFDF9] active:scale-96 sm:min-h-[58px] sm:text-sm lg:min-h-0 lg:border-[#E5DAFA]/90 lg:bg-[#FFFDF9]/84 lg:px-3.5 lg:py-2.5 ${item.mobileTone}`}
            >
              <span
                className="shrink-0 text-lg leading-none transition-transform duration-150 group-hover:scale-110 lg:text-base"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="leading-tight">{item.label}</span>
            </Link>
          ))}
        </div>
      </footer>
    </section>
  );
}
