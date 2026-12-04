import React from 'react';
import { NavLink } from 'react-router-dom';
import { Armchair, Backpack, Compass, Home, ScrollText } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { CoinIcon, GemIcon, HeartIcon } from '../common/GameIcon';
import ProfileAvatarMenu from '../common/ProfileAvatarMenu';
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

export default function MinimalNavHeader({ pathname = '/' }) {
  const { user, profile, hearts, maxHearts, nextHeartRefillLabel } = useAuth();

  const displayCoins = user ? (profile?.coins ?? 0) : PLAYER_STATE.coins;
  const displayGems = user ? (profile?.gems ?? 0) : PLAYER_STATE.gems;
  const displayHearts = user ? hearts : maxHearts;

  return (
    <header className="relative z-30 mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-2.5 px-4 pt-3 sm:px-6 lg:pt-4">
      {/* Left: Brand + 5 Minimal Rounded Nav Buttons */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <BrandLogo compact />

        <nav
          aria-label="Floating Game Navigation"
          className="flex flex-wrap items-center gap-1 rounded-full border border-[#E5DAFA]/90 bg-[#FFFDF9]/82 p-1 shadow-xs backdrop-blur-md"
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
                <span className="hidden sm:inline">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Right: Compact HUD ONLY */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <div
          className="flex items-center gap-1 rounded-full border border-[#F2D2E1] bg-[#FFFDF9]/86 px-2.5 py-1 shadow-2xs backdrop-blur-md"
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
          className="flex items-center gap-1 rounded-full border border-[#EAE0F8] bg-[#FFFDF9]/86 px-2.5 py-1 shadow-2xs backdrop-blur-md"
          title="Gold Coins"
        >
          <CoinIcon className="h-4 w-4 shrink-0" />
          <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#45315D]">
            {displayCoins}
          </span>
        </div>

        <div
          className="hidden items-center gap-1 rounded-full border border-[#DCEBF9] bg-[#FFFDF9]/86 px-2.5 py-1 shadow-2xs backdrop-blur-md sm:flex"
          title="Sky Gems"
        >
          <GemIcon className="h-4 w-4 shrink-0" />
          <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#36629B]">
            {displayGems}
          </span>
        </div>

        <ProfileAvatarMenu />
      </div>
    </header>
  );
}
