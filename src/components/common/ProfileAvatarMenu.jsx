import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, LogOut, Sparkles, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getXpToNextLevel } from '../../firebase/userProgress';
import { PlayerAvatarIcon } from './GameIcon';
import { STARTER_CHARACTERS } from '../auth/StarterCharacterIcons';
import { PLAYER_STATE } from '../../data/playerMock';

export default function ProfileAvatarMenu({
  compactMobile = false,
  avatarOnlyMobile = false,
  showXpOnMobile = false,
}) {
  const navigate = useNavigate();
  const { user, profile, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const displayLevel = profile?.level ?? (user ? 1 : PLAYER_STATE.level);
  const displayXp = profile?.xp ?? (user ? 0 : PLAYER_STATE.xp);
  const xpToNext = user ? getXpToNextLevel(displayLevel) : PLAYER_STATE.xpToNext;
  const xpPercent = Math.min(100, Math.round((displayXp / xpToNext) * 100));

  const characterEntry = STARTER_CHARACTERS.find(
    (c) => c.id === profile?.character
  );
  const CharacterIcon = characterEntry?.Icon;

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        title={user ? `${profile?.name || 'Coder'} — Profile & Logout` : 'Account'}
        className={`flex cursor-pointer items-center rounded-full border-2 border-[#DFCEFA] bg-[#FFF9F3] shadow-xs transition-colors hover:border-[#F4B3D1] hover:bg-[#FFF3F8] ${
          avatarOnlyMobile
            ? 'p-0.5 md:gap-2.5 md:py-1 md:pr-3.5 md:pl-1.5'
            : compactMobile
              ? 'gap-1.5 py-0.5 pr-2.5 pl-1 sm:gap-2 sm:py-1 sm:pr-3 sm:pl-1.5'
              : 'gap-2.5 py-1 pr-3.5 pl-1.5'
        }`}
      >
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#A78BFA] bg-[#DFF2FF] ${
            avatarOnlyMobile
              ? 'h-8 w-8 md:h-9 md:w-9'
              : compactMobile
                ? 'h-7 w-7 sm:h-8 sm:w-8'
                : 'h-8 w-8 lg:h-9 lg:w-9'
          }`}
        >
          {CharacterIcon ? (
            <CharacterIcon className="h-full w-full" />
          ) : (
            <PlayerAvatarIcon className="h-full w-full" />
          )}
        </div>

        <div className={avatarOnlyMobile ? 'hidden flex-col text-left md:flex' : 'flex flex-col text-left'}>
          <div className="flex items-center justify-between gap-2 leading-none">
            <span
              className={`font-[var(--font-display)] font-bold text-[#45315D] ${
                compactMobile ? 'text-[11px] sm:text-xs' : 'text-xs'
              }`}
            >
              Lv. {displayLevel}
            </span>
            <span
              className={
                showXpOnMobile
                  ? 'text-[11px] font-extrabold tabular-nums text-[#36629B]'
                  : 'hidden text-[10px] font-extrabold tabular-nums text-[#7C6299] sm:inline'
              }
            >
              {displayXp}/{xpToNext} XP
            </span>
          </div>

          <div
            className={`mt-1 overflow-hidden rounded-full border border-[#D8C7F5] bg-[#EFE6FC] ${
              showXpOnMobile
                ? 'h-2 w-28'
                : compactMobile
                  ? 'h-1.5 w-12 sm:h-2 sm:w-16 lg:w-24'
                  : 'h-2 w-16 lg:w-24'
            }`}
            role="progressbar"
            aria-valuenow={displayXp}
            aria-valuemin={0}
            aria-valuemax={xpToNext}
            aria-label="Player experience progress"
          >
            <div
              className="h-full rounded-full bg-[#52B2F5] transition-all duration-300"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-52 rounded-2xl border-2 border-[#E6D8FA] bg-[#FFFDF9] p-2 shadow-[0_12px_28px_-6px_rgba(91,62,130,0.25)]"
        >
          {user ? (
            <>
              <div className="mb-1.5 flex items-center gap-2 rounded-xl border border-[#F4CFE2] bg-[#FFF3F8] px-3 py-2">
                {CharacterIcon ? (
                  <CharacterIcon className="h-8 w-8 shrink-0" />
                ) : (
                  <PlayerAvatarIcon className="h-8 w-8 shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="truncate font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                    {profile?.name || 'Coder'}
                  </p>
                  <p className="truncate text-[11px] font-bold text-[#7D639B]">
                    Lv. {displayLevel} &bull; {displayXp} XP
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  navigate('/profile');
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left font-[var(--font-display)] text-sm font-bold text-[#5B3E82] transition-colors hover:bg-[#F5EEFF]"
              >
                <User className="h-4 w-4" />
                <span>My Profile</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left font-[var(--font-display)] text-sm font-bold text-[#B82D6F] transition-colors hover:bg-[#FFE6F1]"
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  navigate('/login');
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left font-[var(--font-display)] text-sm font-bold text-[#5B3E82] transition-colors hover:bg-[#F5EEFF]"
              >
                <LogIn className="h-4 w-4" />
                <span>Log In</span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  navigate('/signup');
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left font-[var(--font-display)] text-sm font-bold text-[#B82D6F] transition-colors hover:bg-[#FFE6F1]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Create Account</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
