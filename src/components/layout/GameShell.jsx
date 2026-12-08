import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Armchair,
  Award,
  Backpack,
  ChevronRight,
  Compass,
  Home,
  Menu,
  ScrollText,
  X,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { CoinIcon, GemIcon, HeartIcon } from '../common/GameIcon';
import ProfileAvatarMenu from '../common/ProfileAvatarMenu';
import SoundToggleButton from '../common/SoundToggleButton';
import { useAuth } from '../../context/AuthContext';
import { PLAYER_STATE } from '../../data/playerMock';

const SIDEBAR_ITEMS = [
  { to: '/', label: 'Home', mobileLabel: 'Home', Icon: Home, match: (p) => p === '/' },
  { to: '/map', label: 'Worlds', mobileLabel: 'Worlds', Icon: Compass, match: (p) => p.startsWith('/map') || p.startsWith('/boss') },
  { to: '/quests', label: 'Quests', mobileLabel: 'Quests', Icon: ScrollText, match: (p) => p.startsWith('/quests') },
  { to: '/backpack', label: 'Backpack', mobileLabel: 'Pack', Icon: Backpack, match: (p) => p.startsWith('/backpack') || p.startsWith('/skills') || p.startsWith('/lab') },
  { to: '/room', label: 'My Room', mobileLabel: 'Room', Icon: Armchair, match: (p) => p.startsWith('/room') || p.startsWith('/shop') },
  { to: '/achievements', label: 'Achievements', mobileLabel: 'Badges', Icon: Award, match: (p) => p.startsWith('/achievements') },
];

export default function GameShell({ children, transparentHud = false }) {
  const location = useLocation();
  const { user, profile, hearts, maxHearts, nextHeartRefillLabel, quests } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const displayCoins = user ? (profile?.coins ?? 0) : PLAYER_STATE.coins;
  const displayGems = user ? (profile?.gems ?? 0) : PLAYER_STATE.gems;
  const displayHearts = user ? hearts : maxHearts;
  const hasClaimableQuest = Boolean(user && quests?.some((q) => q.canClaim));

  const renderSidebarLinks = (onItemClick) => (
    <nav aria-label="Primary game navigation" className="mt-5 flex flex-1 flex-col gap-1.5 px-3">
      {SIDEBAR_ITEMS.map((item) => {
        const Icon = item.Icon;
        const active = item.match(location.pathname);
        const showQuestDot = item.to === '/quests' && hasClaimableQuest;

        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onItemClick}
            style={
              active
                ? {
                    background: 'var(--theme-nav-active-bg)',
                    color: 'var(--theme-nav-active-text)',
                  }
                : { color: 'var(--theme-sidebar-text)' }
            }
            className={`group flex items-center justify-between rounded-2xl px-3.5 py-2.5 font-[var(--font-display)] text-sm font-semibold transition-all duration-150 ${
              active
                ? 'shadow-[0_8px_20px_-6px_var(--theme-glow)]'
                : 'hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={2.2} />
              <span>{item.label}</span>
            </span>

            <span className="flex items-center gap-1.5">
              {showQuestDot && (
                <span
                  aria-label="Quest reward ready"
                  className="h-2 w-2 rounded-full bg-[#FFD66B]"
                />
              )}
              {active && <ChevronRight className="h-4 w-4 opacity-90" />}
            </span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="wp-themed-page-bg flex min-h-screen w-full overflow-x-hidden bg-[#F7ECFC] text-[#45315D]">
      {/* DESKTOP SIDEBAR (Calm Vertical Game Menu) */}
      <aside
        aria-label="CodePuff Sidebar"
        style={{
          background:
            'linear-gradient(180deg, var(--theme-sidebar-from) 0%, var(--theme-sidebar-via) 50%, var(--theme-sidebar-to) 100%)',
          borderColor: 'var(--theme-sidebar-border)',
        }}
        className="sticky top-0 hidden h-screen w-[228px] shrink-0 flex-col justify-between border-r py-4 shadow-[4px_0_24px_-8px_rgba(51,34,72,0.3)] lg:flex"
      >
        <div className="flex flex-1 flex-col">
          <div className="px-3">
            <BrandLogo theme="plum" />
          </div>
          {renderSidebarLinks()}
        </div>

        {/* Quiet Footer Utility Row (Sound only, keeping sidebar uncluttered) */}
        <div className="mx-3 mt-4 flex items-center justify-between rounded-2xl border border-white/12 bg-white/8 px-3 py-2">
          <SoundToggleButton compact />
          <span className="text-[11px] font-bold text-[#DFCEFA]">
            Puffland ✨
          </span>
        </div>
      </aside>

      {/* TABLET COLLAPSIBLE DRAWER */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#321E4A]/45 backdrop-blur-xs"
          />
          <aside
            style={{
              background:
                'linear-gradient(180deg, var(--theme-sidebar-from) 0%, var(--theme-sidebar-to) 100%)',
            }}
            className="relative z-10 flex h-full w-[240px] flex-col justify-between py-4 shadow-2xl"
          >
            <div className="flex flex-1 flex-col">
              <div className="flex items-center justify-between px-3">
                <BrandLogo theme="plum" compact />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close sidebar"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {renderSidebarLinks(() => setDrawerOpen(false))}
            </div>
            <div className="mx-3 flex items-center justify-between rounded-2xl border border-white/12 bg-white/8 px-3 py-2">
              <SoundToggleButton compact />
              <span className="text-[11px] font-bold text-[#DFCEFA]">v2.0</span>
            </div>
          </aside>
        </div>
      )}

      {/* MAIN GAME CONTENT + COMPACT TOP-RIGHT HUD */}
      <div className="relative flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        {/* Top Compact HUD Bar */}
        <header
          style={
            transparentHud
              ? undefined
              : {
                  backgroundColor: 'var(--theme-header-bg)',
                  borderColor: 'var(--theme-header-border)',
                }
          }
          className={`z-30 flex items-center justify-between gap-2 px-3 py-2.5 sm:px-5 lg:justify-end ${
            transparentHud
              ? 'pointer-events-auto lg:absolute lg:top-0 lg:right-0 lg:left-0 lg:bg-transparent'
              : 'border-b backdrop-blur-md'
          }`}
        >
          {/* Tablet Sidebar Trigger + Mobile Brand */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DFD1F5] bg-[#FFFDF9]/92 text-[#5B3E82] shadow-2xs md:flex"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="md:hidden">
              <BrandLogo compact />
            </div>
          </div>

          {/* Compact Top-Right HUD: ❤️ Hearts, 🪙 Coins, 💎 Gems, Lv + XP */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              className="flex items-center gap-1 rounded-full border border-[#F2D2E1] bg-[#FFFDF9]/92 px-2.5 py-1 shadow-2xs backdrop-blur-xs"
              title={
                displayHearts < maxHearts && nextHeartRefillLabel
                  ? `Next heart refill in ${nextHeartRefillLabel}`
                  : 'Adventure Hearts'
              }
              aria-label={`Hearts ${displayHearts} of ${maxHearts}`}
            >
              <HeartIcon className="h-4 w-4 shrink-0" />
              <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#B83978]">
                {displayHearts}/{maxHearts}
              </span>
            </div>

            <div
              className="flex items-center gap-1 rounded-full border border-[#EAE0F8] bg-[#FFFDF9]/92 px-2.5 py-1 shadow-2xs backdrop-blur-xs"
              title="Gold Coins"
            >
              <CoinIcon className="h-4 w-4 shrink-0" />
              <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#45315D]">
                {displayCoins}
              </span>
            </div>

            <div
              className="hidden items-center gap-1 rounded-full border border-[#DCEBF9] bg-[#FFFDF9]/92 px-2.5 py-1 shadow-2xs backdrop-blur-xs sm:flex"
              title="Sky Gems"
            >
              <GemIcon className="h-4 w-4 shrink-0" />
              <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#36629B]">
                {displayGems}
              </span>
            </div>

            <div className="hidden sm:block">
              <ProfileAvatarMenu />
            </div>
            <div className="sm:hidden">
              <ProfileAvatarMenu compactMobile />
            </div>
          </div>
        </header>

        {/* Main Screen View */}
        <div className="relative flex min-w-0 flex-1 flex-col">{children}</div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[#DFCEFA] bg-[#FFFDF9]/96 px-1 py-1.5 backdrop-blur-md md:hidden"
      >
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.Icon;
          const active = item.match(location.pathname);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-2 py-1 text-[10px] font-bold transition-colors ${
                active
                  ? 'bg-[#FFE6F1] text-[#B82D6F]'
                  : 'text-[#6E5693] hover:bg-[#F5EEFF]'
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2.2} />
              <span>{item.mobileLabel}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
