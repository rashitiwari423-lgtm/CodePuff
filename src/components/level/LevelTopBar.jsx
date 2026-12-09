import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { CoinIcon, GemIcon, HeartIcon } from '../common/GameIcon';
import ProfileAvatarMenu from '../common/ProfileAvatarMenu';
import SoundToggleButton from '../common/SoundToggleButton';
import { useAuth } from '../../context/AuthContext';

export default function LevelTopBar({
  worldName = 'Math Valley',
  worldEmoji = '🌸',
  worldNumber = 1,
  levelNumber = 1,
  coins: coinsProp,
}) {
  const navigate = useNavigate();
  const { profile, hearts, maxHearts, nextHeartRefillLabel } = useAuth();

  const totalCoins = coinsProp ?? profile?.coins ?? 0;
  const totalGems = profile?.gems ?? 12;
  const totalHearts = hearts;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#E3D3FA] bg-[#F5EDFF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-4 lg:px-6">
        {/* Left: CodePuff Logo + Back Button to /map */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <div className="hidden sm:block">
            <BrandLogo compact />
          </div>

          <button
            type="button"
            onClick={() => navigate(worldNumber ? `/world/${worldNumber}` : '/worlds')}
            className="group inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#F4B3D1] bg-[#FFE3F0] px-3 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#B82D6F] shadow-xs transition-all duration-150 hover:bg-[#FFD6E8] active:translate-y-0.5 md:px-3.5 md:text-sm"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
              strokeWidth={2.5}
            />
            <span>Back</span>
          </button>
        </div>

        {/* Center: World > Level Breadcrumb Pill */}
        <div className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#E6D8FA] bg-[#FFF9F3] px-4 py-1.5 shadow-xs lg:inline-flex">
          <span className="font-[var(--font-display)] text-sm font-bold text-[#45315D]">
            {worldEmoji} {worldName}
          </span>
          <ChevronRight className="h-4 w-4 text-[#9B82BC]" strokeWidth={2.6} />
          <span className="rounded-full bg-[#FFE3F0] px-2.5 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#B82D6F]">
            {typeof levelNumber === 'number' ? `Level ${levelNumber}` : levelNumber}
          </span>
        </div>

        {/* Right HUD: Sound, Coins, Gems, Hearts, Avatar + Level & XP + Logout */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-2.5">
          <SoundToggleButton compact />

          <div
            className="flex items-center gap-1 rounded-full border-2 border-[#EADCF8] bg-[#FFF9F3] px-2 py-1 shadow-xs sm:gap-1.5 sm:px-2.5 lg:px-3"
            title="Gold Coins"
          >
            <CoinIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#45315D] sm:text-sm">
              {totalCoins}
            </span>
          </div>

          <div
            className="hidden items-center gap-1.5 rounded-full border-2 border-[#D7ECFC] bg-[#FFF9F3] px-2.5 py-1 shadow-xs sm:flex lg:px-3"
            title="Sky Gems"
          >
            <GemIcon className="h-5 w-5 shrink-0" />
            <span className="font-[var(--font-display)] text-sm font-bold tabular-nums text-[#36629B]">
              {totalGems}
            </span>
          </div>

          <div
            className="flex items-center gap-1 rounded-full border-2 border-[#F6C8DD] bg-[#FFF9F3] px-2 py-1 shadow-xs sm:gap-1.5 sm:px-2.5 lg:px-3"
            title={
              totalHearts < maxHearts && nextHeartRefillLabel
                ? `Next heart refill in ${nextHeartRefillLabel}`
                : 'Adventure Hearts'
            }
            aria-label={`Hearts ${totalHearts} of ${maxHearts}`}
          >
            <HeartIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span className="font-[var(--font-display)] text-xs font-bold tabular-nums text-[#B82D6F] sm:text-sm">
              {totalHearts}/{maxHearts}
            </span>
          </div>

          <ProfileAvatarMenu compactMobile />
        </div>
      </div>

      {/* Tablet/Mobile breadcrumb strip */}
      <div className="flex items-center justify-center gap-1.5 border-t border-[#E6D8FA] bg-[#FAF5FF] px-3 py-1 lg:hidden">
        <span className="font-[var(--font-display)] text-xs font-bold text-[#45315D]">
          {worldEmoji} {worldName}
        </span>
        <ChevronRight className="h-3.5 w-3.5 text-[#9B82BC]" />
        <span className="rounded-full bg-[#FFE3F0] px-2 py-0.5 font-[var(--font-display)] text-[11px] font-bold text-[#B82D6F]">
          Level {levelNumber}
        </span>
      </div>
    </header>
  );
}
