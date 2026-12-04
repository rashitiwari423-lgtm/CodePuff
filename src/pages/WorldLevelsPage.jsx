import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import pufflandSky from '../assets/puffland-sky.jpg';
import MinimalNavHeader from '../components/layout/MinimalNavHeader';
import WorldPathStage, { WORLD_THEMES } from '../components/world/WorldPathStage';
import LevelDetailCard from '../components/world/LevelDetailCard';
import { StarSparkleIcon, TinyCloudIcon } from '../components/common/GameIcon';
import { CENTRAL_LEVELS } from '../data/levels';
import {
  INITIAL_WORLDS,
  resolveWorldsWithProgress,
} from '../data/playerMock';
import { useAuth } from '../context/AuthContext';

export default function WorldLevelsPage() {
  const { worldId } = useParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { progress, authLoading } = useAuth();

  const { world, allWorlds } = useMemo(() => {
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

      return {
        ...w,
        completedLevels: completedCount,
        starsEarned: Math.min(w.maxStars, starsTotal),
      };
    });

    const resolved = resolveWorldsWithProgress(withLiveProgress);
    const matched =
      resolved.find(
        (w) => String(w.number) === String(worldId) || w.id === worldId
      ) ?? null;

    return { world: matched, allWorlds: resolved };
  }, [progress, worldId]);

  const { worldLevels, currentLevel, highestUnlockedLevel, completedCount, worldStars } =
    useMemo(() => {
      if (!world) {
        return {
          worldLevels: [],
          currentLevel: null,
          highestUnlockedLevel: 1,
          completedCount: 0,
          worldStars: 0,
        };
      }

      const startId = world.startLevelId || 1;
      const rawLevels = CENTRAL_LEVELS.filter((l) => l.worldId === world.id);
      const list = rawLevels.length
        ? rawLevels
        : Array.from({ length: world.totalLevels }, (_, i) => ({
            id: startId + i,
            title: `Level ${startId + i}`,
            description: world.description,
            difficulty: 'Easy',
            reward: { xp: 50, coins: 20 },
          }));

      // Determine highest unlocked level in this world from Firestore sequential completion
      let highestId = startId;
      for (const lvl of list) {
        if (lvl.id === 1 || progress[lvl.id - 1]?.completed) {
          highestId = lvl.id;
        } else {
          break;
        }
      }

      const hydrated = list.map((lvl) => {
        const entry = progress[lvl.id] || {};
        const completed = Boolean(entry.completed);
        const unlocked =
          world.unlocked && (lvl.id === 1 || Boolean(progress[lvl.id - 1]?.completed));
        const stars = completed
          ? Math.max(1, Math.min(3, Number(entry.stars ?? 1)))
          : 0;

        let state = 'locked';
        if (completed) {
          state = 'completed';
        } else if (unlocked && lvl.id === highestId) {
          state = 'current';
        } else if (unlocked) {
          state = 'available';
        }

        return {
          ...lvl,
          state,
          completed,
          unlocked,
          stars,
          attempts: Number(entry.attempts || 0),
          bestScore: Number(entry.bestScore || 0),
        };
      });

      const current =
        hydrated.find((l) => l.state === 'current') ??
        hydrated[hydrated.length - 1];
      const doneCount = hydrated.filter((l) => l.completed).length;
      const starsSum = hydrated.reduce((sum, l) => sum + l.stars, 0);

      return {
        worldLevels: hydrated,
        currentLevel: current,
        highestUnlockedLevel: highestId,
        completedCount: doneCount,
        worldStars: Math.min(world.maxStars || 15, starsSum),
      };
    }, [world, progress]);

  const [selectedLevelId, setSelectedLevelId] = useState(
    () => highestUnlockedLevel
  );

  // Keep selected level synchronized with highest unlocked level when switching worlds or completing a level
  useEffect(() => {
    setSelectedLevelId(highestUnlockedLevel);
  }, [world?.id, highestUnlockedLevel]);

  if (!authLoading && (!world || !world.unlocked)) {
    return <Navigate to="/worlds" replace />;
  }

  const activeWorld = world || allWorlds[0];
  const theme = WORLD_THEMES[activeWorld.number] || WORLD_THEMES[1];
  const startId = activeWorld.startLevelId || 1;
  const endId = startId + (activeWorld.totalLevels || 5) - 1;
  const isWorldCompleted = completedCount >= (activeWorld.totalLevels || 5);

  const selectedLevel =
    worldLevels.find((l) => l.id === selectedLevelId) ??
    currentLevel ??
    worldLevels[0];

  if (!selectedLevel) return null;

  return (
    <div
      className={`relative flex min-h-screen w-full flex-col overflow-x-hidden bg-gradient-to-b ${theme.pageBg} text-[#45315D]`}
    >
      {/* Subtle Pastel Fantasy Sky Layer */}
      <img
        src={pufflandSky}
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-45 select-none"
      />

      {/* Ambient Clouds & Twinkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden overflow-hidden sm:block"
      >
        <TinyCloudIcon className="animate-puff-cloud absolute top-[11%] left-[18%] w-20 opacity-75" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-[14%] right-[22%] w-16 opacity-70" />
        <StarSparkleIcon className="animate-puff-twinkle absolute top-[18%] left-[38%] h-4 w-4 opacity-80" />
      </div>

      {/* Minimal Floating Header (Worlds icon highlighted cleanly) */}
      <MinimalNavHeader pathname={pathname} />

      <main className="relative z-20 mx-auto flex w-full max-w-[1380px] flex-1 flex-col px-4 pb-6 sm:px-6">
        {/* Top Row: Back to Worlds + World Title Ribbon */}
        <div className="relative flex flex-col items-center gap-2 pt-3 pb-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => navigate('/worlds')}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-full border-2 border-[#E1CEF7] bg-[#FFFDF9]/95 px-4 py-1.5 text-xs font-extrabold text-[#5B3E82] shadow-xs transition-all hover:border-[#C7A6F5] hover:bg-[#F5EEFF] sm:absolute sm:top-4 sm:left-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Worlds</span>
          </button>

          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border-3 border-[#F4C4DF] bg-[#FFFDF9]/96 px-6 py-1 shadow-[0_8px_20px_-6px_rgba(91,62,130,0.22)]">
              <span aria-hidden="true" className="text-xl">
                {activeWorld.emoji}
              </span>
              <h1 className="font-[var(--font-display)] text-2xl font-extrabold tracking-tight text-[#45315D] sm:text-3xl">
                {activeWorld.name}
              </h1>
            </div>
            <p className="mt-1.5 rounded-full border border-[#E6D8FA] bg-[#FFFDF9]/92 px-4 py-0.5 text-xs font-extrabold text-[#5B3E82] shadow-xs">
              World {activeWorld.number} &bull; Levels {startId}&ndash;{endId}
            </p>
          </div>
        </div>

        {/* Spacious 2-Column Stage: Winding Environment Path + ONE Detail Panel */}
        <div className="flex flex-1 flex-col gap-5 pt-1 lg:flex-row lg:items-center lg:gap-6">
          <div className="min-w-0 flex-1">
            <WorldPathStage
              world={activeWorld}
              levels={worldLevels}
              selectedLevelId={selectedLevel.id}
              onSelectLevel={setSelectedLevelId}
              currentLevel={currentLevel}
              completedCount={completedCount}
            />
          </div>

          <div className="flex shrink-0 items-center justify-center">
            <LevelDetailCard
              world={activeWorld}
              level={selectedLevel}
              worldStars={worldStars}
              isWorldCompleted={isWorldCompleted}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
