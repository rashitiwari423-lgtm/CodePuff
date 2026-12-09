import React from 'react';
import { LogOut, Pencil } from 'lucide-react';
import { getXpToNextLevel } from '../../firebase/userProgress';
import { formatWorldLabel } from '../../data/achievementsData';
import { CoinIcon, GemIcon, PlayerAvatarIcon } from '../common/GameIcon';
import { STARTER_CHARACTERS } from '../auth/StarterCharacterIcons';
import GameButton from '../common/GameButton';

export default function ProfileHeader({
  profile,
  onOpenEdit,
  onLogout,
}) {
  const name = profile?.name || 'Coder';
  const level = profile?.level ?? 1;
  const xp = profile?.xp ?? 0;
  const xpToNext = getXpToNextLevel(level);
  const xpPercent = Math.min(100, Math.round((xp / xpToNext) * 100));
  const coins = profile?.coins ?? 0;
  const gems = profile?.gems ?? 12;
  const worldLabel = formatWorldLabel(profile?.currentWorld);

  const charEntry = STARTER_CHARACTERS.find(
    (c) => c.id === profile?.character
  );
  const CharacterIcon = charEntry?.Icon;

  return (
    <section
      aria-label="Player Profile"
      className="rounded-[2rem] border-3 border-[#F3BBD6] bg-[#FFFDF9] p-5 shadow-[0_14px_32px_-8px_rgba(91,62,130,0.18)] md:p-6"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        {/* Left: Character Portrait + Name + Level & XP */}
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.5rem] border-3 border-[#F4B3D1] bg-[#FFF2F8] shadow-sm">
            {CharacterIcon ? (
              <CharacterIcon className="h-16 w-16" />
            ) : (
              <PlayerAvatarIcon className="h-16 w-16" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D] md:text-3xl">
                {charEntry?.emoji || '🐰'} {name}
              </h1>
              <span className="rounded-full border border-[#D7ECFC] bg-[#EAF6FF] px-3 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#36629B]">
                Level {level}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="rounded-full border border-[#E6D8FA] bg-[#F7F1FF] px-3 py-0.5 text-xs font-extrabold text-[#5B3E82]">
                {worldLabel}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full border border-[#EADCF8] bg-[#FFF9F3] px-3 py-0.5 text-xs font-extrabold text-[#45315D]">
                <CoinIcon className="h-4 w-4 shrink-0" />
                <span>{coins} Coins</span>
              </span>

              <span className="inline-flex items-center gap-1 rounded-full border border-[#D7ECFC] bg-[#FFF9F3] px-3 py-0.5 text-xs font-extrabold text-[#36629B]">
                <GemIcon className="h-4 w-4 shrink-0" />
                <span>{gems} Gems</span>
              </span>
            </div>

            {/* XP Progress Bar */}
            <div className="mt-3 w-full max-w-sm">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#7D639B]">
                <span>Experience</span>
                <span className="tabular-nums text-[#45315D]">
                  {xp} / {xpToNext} XP
                </span>
              </div>
              <div
                className="mt-1.5 h-3 w-full overflow-hidden rounded-full border-2 border-[#DFCEFA] bg-[#F3EAFF]"
                role="progressbar"
                aria-valuenow={xp}
                aria-valuemin={0}
                aria-valuemax={xpToNext}
              >
                <div
                  className="h-full rounded-full bg-[#52B2F5] transition-all duration-300"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Edit Profile & Log Out Actions */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-end">
          <GameButton
            variant="secondary"
            size="sm"
            onClick={onOpenEdit}
            className="min-h-[44px] px-4 py-2 text-sm"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit Profile</span>
          </GameButton>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#F4B3D1] bg-[#FFE6F1] px-4 py-2 font-[var(--font-display)] text-sm font-bold text-[#B82D6F] shadow-xs transition-colors hover:bg-[#FFD6E8]"
          >
            <LogOut className="h-4 w-4" />
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </section>
  );
}
