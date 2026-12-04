import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  CoinIcon,
  GemIcon,
  HeartIcon,
  StarSparkleIcon,
  TinyBunnyIcon,
} from '../common/GameIcon';
import ProfileAvatarMenu from '../common/ProfileAvatarMenu';
import SoundToggleButton from '../common/SoundToggleButton';
import { useAuth } from '../../context/AuthContext';

export default function MapTopBar() {
  const navigate = useNavigate();
  const { profile, hearts, maxHearts, nextHeartRefillLabel } = useAuth();

  const coins = profile?.coins ?? 0;
  const gems = profile?.gems ?? 12;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#E3D3FA] bg-[#F5EDFF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        {/* Left: Back / Home Button + CodePuff Bunny Emblem */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#F4B3D1] bg-[#FFE3F0] px-3.5 py-1.5 font-[var(--font-display)] text-sm font-bold text-[#B82D6F] shadow-xs transition-all duration-150 hover:bg-[#FFD6E8] active:translate-y-0.5"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
              strokeWidth={2.5}
            />
            <TinyBunnyIcon className="h-5 w-5" />
            <span>Home</span>
          </button>
        </div>

        {/* Center: Puffland Map Title Pill */}
        <div className="hidden items-center gap-2 rounded-full border-2 border-[#E6D8FA] bg-[#FFF9F3] px-4 py-1 shadow-xs md:inline-flex">
          <StarSparkleIcon className="h-4 w-4 shrink-0" />
          <span className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#45315D]">
            Puff<span className="text-[#EC549D]">land</span>
          </span>
          <span className="rounded-full bg-[#F3EAFF] px-2 py-0.5 text-[11px] font-extrabold text-[#6D4D9A]">
            World Map
          </span>
        </div>

        {/* Right HUD: Sound, Coins, Gems, Hearts, Avatar + Level & XP + Logout Menu */}
        <div className="flex shrink-0 items-center gap-2 lg:gap-2.5">
          <SoundToggleButton compact />

          <div
            className="flex items-center gap-1.5 rounded-full border-2 border-[#EADCF8] bg-[#FFF9F3] px-2.5 py-1 shadow-xs lg:px-3"
            title="Gold Coins"
          >
            <CoinIcon className="h-5 w-5 shrink-0" />
            <span className="font-[var(--font-display)] text-sm font-bold tabular-nums text-[#45315D]">
              {coins}
            </span>
          </div>

          <div
            className="flex items-center gap-1.5 rounded-full border-2 border-[#D7ECFC] bg-[#FFF9F3] px-2.5 py-1 shadow-xs lg:px-3"
            title="Sky Gems"
          >
            <GemIcon className="h-5 w-5 shrink-0" />
            <span className="font-[var(--font-display)] text-sm font-bold tabular-nums text-[#36629B]">
              {gems}
            </span>
          </div>

          <div
            className="flex items-center gap-1.5 rounded-full border-2 border-[#F6C8DD] bg-[#FFF9F3] px-2.5 py-1 shadow-xs lg:px-3"
            title={
              hearts < maxHearts && nextHeartRefillLabel
                ? `Next heart refill in ${nextHeartRefillLabel}`
                : 'Adventure Hearts'
            }
            aria-label={`Hearts ${hearts} of ${maxHearts}`}
          >
            <HeartIcon className="h-5 w-5 shrink-0" />
            <span className="font-[var(--font-display)] text-sm font-bold tabular-nums text-[#B82D6F]">
              {hearts}/{maxHearts}
            </span>
          </div>

          <ProfileAvatarMenu />
        </div>
      </div>
    </header>
  );
}
