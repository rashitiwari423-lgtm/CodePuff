import React, { useMemo, useState } from 'react';
import { Check, Lock, Sparkles } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import ThemeBackdrop from '../components/themes/ThemeBackdrop';
import { StarSparkleIcon } from '../components/common/GameIcon';
import { ACHIEVEMENT_CATEGORIES } from '../data/achievementsData';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';

export default function AchievementsPage() {
  const { user, achievements, claimAchievement } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [activeCategory, setActiveCategory] = useState('all');
  const [claimingId, setClaimingId] = useState(null);

  const filteredAchievements = useMemo(() => {
    if (activeCategory === 'all') return achievements;
    return achievements.filter((ach) => ach.category === activeCategory);
  }, [achievements, activeCategory]);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const handleClaim = async (ach) => {
    if (!user || !ach.unlocked || ach.claimed || claimingId) return;
    setClaimingId(ach.id);
    try {
      const res = await claimAchievement(ach);
      if (res?.ok) {
        playSound('achievement');
        showToast({
          type: 'achievement',
          message: `🏆 Claimed +${ach.rewardXp} XP from ${ach.title}!`,
        });
      }
    } catch (err) {
      console.error('Failed to claim achievement:', err);
      showToast({
        type: 'error',
        message: 'Something went wrong. Please try again 💗',
      });
    } finally {
      setClaimingId(null);
    }
  };

  return (
    <GameShell>
      <div className="wp-themed-page-bg relative flex flex-1 flex-col overflow-x-hidden bg-[#F7ECFC]">
        {/* Active Theme Ambient Accents */}
        <ThemeBackdrop variant="page" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1060px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6">
          {/* WonderPuff Achievements Header Card */}
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/94 p-5 shadow-[0_12px_28px_-8px_rgba(78,56,118,0.14)] backdrop-blur-md">
            <div className="flex items-center gap-3.5">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#F2D99A] bg-[#FFF9E6] text-3xl">
                🏆
              </div>
              <div>
                <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D] md:text-[1.75rem]">
                  WonderPuff Achievements
                </h1>
                <p className="text-xs font-semibold text-[#6F5893] md:text-sm">
                  Look how much you&apos;ve discovered! Keep going! ✨
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-4 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#B82D6F] sm:text-sm">
              <Sparkles className="h-4 w-4" />
              <span>
                {unlockedCount} / {achievements.length} Unlocked
              </span>
            </span>
          </header>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Achievement categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap"
          >
            {ACHIEVEMENT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    playSound('click');
                    setActiveCategory(cat.id);
                  }}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-[var(--font-display)] text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'border-[#E7B5D4] bg-[#F8EBF6] text-[#9A235C] shadow-[0_4px_14px_-4px_rgba(217,67,139,0.2)]'
                      : 'border-[#E5DAFA] bg-[#FFFDF9]/88 text-[#6C5591] hover:bg-[#FAF5FF]'
                  }`}
                >
                  <span aria-hidden="true">{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Achievements Card Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredAchievements.map((ach) => {
              const isUnlocked = ach.state === 'unlocked';
              const isInProgress = ach.state === 'in_progress';
              const starCount = ach.rewardStars || 1;

              return (
                <article
                  key={ach.id}
                  className={`flex flex-col justify-between rounded-[1.75rem] border-2 p-4 text-center transition-all duration-150 ${
                    isUnlocked
                      ? 'border-[#F4B3D1] bg-[#FFFDF9] shadow-[0_12px_26px_-8px_rgba(236,84,157,0.22)] hover:-translate-y-1'
                      : isInProgress
                        ? 'border-[#DFCEFA] bg-[#FFFDF9]/96 shadow-[0_10px_24px_-10px_rgba(78,56,118,0.14)] hover:-translate-y-0.5'
                        : 'border-[#E6D8FA] bg-[#F6F1FC]/90 opacity-85'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="relative flex w-full justify-center">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 text-3xl ${
                          isUnlocked
                            ? 'animate-puff-float-slow border-[#FFD66B] bg-[#FFF8E0]'
                            : isInProgress
                              ? 'border-[#DFCEFA] bg-[#F5EEFF]'
                              : 'border-[#DFCEFA] bg-[#EDE5FA] grayscale-[25%]'
                        }`}
                      >
                        {ach.icon}
                      </div>

                      {isUnlocked ? (
                        <StarSparkleIcon className="animate-puff-twinkle absolute top-0 right-2 h-4 w-4" />
                      ) : !isInProgress ? (
                        <span className="absolute top-0 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#EAE0F8] text-[#7D639B]">
                          <Lock className="h-3.5 w-3.5" />
                        </span>
                      ) : null}
                    </div>

                    <h2 className="mt-3 font-[var(--font-display)] text-base font-bold text-[#45315D]">
                      {ach.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-semibold leading-snug text-[#725B96]">
                      {ach.description}
                    </p>
                  </div>

                  <div className="mt-3.5 flex flex-col gap-2.5">
                    <div className="flex justify-center">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#F2D99A] bg-[#FFF9E6] px-3 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#8A540E]">
                        <span>⭐</span>
                        <span>
                          {starCount} {starCount === 1 ? 'Star' : 'Stars'}
                        </span>
                      </span>
                    </div>

                    {isUnlocked ? (
                      user && !ach.claimed ? (
                        <button
                          type="button"
                          disabled={claimingId === ach.id}
                          onClick={() => handleClaim(ach)}
                          className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-3 py-2 font-[var(--font-display)] text-xs font-bold text-white shadow-[0_6px_14px_-4px_rgba(217,67,139,0.4)] transition-all hover:from-[#F46AAE] hover:to-[#DE4B92] active:scale-95 disabled:opacity-60"
                        >
                          <span>
                            {claimingId === ach.id
                              ? 'Claiming...'
                              : `🎁 Claim +${ach.rewardXp} XP`}
                          </span>
                        </button>
                      ) : (
                        <div className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border border-[#A6DFB8] bg-[#EFFDF3] px-3 py-2 font-[var(--font-display)] text-xs font-bold text-[#237443]">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          <span>Unlocked</span>
                        </div>
                      )
                    ) : (
                      <div className="rounded-xl border border-[#EFE3FA] bg-[#FAF6FF] px-3 py-2">
                        <div className="flex items-center justify-between text-[11px] font-extrabold text-[#7D639B]">
                          <span>{isInProgress ? 'Progress' : 'Keep exploring!'}</span>
                          <span className="tabular-nums text-[#45315D]">
                            {ach.currentProgress} / {ach.target}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE6FC]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isInProgress
                                ? 'bg-gradient-to-r from-[#EC549D] to-[#9B7CF6]'
                                : 'bg-[#CBB7EB]'
                            }`}
                            style={{ width: `${ach.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </GameShell>
  );
}
