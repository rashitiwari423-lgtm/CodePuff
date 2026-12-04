import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Flag, Sparkles, Armchair, Store } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { CoinIcon, GemIcon, HeartIcon } from '../common/GameIcon';
import ProfileAvatarMenu from '../common/ProfileAvatarMenu';
import SoundToggleButton from '../common/SoundToggleButton';
import { useAuth } from '../../context/AuthContext';
import { PLAYER_STATE } from '../../data/playerMock';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/quests', label: 'Quests', icon: Flag },
  { to: '/skills', label: 'Skills', icon: Sparkles },
  { to: '/room', label: 'My Room', icon: Armchair },
  { to: '/shop', label: 'Shop', icon: Store },
];

export default function TopNav() {
  const { user, profile, hearts, maxHearts, nextHeartRefillLabel } = useAuth();
  const displayCoins = user ? (profile?.coins ?? 0) : PLAYER_STATE.coins;
  const displayGems = user ? (profile?.gems ?? 12) : PLAYER_STATE.gems;
  const displayHearts = user ? hearts : maxHearts;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DAFA] bg-[#FFFDF9]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2 lg:px-6">
        {/* Brand Logo with Tiny Cute Bunny */}
        <div className="shrink-0">
          <BrandLogo />
        </div>

        {/* Game Menu Tabs */}
        <nav
          aria-label="Primary game navigation"
          className="hidden items-center gap-1 rounded-full border border-[#E5DAFA] bg-white/78 px-1.5 py-1 shadow-[0_4px_14px_-4px_rgba(78,56,118,0.1)] lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-[#F8EBF6] text-[#B83978]'
                      : 'text-[#5B3E82] hover:bg-[#F5EEFF] hover:text-[#45315D]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2.3} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right HUD: Sound, Hearts, Coins, Gems, Avatar + Level & XP */}
        <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
          <SoundToggleButton compact />

          {/* Hearts Counter */}
          <div
            className="flex items-center gap-1 rounded-full border border-[#F2D2E1] bg-white/85 px-2.5 py-1 shadow-2xs"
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

          {/* Coin Counter */}
          <div
            className="flex items-center gap-1 rounded-full border border-[#EAE0F8] bg-white/85 px-2.5 py-1 shadow-2xs"
            title="Gold Coins"
          >
            <CoinIcon className="h-4 w-4 shrink-0" />
            <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#45315D]">
              {displayCoins}
            </span>
          </div>

          {/* Gem Counter */}
          <div
            className="hidden items-center gap-1 rounded-full border border-[#DCEBF9] bg-white/85 px-2.5 py-1 shadow-2xs sm:flex"
            title="Sky Gems"
          >
            <GemIcon className="h-4 w-4 shrink-0" />
            <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#36629B]">
              {displayGems}
            </span>
          </div>

          {/* Player Avatar, Level, XP Progress & Logout Menu */}
          <ProfileAvatarMenu />
        </div>
      </div>

      {/* Compact mobile/tablet nav row if screen is narrow */}
      <nav
        aria-label="Compact game navigation"
        className="flex flex-wrap items-center justify-center gap-1.5 border-t border-[#E6D8FA] bg-[#FFFDF9]/92 px-3 py-1.5 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
                  isActive
                    ? 'bg-[#FFE3F0] text-[#B82D6F]'
                    : 'text-[#5B3E82] hover:bg-[#EFE6FC]'
                }`
              }
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </header>
  );
}
