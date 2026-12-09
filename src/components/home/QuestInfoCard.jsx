import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Gift } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useSound } from '../../hooks/useSound';
import { WORLDS } from '../../data/levels';
import { getXpToNextLevel } from '../../firebase/userProgress';
import {
  DailyRewardStripModal,
  RewardCollectedPopup,
} from './DailyRewardCard';

export default function QuestInfoCard() {
  const navigate = useNavigate();
  const {
    user,
    profile,
    progress,
    stats,
    authLoading,
    dailyRewardState,
    dailyRewardPopup,
    dismissDailyRewardPopup,
    claimDailyReward,
  } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [isDailyOpen, setIsDailyOpen] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [roomVisited, setRoomVisited] = useState(false);

  useEffect(() => {
    try {
      const flag = localStorage.getItem(
        user?.uid ? `codepuff_visited_room_${user.uid}` : 'codepuff_visited_room_guest'
      );
      setRoomVisited(flag === '1');
    } catch {
      setRoomVisited(false);
    }
  }, [user?.uid]);

  const puzzlesDone = Math.min(3, user ? stats.levelsCompleted : 0);
  const starsDone = Math.min(10, user ? stats.totalStars : 0);
  const displayLevel = user ? (profile?.level ?? 1) : 1;
  const displayXp = user ? (profile?.xp ?? 0) : 0;
  const xpToNext = getXpToNextLevel(displayLevel);
  const xpPercent = Math.min(100, Math.round((displayXp / xpToNext) * 100));

  let nextGlobalId = 1;
  if (user && progress) {
    for (let id = 1; id <= 25; id += 1) {
      if (progress[id]?.completed) {
        nextGlobalId = Math.min(25, id + 1);
      } else {
        break;
      }
    }
  }
  const activeWorld =
    WORLDS.find(
      (w) => nextGlobalId >= w.startLevelId && nextGlobalId < w.startLevelId + w.totalLevels
    ) || WORLDS[0];
  const levelInWorld = nextGlobalId - activeWorld.startLevelId + 1;

  // Next playable puzzle level in Puzzle Island (levels 16–20) for direct one-tap quest jump
  let nextPuzzleLevelId = 16;
  if (user && progress) {
    for (let id = 16; id <= 20; id += 1) {
      if (!progress[id]?.completed) {
        nextPuzzleLevelId = id;
        break;
      }
    }
  }

  const handleQuestShortcut = (route) => {
    playSound('click');
    if (!user && route !== '/room') {
      navigate('/login');
      return;
    }
    navigate(route);
  };

  const handleDailyClaim = async () => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
      return;
    }
    if (!dailyRewardState.canClaimToday || isClaiming) return;

    setIsClaiming(true);
    try {
      const res = await claimDailyReward();
      if (res.ok) {
        setIsDailyOpen(false);
        playSound('dailyReward');
        showToast({ type: 'reward', message: '🎁 Daily Reward Claimed!' });
      }
    } catch (err) {
      console.error('Daily gift claim failed:', err);
      showToast({ type: 'error', message: 'Something went wrong. Please try again 💗' });
    } finally {
      setIsClaiming(false);
    }
  };

  return (
    <div className="grid w-full max-w-[430px] grid-cols-1 gap-3 min-[350px]:grid-cols-2 lg:flex lg:max-w-[252px] lg:flex-col lg:gap-2.5">
      {/* Compact Card 1: Daily Quest */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#E5DAFA]/95 bg-[#FFFDF9]/94 p-3 text-[#45315D] shadow-[0_10px_24px_-8px_rgba(78,56,118,0.16)] backdrop-blur-md sm:p-3.5 lg:bg-[#FFFDF9]/84 lg:p-3.5">
        <div className="flex items-center justify-between gap-1">
          <h2 className="whitespace-nowrap font-[var(--font-display)] text-[14px] font-bold text-[#45315D] sm:text-[15px] lg:text-sm">
            Daily Quest
          </h2>
          <button
            type="button"
            onClick={() => setIsDailyOpen(true)}
            title="Open Daily Reward"
            className={`inline-flex min-h-[24px] shrink-0 cursor-pointer items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold transition-colors active:scale-95 ${
              dailyRewardState.canClaimToday
                ? 'border-[#F4B3D1] bg-[#FFE8F2] text-[#B82D6F] hover:bg-[#FFD8EA]'
                : 'border-[#DFCEFA] bg-[#F5EEFF] text-[#5B3E82]'
            }`}
          >
            <Gift className="h-3 w-3 shrink-0" />
            <span className="hidden min-[385px]:inline">
              {dailyRewardState.canClaimToday ? 'Daily Gift' : '✓'}
            </span>
            <span className="min-[385px]:hidden">
              {dailyRewardState.canClaimToday ? 'Gift' : '✓'}
            </span>
          </button>
        </div>

        <ul className="mt-1.5 space-y-1 text-[12px] font-bold leading-snug text-[#5B3E82]">
          <li>
            <button
              type="button"
              onClick={() => handleQuestShortcut(`/level/${nextPuzzleLevelId}`)}
              className="flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg px-1 py-0.5 text-left transition-colors hover:bg-[#FAF5FF] active:scale-[0.98]"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-transform ${
                    puzzlesDone >= 3
                      ? 'scale-105 border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
                      : 'border-[#D9C7F5] bg-white'
                  }`}
                >
                  {puzzlesDone >= 3 && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
                <span>Solve 3 fun puzzles</span>
              </span>
              <span className="shrink-0 tabular-nums text-[#8B73AB]">{puzzlesDone}/3</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              onClick={() => handleQuestShortcut(`/level/${nextGlobalId}`)}
              className="flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg px-1 py-0.5 text-left transition-colors hover:bg-[#FAF5FF] active:scale-[0.98]"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-transform ${
                    starsDone >= 10
                      ? 'scale-105 border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
                      : 'border-[#D9C7F5] bg-white'
                  }`}
                >
                  {starsDone >= 10 && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
                <span>Collect 10 stars</span>
              </span>
              <span className="shrink-0 tabular-nums text-[#8B73AB]">{starsDone}/10</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              onClick={() => handleQuestShortcut('/room')}
              className="flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg px-1 py-0.5 text-left transition-colors hover:bg-[#FAF5FF] active:scale-[0.98]"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-transform ${
                    roomVisited
                      ? 'scale-105 border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
                      : 'border-[#D9C7F5] bg-white'
                  }`}
                >
                  {roomVisited && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                </span>
                <span>Visit your room</span>
              </span>
              <span className="shrink-0 tabular-nums text-[#8B73AB]">{roomVisited ? '1/1' : '0/1'}</span>
            </button>
          </li>
        </ul>
      </div>

      {/* Compact Card 2: Progress */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#E5DAFA]/95 bg-[#FFFDF9]/94 p-3 text-[#45315D] shadow-[0_10px_24px_-8px_rgba(78,56,118,0.16)] backdrop-blur-md sm:p-3.5 lg:bg-[#FFFDF9]/84 lg:p-3.5">
        <h2 className="font-[var(--font-display)] text-[15px] font-bold text-[#45315D] sm:text-base lg:text-sm">
          Progress
        </h2>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[12px] font-bold text-[#5B3E82]">
          <span>
            {activeWorld.emoji} {activeWorld.name}
          </span>
          <span className="shrink-0 text-[#7D639B]">Level {levelInWorld}</span>
        </div>

        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EAE0F8] lg:mt-2 lg:h-1.5">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${xpPercent}%`,
              backgroundImage:
                'linear-gradient(90deg, var(--theme-progress-from), var(--theme-progress-to))',
            }}
          />
        </div>

        <p className="mt-2 text-right text-[11px] font-bold tabular-nums text-[#7D639B] lg:mt-1.5">
          Lv. {displayLevel} • {displayXp}/{xpToNext} XP
        </p>
      </div>

      <DailyRewardStripModal
        isOpen={isDailyOpen}
        onClose={() => setIsDailyOpen(false)}
        dailyRewardState={dailyRewardState}
        onClaim={handleDailyClaim}
        isClaiming={isClaiming}
        isAuthenticated={Boolean(user)}
      />

      <RewardCollectedPopup
        reward={dailyRewardPopup}
        onClose={dismissDailyRewardPopup}
      />
    </div>
  );
}
