import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Armchair,
  Award,
  Backpack,
  ChevronRight,
  Compass,
  Home,
  Menu,
  ScrollText,
  User,
  X,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { CoinIcon, GemIcon, HeartIcon } from '../common/GameIcon';
import ProfileAvatarMenu from '../common/ProfileAvatarMenu';
import SoundToggleButton from '../common/SoundToggleButton';
import MobileBottomNav from './MobileBottomNav';
import { useAuth } from '../../context/AuthContext';
import { PLAYER_STATE } from '../../data/playerMock';

const FLOATING_NAV = [
  { to: '/', label: 'Home', Icon: Home, end: true },
  {
    to: '/worlds',
    label: 'Worlds',
    Icon: Compass,
    isActiveMatch: (p) => p.startsWith('/world') || p.startsWith('/map') || p.startsWith('/boss'),
  },
  { to: '/quests', label: 'Quests', Icon: ScrollText },
  {
    to: '/backpack',
    label: 'Backpack',
    Icon: Backpack,
    isActiveMatch: (p) => p.startsWith('/backpack') || p.startsWith('/skills'),
  },
  {
    to: '/room',
    label: 'Room',
    Icon: Armchair,
    isActiveMatch: (p) => p.startsWith('/room') || p.startsWith('/shop'),
  },
];

const DRAWER_NAV = [
  ...FLOATING_NAV,
  { to: '/achievements', label: 'Achievements', Icon: Award },
  { to: '/profile', label: 'Profile', Icon: User },
];

export default function MinimalNavHeader({
  pathname = '/',
  showMobileBottomNav = true,
  hideMobileAvatarInTopRow = false,
}) {
  const { user, profile, hearts, maxHearts, nextHeartRefillLabel } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const displayCoins = user ? (profile?.coins ?? 0) : PLAYER_STATE.coins;
  const displayGems = user ? (profile?.gems ?? 0) : PLAYER_STATE.gems;
  const displayHearts = user ? hearts : maxHearts;

  return (
    <>
      <header className="relative z-30 mx-auto flex min-h-[58px] w-full max-w-[1380px] items-center justify-between gap-1.5 px-2.5 pt-2.5 sm:px-6 md:pt-3 lg:pt-4">
        {/* Left: Mobile Hamburger (< md) + Brand + Desktop Floating Nav (md+) */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border-2 border-[#E5DAFA] bg-[#FFFDF9]/92 text-[#5B3E82] shadow-xs backdrop-blur-md transition-transform active:scale-95 md:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={2.4} />
          </button>

          <BrandLogo compact />

          {/* Desktop & Tablet Horizontal Floating Pill Navigation (UNCHANGED) */}
          <nav
            aria-label="Floating Game Navigation"
            className="hidden items-center gap-1 rounded-full border border-[#E5DAFA]/90 bg-[#FFFDF9]/82 p-1 shadow-xs backdrop-blur-md md:flex"
          >
            {FLOATING_NAV.map((item) => {
              const Icon = item.Icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => {
                    const active = item.isActiveMatch
                      ? item.isActiveMatch(pathname)
                      : isActive;
                    return `inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-[var(--font-display)] text-xs font-bold transition-colors sm:text-sm ${
                      active
                        ? 'bg-[#FFE6F1] text-[#B82D6F]'
                        : 'text-[#5B3E82] hover:bg-[#F5EEFF]'
                    }`;
                  }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Right: Compact HUD + Profile Avatar */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div
            className="flex items-center gap-0.5 rounded-full border border-[#F2D2E1] bg-[#FFFDF9]/90 px-1.5 py-0.5 shadow-2xs backdrop-blur-md sm:gap-1 sm:px-2.5 sm:py-1"
            title={
              displayHearts < maxHearts && nextHeartRefillLabel
                ? `Next heart refill in ${nextHeartRefillLabel}`
                : 'Adventure Hearts'
            }
            aria-label={`Hearts ${displayHearts} of ${maxHearts}`}
          >
            <HeartIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="font-[var(--font-display)] text-[11px] font-bold tabular-nums text-[#B83978] sm:text-xs">
              {displayHearts}/{maxHearts}
            </span>
          </div>

          <div
            className="flex items-center gap-0.5 rounded-full border border-[#EAE0F8] bg-[#FFFDF9]/90 px-1.5 py-0.5 shadow-2xs backdrop-blur-md sm:gap-1 sm:px-2.5 sm:py-1"
            title="Gold Coins"
          >
            <CoinIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="font-[var(--font-display)] text-[11px] font-bold tabular-nums text-[#45315D] sm:text-xs">
              {displayCoins}
            </span>
          </div>

          <div className="flex items-center gap-0.5 rounded-full border border-[#DCEBF9] bg-[#FFFDF9]/92 px-2 py-1 shadow-2xs backdrop-blur-md sm:gap-1 sm:px-2.5">
            <GemIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="font-[var(--font-display)] text-[11px] font-bold tabular-nums text-[#36629B] sm:text-xs">
              {displayGems}
            </span>
          </div>

          {!hideMobileAvatarInTopRow && (
            <div className="md:hidden">
              <ProfileAvatarMenu avatarOnlyMobile />
            </div>
          )}
          <div className="hidden md:block">
            <ProfileAvatarMenu />
          </div>
        </div>
      </header>

      {/* Mobile Hamburger Slide-Over Drawer (< md) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="WonderPuff Navigation Menu"
          className="fixed inset-0 z-50 flex md:hidden"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-[#321E4A]/45 backdrop-blur-xs"
          />

          <aside
            style={{
              background:
                'linear-gradient(180deg, var(--theme-sidebar-from) 0%, var(--theme-sidebar-to) 100%)',
            }}
            className="relative z-10 flex h-full w-[264px] max-w-[82vw] flex-col justify-between py-4 shadow-2xl"
          >
            <div className="flex flex-1 flex-col overflow-y-auto">
              <div className="flex items-center justify-between px-3">
                <BrandLogo theme="plum" compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation drawer"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Compact Status Strip Inside Drawer */}
              <div className="mx-3 mt-4 flex items-center justify-around rounded-2xl border border-white/15 bg-white/10 px-2 py-2 text-xs font-extrabold text-white">
                <span className="inline-flex items-center gap-1">
                  <HeartIcon className="h-4 w-4" />
                  {displayHearts}/{maxHearts}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CoinIcon className="h-4 w-4" />
                  {displayCoins}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GemIcon className="h-4 w-4" />
                  {displayGems}
                </span>
              </div>

              <nav
                aria-label="Mobile menu links"
                className="mt-4 flex flex-1 flex-col gap-1.5 px-3"
              >
                {DRAWER_NAV.map((item) => {
                  const Icon = item.Icon;
                  const active = item.isActiveMatch
                    ? item.isActiveMatch(pathname)
                    : item.end
                      ? pathname === item.to
                      : pathname.startsWith(item.to);

                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      style={
                        active
                          ? {
                              background: 'var(--theme-nav-active-bg)',
                              color: 'var(--theme-nav-active-text)',
                            }
                          : { color: 'var(--theme-sidebar-text)' }
                      }
                      className="flex min-h-[46px] items-center justify-between rounded-2xl px-3.5 py-2.5 font-[var(--font-display)] text-sm font-bold transition-all active:scale-98"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-5 w-5 shrink-0" strokeWidth={2.2} />
                        <span>{item.label}</span>
                      </span>
                      {active && <ChevronRight className="h-4 w-4 opacity-90" />}
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div className="mx-3 mt-4 flex items-center justify-between rounded-2xl border border-white/12 bg-white/10 px-3 py-2">
              <SoundToggleButton compact />
              <span className="text-xs font-bold text-[#DFCEFA]">
                WonderPuff ✨
              </span>
            </div>
          </aside>
        </div>
      )}

      {showMobileBottomNav && <MobileBottomNav />}
    </>
  );
}
