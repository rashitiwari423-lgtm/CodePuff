import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import fantasyBackdrop from '../../assets/fantasy-backdrop.jpg';
import MinimalNavHeader from '../layout/MinimalNavHeader';
import PipCompanion from './PipCompanion';
import HeroTitleGroup from './HeroTitleGroup';
import QuestInfoCard from './QuestInfoCard';

const BOTTOM_SHORTCUTS = [
  { to: '/worlds', icon: '🌍', label: 'Explore Worlds' },
  { to: '/backpack', icon: '💻', label: 'Coding Skills' },
  { to: '/room', icon: '🏠', label: "Pip's Room" },
  { to: '/lab', icon: '🧪', label: 'Code Lab' },
];

export default function FantasyHeroScene() {
  const { pathname } = useLocation();

  return (
    <section
      aria-label="Welcome to Puffland"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#F7ECFC]"
    >
      {/* Full-Screen Puffland World Environment */}
      <img
        src={fantasyBackdrop}
        alt="Puffland pastel fantasy world with cherry blossoms, floating castle island, waterfall, and meadow"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Minimal Ambient Top & Bottom Veil for Clarity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF9FC]/28 via-transparent to-[#45315D]/10"
      />

      {/* TOP BAR: Light Minimal Floating Navigation + Compact HUD */}
      <MinimalNavHeader pathname={pathname} />

      {/* MAIN OPEN WORLD STAGE: Pip + Center Continue Adventure + Compact Right Cards */}
      <main className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center gap-6 px-4 py-4 sm:px-6">
        <div className="relative flex flex-1 flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Spacer balance on left desktop while Pip anchors naturally in foreground */}
          <div className="order-2 flex justify-center lg:order-1 lg:w-[252px] lg:items-end lg:self-end lg:pb-2">
            <PipCompanion minimal />
          </div>

          {/* Center Main Action */}
          <div className="order-1 flex flex-1 justify-center lg:order-2 lg:pb-10">
            <HeroTitleGroup />
          </div>

          {/* Right Side: ONLY TWO compact floating cards */}
          <div className="order-3 flex w-full justify-center lg:w-[252px] lg:justify-end">
            <QuestInfoCard />
          </div>
        </div>
      </main>

      {/* BOTTOM: Four Simple Aligned Shortcut Buttons */}
      <footer className="relative z-20 mx-auto w-full max-w-[760px] px-4 pb-5 sm:px-6">
        <div
          aria-label="Quick game shortcuts"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
        >
          {BOTTOM_SHORTCUTS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group flex items-center justify-center gap-2 rounded-2xl border border-[#E5DAFA]/90 bg-[#FFFDF9]/84 px-3.5 py-2.5 font-[var(--font-display)] text-xs font-bold text-[#45315D] shadow-[0_8px_20px_-6px_rgba(78,56,118,0.16)] backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F4B3D1] hover:bg-[#FFFDF9] sm:text-sm"
            >
              <span className="text-base transition-transform duration-150 group-hover:scale-110" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </footer>
    </section>
  );
}
