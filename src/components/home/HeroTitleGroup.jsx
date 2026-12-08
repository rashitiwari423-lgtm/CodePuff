import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { WORLDS } from '../../data/levels';

export default function HeroTitleGroup() {
  const navigate = useNavigate();
  const { user, isAuthenticated, progress } = useAuth();
  const { theme } = useTheme();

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
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/level/${nextGlobalId}`);
  };

  return (
    <div className="hero-content relative z-20 flex flex-col items-center text-center">
      <h1
        className="font-[var(--font-display)] text-4xl leading-tight font-extrabold tracking-tight text-[#45315D] sm:text-5xl xl:text-[3.75rem]"
        style={{
          textShadow: theme.isDark
            ? '0 3px 16px rgba(10, 15, 36, 0.7)'
            : '0 2px 0 rgba(255,255,255,0.95), 0 8px 24px rgba(109, 77, 154, 0.16)',
        }}
      >
        Welcome to{' '}
        <span style={{ color: theme.isDark ? '#7DD3FC' : 'var(--theme-primary)' }}>
          Puffland
        </span>
      </h1>

      <p className="mt-1.5 rounded-full bg-[#FFFDF9]/75 px-4 py-0.5 font-[var(--font-display)] text-sm font-semibold text-[#5B3E82] shadow-2xs backdrop-blur-xs sm:text-base">
        Your learning adventure awaits!
      </p>

      {/* ONE Dominant Primary Action */}
      <div className="mt-6 flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={handleContinue}
          style={{
            background: 'var(--theme-btn-gradient)',
            borderColor: 'var(--theme-button-border)',
            boxShadow: '0 14px 30px -6px var(--theme-glow)',
          }}
          className="inline-flex min-w-[250px] cursor-pointer items-center justify-center gap-3 rounded-full border-2 px-8 py-3.5 font-[var(--font-display)] text-lg font-bold tracking-wide text-white transition-all duration-150 select-none hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 sm:min-w-[280px] sm:py-4 sm:text-xl"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25">
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          </span>
          <span>Continue Adventure</span>
        </button>

        <p className="rounded-full border border-[#E5DAFA]/80 bg-[#FFFDF9]/82 px-3.5 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] shadow-2xs backdrop-blur-xs sm:text-sm">
          {worldName} • Level {levelInWorld}
        </p>
      </div>
    </div>
  );
}
