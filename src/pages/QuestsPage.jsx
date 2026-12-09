import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Compass, Lock } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import {
  CoinIcon,
  StarSparkleIcon,
  TinyBunnyIcon,
} from '../components/common/GameIcon';
import ThemeBackdrop from '../components/themes/ThemeBackdrop';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';

const QUEST_TABS = [
  { id: 'daily', label: 'Daily', icon: '🌸' },
  { id: 'weekly', label: 'Weekly', icon: '🗓' },
  { id: 'special', label: 'Special', icon: '⭐' },
];

const QUEST_ICON_TONES = {
  'daily-count-stars': 'border-[#F3DFAB] bg-[#FFF8E6]',
  'daily-apple-addition': 'border-[#F4D0E2] bg-[#FFF3F9]',
  'daily-word-explorer': 'border-[#D9E7FD] bg-[#F1F6FF]',
  'daily-pattern-puzzle': 'border-[#E2D6FA] bg-[#F6F1FF]',
  'daily-wonder-explorer': 'border-[#BBE49E] bg-[#F2FCEB]',
  'daily-creative-spark': 'border-[#F4D0E2] bg-[#FFF3F9]',
  'weekly-explore-worlds': 'border-[#D9E7FD] bg-[#F1F6FF]',
  'weekly-learning-stars': 'border-[#F3DFAB] bg-[#FFF8E6]',
  'weekly-puzzle-explorer': 'border-[#E2D6FA] bg-[#F6F1FF]',
  'weekly-learning-adventure': 'border-[#D9E7FD] bg-[#F1F6FF]',
  'weekly-pip-super-week': 'border-[#F4D0E2] bg-[#FFF3F9]',
  'special-first-adventure': 'border-[#F3DFAB] bg-[#FFF8E6]',
  'special-star-collector': 'border-[#F3DFAB] bg-[#FFF8E6]',
  'special-world-explorer': 'border-[#D9E7FD] bg-[#F1F6FF]',
  'special-super-learner': 'border-[#E2D6FA] bg-[#F6F1FF]',
  'special-pips-best-friend': 'border-[#F4D0E2] bg-[#FFF3F9]',
};

export default function QuestsPage() {
  const navigate = useNavigate();
  const { user, quests, dailyRewardState, authLoading, claimQuest } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [activeTab, setActiveTab] = useState('daily');
  const [claimingId, setClaimingId] = useState(null);
  const [notice, setNotice] = useState(null);

  const handleClaim = async (quest) => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!quest.canClaim || claimingId) return;

    setNotice(null);
    setClaimingId(quest.id);
    try {
      const res = await claimQuest(quest);
      if (res.ok) {
        playSound('coin');
        setNotice({
          type: 'success',
          text: `🎉 Claimed +${quest.rewardXp} XP and +${quest.rewardCoins} Coins!`,
        });
        showToast({ type: 'reward', message: '🎁 Quest Reward Claimed!' });
      } else if (res.reason === 'already_claimed') {
        setNotice({
          type: 'error',
          text: 'You already claimed this quest reward! 🌸',
        });
      }
    } catch (err) {
      console.error('Failed to claim quest reward:', err);
      const msg = 'Something went wrong. Please try again 💗';
      setNotice({ type: 'error', text: msg });
      showToast({ type: 'error', message: msg });
    } finally {
      setClaimingId(null);
    }
  };

  if (authLoading) {
    return (
      <GameShell>
        <div className="flex flex-1 items-center justify-center bg-[#F7ECFC] py-20">
          <div className="flex items-center gap-3 rounded-full border border-[#DFD1F5] bg-[#FFFDF9] px-6 py-3 shadow-sm">
            <TinyBunnyIcon className="h-8 w-8 animate-pulse" />
            <span className="font-[var(--font-display)] text-base font-bold text-[#5B3E82]">
              Opening your quest journal...
            </span>
          </div>
        </div>
      </GameShell>
    );
  }

  const streakDays = dailyRewardState?.days || [];
  const visibleQuests = quests.filter(
    (q) => (q.category || 'daily') === activeTab
  );

  return (
    <GameShell>
      <div className="wp-themed-page-bg relative flex flex-1 flex-col overflow-x-hidden bg-[#F7ECFC]">
        {/* Active Theme Ambient Accents */}
        <ThemeBackdrop variant="page" />

        <div className="relative z-10 mx-auto flex w-full max-w-[940px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6">
          {/* Adventure Quest Journal Header */}
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/92 p-5 shadow-[0_12px_28px_-8px_rgba(78,56,118,0.14)] backdrop-blur-md">
            <div className="flex items-center gap-3.5">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#E7D8FA] bg-[#FAF4FF]">
                <TinyBunnyIcon className="h-10 w-10" />
              </div>
              <div>
                <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D] md:text-[1.75rem]">
                  Quests
                </h1>
                <p className="text-xs font-semibold text-[#6F5893] md:text-sm">
                  Complete fun learning quests and earn awesome rewards! ✨
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate(user ? '/map' : '/login')}
              aria-label={user ? 'Explore WonderPuff World Map' : 'Log In to Track Quests'}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border border-[#DDD0F4] bg-[#FAF6FF] px-4 py-2 font-[var(--font-display)] text-sm font-semibold text-[#5B3E82] shadow-2xs transition-colors hover:border-[#CBB6EE] hover:bg-[#F1E9FF]"
            >
              <Compass className="h-4 w-4 text-[#7D5AA6]" />
              <span>{user ? '🌈 Explore WonderPuff' : 'Log In to Track'}</span>
            </button>
          </header>

          {/* Quest Category Tabs: Daily | Weekly | Special */}
          <div
            role="tablist"
            aria-label="Quest categories"
            className="flex items-center gap-2 overflow-x-auto pb-0.5"
          >
            {QUEST_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-[var(--font-display)] text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'border-[#E7B5D4] bg-[#F8EBF6] text-[#9A235C] shadow-[0_4px_14px_-4px_rgba(217,67,139,0.2)]'
                      : 'border-[#E5DAFA] bg-[#FFFDF9]/80 text-[#6C5591] hover:bg-[#FAF5FF]'
                  }`}
                >
                  <span aria-hidden="true">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Compact Daily Streak + Quest Chest Strip */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <section
              aria-label="Daily Streak"
              className="rounded-2xl border border-[#DFD1F5] bg-[#FFFDF9]/90 px-4 py-3 shadow-xs md:col-span-8"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                    🔥 Learning Streak
                  </h2>
                  <p className="text-[11px] font-semibold text-[#6F5893]">
                    Keep exploring WonderPuff every day!
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[#7D639B]">
                  Day {dailyRewardState?.activeDay || 1} of 7
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-7 gap-1 sm:gap-1.5">
                {streakDays.map((dayItem) => {
                  const isClaimed = dayItem.status === 'claimed';
                  const isCurrent = dayItem.status === 'current';
                  return (
                    <div
                      key={dayItem.day}
                      className="flex flex-col items-center gap-1 text-center"
                    >
                      <span className="text-[9px] font-bold text-[#7D639B] sm:text-[10px]">
                        Day {dayItem.day}
                      </span>
                      <span
                        title={`Day ${dayItem.day}: ${dayItem.label}`}
                        className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold ${
                          isClaimed
                            ? 'border-[#A6DFB8] bg-[#EFFDF3] text-[#237443]'
                            : isCurrent
                              ? 'border-[#EC549D]/65 bg-[#FFF0F7] text-[#B83978] shadow-[0_0_10px_rgba(236,84,157,0.28)]'
                              : 'border-[#E5DAFA] bg-[#F5F0FC] text-[#8E79AD]'
                        }`}
                      >
                        {isClaimed ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                        ) : isCurrent ? (
                          '●'
                        ) : (
                          <Lock className="h-3 w-3" />
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section
              aria-label="Quest Chest"
              className="flex items-center gap-3 rounded-2xl border border-[#E7DCF7] bg-[#FFFDF9]/90 px-4 py-3 shadow-xs md:col-span-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0D58C] bg-[#FFF8DF] text-xl">
                🎁
              </div>
              <div className="min-w-0">
                <h2 className="font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                  🎁 Quest Chest
                </h2>
                <p className="text-[11px] font-semibold leading-snug text-[#6F5893]">
                  Complete quests to unlock bonus rewards!
                </p>
              </div>
            </section>
          </div>

          {notice && (
            <div
              role="status"
              className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-semibold shadow-2xs ${
                notice.type === 'success'
                  ? 'border-[#A6DFB8] bg-[#EFFDF3] text-[#237443]'
                  : 'border-[#F2B8D4] bg-[#FFF0F7] text-[#B83978]'
              }`}
            >
              {notice.type === 'success' && (
                <StarSparkleIcon className="animate-puff-twinkle h-4 w-4 shrink-0" />
              )}
              <span>{notice.text}</span>
              {notice.type === 'success' && (
                <span aria-hidden="true" className="text-base">
                  🐰🎉
                </span>
              )}
            </div>
          )}

          {/* Active Tab Content */}
          {visibleQuests.length === 0 ? (
            <div className="rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/92 px-6 py-12 text-center shadow-xs">
              <p className="font-[var(--font-display)] text-lg font-bold text-[#45315D]">
                More adventures coming soon! 🌸
              </p>
              <p className="mt-1 text-xs font-semibold text-[#7D639B]">
                Check back in the Daily tab to complete today&apos;s learning quests!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleQuests.map((quest) => {
                const iconTone =
                  QUEST_ICON_TONES[quest.id] || 'border-[#E5DAFA] bg-[#F8F3FF]';

                return (
                  <article
                    key={quest.id}
                    onClick={() => {
                      if (quest.canClaim) {
                        handleClaim(quest);
                      } else if (!quest.claimed) {
                        playSound('click');
                        navigate(user ? quest.targetRoute || '/map' : '/login');
                      }
                    }}
                    className={`group flex flex-col justify-between gap-4 rounded-2xl border bg-[#FFFDF9]/94 p-4 shadow-[0_10px_24px_-10px_rgba(78,56,118,0.14)] backdrop-blur-xs transition-all duration-150 hover:-translate-y-0.5 sm:flex-row sm:items-center md:px-5 ${
                      !quest.claimed ? 'cursor-pointer active:scale-[0.99]' : ''
                    } ${
                      quest.completed
                        ? 'border-[#CEB9F2]'
                        : 'border-[#E2D5F7]'
                    }`}
                  >
                    {/* Left: Dedicated Icon + Quest Copy + CodePuff Progress Bar */}
                    <div className="flex min-w-0 flex-1 items-start gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl ${iconTone}`}
                      >
                        {quest.icon}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-[var(--font-display)] text-base font-bold text-[#45315D]">
                            {quest.title}
                          </h3>
                          {quest.completed && (
                            <span
                              title="Mission completed"
                              className="inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#E8FAEE] text-[#237443]"
                            >
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 text-xs font-semibold text-[#725B96]">
                          {quest.description}
                        </p>

                        <div className="mt-2.5 flex items-center gap-3">
                          <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-[#EFE6FC]">
                            <div
                              className="relative h-full rounded-full bg-gradient-to-r from-[#EC549D] to-[#9B7CF6] transition-all duration-300 after:absolute after:inset-x-0 after:top-0 after:h-1/2 after:bg-white/25"
                              style={{ width: `${quest.percent}%` }}
                            />
                          </div>
                          <span className="shrink-0 font-[var(--font-display)] text-xs font-bold tabular-nums text-[#5B3E82]">
                            {quest.currentProgress} / {quest.target}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Game HUD Reward Capsules + Claim Action */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D4E4FC] bg-[#EFF6FF] px-2.5 py-1 text-[#355E99]">
                          <span>✨ {quest.rewardXp} XP</span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#F0D58C] bg-[#FFF8DF] px-2.5 py-1 text-[#8E5912]">
                          <CoinIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>{quest.rewardCoins}</span>
                        </span>
                      </div>

                      {quest.claimed ? (
                        <span className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#A6DFB8] bg-[#EFFDF3] px-4 py-2 font-[var(--font-display)] text-xs font-bold text-[#237443]">
                          ✓ Claimed
                        </span>
                      ) : quest.canClaim ? (
                        <button
                          type="button"
                          disabled={claimingId === quest.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleClaim(quest);
                          }}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-4 py-2 font-[var(--font-display)] text-xs font-semibold text-white shadow-[0_6px_14px_-4px_rgba(217,67,139,0.4)] transition-all duration-150 hover:from-[#F46AAE] hover:to-[#DE4B92] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <span>
                            {claimingId === quest.id
                              ? 'Claiming...'
                              : '🎁 Claim Reward'}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            playSound('click');
                            navigate(user ? quest.targetRoute || '/map' : '/login');
                          }}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD0F4] bg-[#FAF6FF] px-4 py-2 font-[var(--font-display)] text-xs font-semibold text-[#5B3E82] shadow-2xs transition-colors hover:border-[#CBB6EE] hover:bg-[#EFE6FC] active:scale-95"
                        >
                          <span>
                            {quest.currentProgress > 0 ? '▶ Continue' : '▶ Play Now'}
                          </span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </GameShell>
  );
}
