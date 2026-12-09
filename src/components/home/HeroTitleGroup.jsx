import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useSound } from '../../hooks/useSound';
import { WORLDS } from '../../data/levels';

export default function HeroTitleGroup({ mobileSceneSlot = null }) {
  const navigate = useNavigate();
  const { user, isAuthenticated, progress } = useAuth();
  const { theme } = useTheme();
  const { playSound } = useSound();

  const { worldName, levelInWorld, nextGlobalId } = useMemo(() => {
    const safeProgress = user ? progress || {} : {};
    let nextId = 1;
    for (let id = 1; id <= 25; id += 1) {
      if (safeProgress[id]?.completed) {
        nextId = Math.min(25, id + 1);
      } else {
        break;
      }
    }
    const activeWorld =
      WORLDS.find(
        (w) =>
          nextId >= w.startLevelId && nextId < w.startLevelId + w.totalLevels
      ) || WORLDS[0];

    return {
      worldName: activeWorld.name,
      levelInWorld: nextId - activeWorld.startLevelId + 1,
      nextGlobalId: nextId,
    };
  }, [user, progress]);

  const handleContinue = () => {
    playSound('click');
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/level/${nextGlobalId}`);
  };

  const handleExploreWorlds = () => {
    playSound('click');
    navigate('/worlds');
  };

  return (
    <div className="hero-content relative z-20 flex w-full max-w-[440px] flex-col items-center text-center lg:w-auto lg:max-w-none">
      <h1
        className="font-[var(--font-display)] text-[2rem] leading-[1.06] font-extrabold tracking-tight text-[#45315D] min-[390px]:text-[2.2rem] sm:text-5xl xl:text-[3.75rem]"
        style={{
          textShadow: theme.isDark
            ? '0 3px 16px rgba(10, 15, 36, 0.7)'
            : '0 2px 0 rgba(255,255,255,0.95), 0 8px 24px rgba(109, 77, 154, 0.16)',
        }}
      >
        Welcome to{' '}
        <span className="block lg:inline" style={{ color: theme.isDark ? '#7DD3FC' : 'var(--theme-primary)' }}>
          Puffland
        </span>
      </h1>

      <p className="relative z-20 mt-2.5 rounded-full border border-[#E5DAFA]/80 bg-[#FFFDF9]/92 px-4 py-1 font-[var(--font-display)] text-[13px] font-bold text-[#5B3E82] shadow-xs backdrop-blur-xs sm:text-base lg:mt-1.5 lg:border-0 lg:bg-[#FFFDF9]/75 lg:py-0.5 lg:font-semibold lg:shadow-2xs">
        Your learning adventure awaits!
      </p>

      {/* Mobile-Only Integrated Scenic Meadow + Prominent Pip (hidden on desktop) */}
      {mobileSceneSlot && (
        <div className="relative mt-3 flex h-[156px] w-full items-end justify-center sm:h-[172px] lg:hidden">
          {mobileSceneSlot}
        </div>
      )}

      {/* Primary CTA (+ Mobile-Only Explore Worlds secondary pill) + World Level Status */}
      <div className="relative z-20 -mt-1 flex w-full flex-col items-center gap-3 sm:mt-0 lg:mt-6 lg:w-auto lg:gap-2.5">
        <button
          type="button"
          onClick={handleContinue}
          style={{
            background: 'var(--theme-btn-gradient)',
            borderColor: 'var(--theme-button-border)',
            boxShadow: '0 14px 30px -6px var(--theme-glow)',
          }}
          className="inline-flex min-h-[56px] w-[90%] max-w-[350px] cursor-pointer items-center justify-center gap-3 rounded-full border-2 px-6 py-3 font-[var(--font-display)] text-[19px] font-bold tracking-wide text-white transition-all duration-150 select-none hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0.5 active:scale-[0.98] sm:w-auto sm:min-w-[280px] sm:px-8 sm:py-4 sm:text-xl"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25">
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          </span>
          <span>Continue Adventure</span>
        </button>

        {/* Mobile-Only Secondary Button: Explore Worlds (hidden on desktop) */}
        <button
          type="button"
          onClick={handleExploreWorlds}
          className="inline-flex min-h-[52px] w-[90%] max-w-[350px] cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-[#D9C7F5] bg-[#FFFDF9]/95 px-6 py-2.5 font-[var(--font-display)] text-[17px] font-bold text-[#45315D] shadow-[0_10px_22px_-8px_rgba(78,56,118,0.2)] backdrop-blur-sm transition-all duration-150 select-none hover:-translate-y-0.5 hover:border-[#F4B3D1] hover:bg-[#FFFDF9] active:translate-y-0.5 active:scale-[0.98] lg:hidden"
        >
          <span aria-hidden="true" className="text-xl leading-none">
            🌍
          </span>
          <span>Explore Worlds</span>
        </button>

        <p className="rounded-full border border-[#E5DAFA]/90 bg-[#FFFDF9]/94 px-4 py-1 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] shadow-xs backdrop-blur-xs sm:text-sm lg:bg-[#FFFDF9]/82 lg:px-3.5 lg:py-0.5 lg:shadow-2xs">
          {worldName} • Level {levelInWorld}
        </p>
      </div>
    </div>
  );
}
