import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lock, Star, Check } from 'lucide-react';
import pufflandSky from '../assets/puffland-sky.jpg';
import MinimalNavHeader from '../components/layout/MinimalNavHeader';
import MapPathLayer from '../components/map/MapPathLayer';
import WorldNode from '../components/map/WorldNode';
import PipExplorer from '../components/map/PipExplorer';
import WorldPreviewCard from '../components/map/WorldPreviewCard';
import { WorldArtById } from '../components/map/WorldIslandArt';
import {
  StarSparkleIcon,
  TinyCloudIcon,
} from '../components/common/GameIcon';
import {
  INITIAL_WORLDS,
  resolveWorldsWithProgress,
} from '../data/playerMock';
import { useAuth } from '../context/AuthContext';

const WORLD_POSITIONS = {
  'logic-garden': {
    pos: 'left-[18%] top-[30%]',
    delay: '0s',
  },
  'loop-lake': {
    pos: 'left-[48%] top-[24%]',
    delay: '0.8s',
  },
  'function-forest': {
    pos: 'left-[80%] top-[32%]',
    delay: '1.5s',
  },
  'algorithm-castle': {
    pos: 'left-[37%] top-[71%]',
    delay: '0.4s',
  },
  'bug-boss-arena': {
    pos: 'left-[71%] top-[73%]',
    delay: '1.1s',
  },
};

export default function MapPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { progress } = useAuth();

  const { worlds } = useMemo(() => {
    const withLiveProgress = INITIAL_WORLDS.map((w) => {
      const startId = w.startLevelId || 1;
      const worldLevelIds = Array.from(
        { length: w.totalLevels },
        (_, i) => startId + i
      );
      const completedCount = worldLevelIds.filter(
        (id) => progress[id]?.completed
      ).length;
      const starsTotal = worldLevelIds.reduce((sum, id) => {
        const entry = progress[id];
        if (!entry?.completed) return sum;
        return sum + (entry.stars != null ? Number(entry.stars) : 1);
      }, 0);

      let worldNextLevel = startId;
      for (const id of worldLevelIds) {
        if (progress[id]?.completed) {
          worldNextLevel = Math.min(startId + w.totalLevels - 1, id + 1);
        } else {
          break;
        }
      }

      return {
        ...w,
        completedLevels: completedCount,
        starsEarned: Math.min(w.maxStars, starsTotal),
        nextPlayableLevel: worldNextLevel,
      };
    });

    const resolved = resolveWorldsWithProgress(withLiveProgress);
    return { worlds: resolved };
  }, [progress]);

  const [selectedWorldId, setSelectedWorldId] = useState('logic-garden');

  const selectedWorld =
    worlds.find((w) => w.id === selectedWorldId && w.unlocked) ??
    worlds.find((w) => w.id === selectedWorldId) ??
    worlds[0];

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#F7ECFC] text-[#45315D]">
      {/* Full-bleed Pastel Fantasy Sky Backdrop */}
      <img
        src={pufflandSky}
        alt="Puffland pastel sky, cherry blossoms, and distant lavender hills"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#F5EAFC]/38 via-transparent to-[#F6E9FA]/45"
      />

      {/* Ambient Clouds & Twinkling Sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden overflow-hidden sm:block"
      >
        <TinyCloudIcon className="animate-puff-cloud absolute top-[12%] left-[20%] w-20 opacity-80" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-[14%] right-[24%] w-16 opacity-75" />
        <StarSparkleIcon className="animate-puff-twinkle absolute top-[16%] left-[37%] h-4 w-4 opacity-85" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-[19%] right-[34%] h-5 w-5 opacity-80"
          fill="#CFEFFF"
          stroke="#36629B"
        />
      </div>

      {/* Same Light Floating Pill Header as Home */}
      <MinimalNavHeader pathname={pathname} />

      <main className="relative z-20 mx-auto flex w-full max-w-[1380px] flex-1 flex-col px-4 pb-5 sm:px-6">
        {/* Explore Puffland Header */}
        <div className="flex flex-col items-center pt-3 pb-2 text-center">
          <h1 className="flex items-center gap-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight text-[#45315D] drop-shadow-[0_2px_0_rgba(255,255,255,0.85)] sm:text-4xl">
            <span aria-hidden="true" className="text-xl text-[#F5B731] sm:text-2xl">
              ✨
            </span>
            <span>Explore Puffland</span>
            <span aria-hidden="true" className="text-xl text-[#F5B731] sm:text-2xl">
              ✨
            </span>
          </h1>
          <p className="mt-1.5 rounded-full border-2 border-[#E9D7C2] bg-[#FFFDF8]/95 px-5 py-1 text-xs font-extrabold text-[#5B3E82] shadow-[0_6px_16px_-6px_rgba(91,62,130,0.22)] sm:text-[13px]">
            Choose a world and continue your coding journey!
          </p>
        </div>

        {/* World Map Stage + Selected World Preview Panel */}
        <div className="flex flex-1 flex-col gap-5 pt-2 lg:flex-row lg:items-center lg:gap-6">
            {/* Desktop Spatial Floating Islands Stage */}
            <div className="relative hidden min-h-[540px] flex-1 md:block lg:min-h-[580px]">
              <MapPathLayer />

              {worlds.map((world) => {
                const cfg = WORLD_POSITIONS[world.id];
                return (
                  <WorldNode
                    key={world.id}
                    world={world}
                    isSelected={world.id === selectedWorld.id}
                    onSelect={setSelectedWorldId}
                    positionClass={cfg.pos}
                    floatDelay={cfg.delay}
                  />
                );
              })}

              {/* Pip Companion standing naturally in lower-left */}
              <div className="absolute bottom-1 left-2 z-30 xl:bottom-2 xl:left-4">
                <PipExplorer selectedWorld={selectedWorld} />
              </div>
            </div>

            {/* Mobile / Small Viewport Responsive World List */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
              {worlds.map((world) => {
                const isLocked = !world.unlocked;
                const isCompleted =
                  world.unlocked && world.completedLevels >= world.totalLevels;
                const isSelected = world.id === selectedWorld.id;
                const startId = world.startLevelId || 1;
                const endId = startId + (world.totalLevels || 5) - 1;

                return (
                  <button
                    key={world.id}
                    type="button"
                    disabled={isLocked}
                    onClick={() => {
                      if (!isLocked) setSelectedWorldId(world.id);
                    }}
                    className={`flex items-center gap-3 rounded-2xl border-2 p-3 text-left transition-all ${
                      isLocked
                        ? 'cursor-default border-[#DFCEF7] bg-[#FAF6FF]/90 opacity-82'
                        : isSelected
                          ? 'cursor-pointer border-[#EC549D] bg-[#FFF5FA] ring-3 ring-[#EC549D]/20'
                          : 'cursor-pointer border-[#E1CEF7] bg-[#FFFDF9]/95'
                    }`}
                  >
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#E6D8FA] bg-[#F5EEFF]">
                      <WorldArtById worldId={world.id} className="h-14 w-auto" />
                      {isLocked && (
                        <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-white/45 text-[#5D4382]">
                          <Lock className="h-4 w-4" />
                        </span>
                      )}
                      {isCompleted && (
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#2EAE63] text-white">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-[var(--font-display)] text-base font-bold text-[#45315D]">
                        {world.name}
                      </p>
                      <p className="text-[11px] font-bold text-[#9C4879]">
                        Levels {startId}&ndash;{endId}
                      </p>
                      {isLocked ? (
                        <p className="mt-0.5 text-[11px] font-extrabold text-[#7A619B]">
                          🔒 {world.unlockRequirementText}
                        </p>
                      ) : (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#8A540E]">
                          <Star className="h-3.5 w-3.5 fill-[#FFD66B] text-[#C8841B]" />
                          {world.starsEarned}/{world.maxStars} Stars
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Dock: Single Selected World Preview Panel */}
            <div className="flex shrink-0 items-center justify-center lg:pr-1">
              <WorldPreviewCard
                key={selectedWorld.id}
                world={selectedWorld}
                onEnterWorld={() => navigate(`/world/${selectedWorld.number}`)}
              />
            </div>
          </div>
      </main>
    </div>
  );
}
