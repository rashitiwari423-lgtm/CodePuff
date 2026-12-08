import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, Check, Gift, Lock, Sparkles, X } from 'lucide-react';
import GameButton from '../common/GameButton';
import {
  CoinIcon,
  GemIcon,
  HeartIcon,
  StarSparkleIcon,
} from '../common/GameIcon';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useSound } from '../../hooks/useSound';

function RewardGraphic({ item, className = 'h-5 w-5' }) {
  if (item.special) {
    return <span className="leading-none">🎁</span>;
  }
  switch (item.type) {
    case 'coins':
      return <CoinIcon className={className} />;
    case 'gems':
      return <GemIcon className={className} />;
    case 'hearts':
      return <HeartIcon className={className} />;
    case 'xp':
      return <StarSparkleIcon className={className} />;
    default:
      return <span className="leading-none">{item.icon}</span>;
  }
}

export function RewardCollectedPopup({ reward, onClose }) {
  if (!reward) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-reward-collected-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#321E4A]/45 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-sm rounded-[2rem] border-3 border-[#F4B3D1] bg-[#FFFDF9] p-6 text-center shadow-[0_24px_55px_-12px_rgba(69,49,93,0.42)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reward popup"
          className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EADCF8] bg-[#FFF9F3] text-[#7D639B] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-3 border-[#F5CD67] bg-[#FFF4CC] text-3xl shadow-xs">
          <RewardGraphic item={reward} className="h-9 w-9" />
        </div>

        <h3
          id="daily-reward-collected-title"
          className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]"
        >
          🎉 Reward Collected!
        </h3>

        {reward.specialTitle && (
          <p className="mt-1 text-xs font-extrabold uppercase tracking-wide text-[#B82D6F]">
            {reward.specialTitle}
          </p>
        )}

        <div className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full border-2 border-[#F4B3D1] bg-[#FFE8F2] px-4 py-1.5 font-[var(--font-display)] text-lg font-bold text-[#B82D6F]">
          <RewardGraphic item={reward} className="h-5 w-5" />
          <span>{reward.label}</span>
        </div>

        <p className="mt-3 text-sm font-bold text-[#6F578D]">
          Come back tomorrow! 💗
        </p>

        <div className="mt-5 flex justify-center">
          <GameButton
            variant="primary"
            size="sm"
            onClick={onClose}
            className="px-6 py-2 text-sm"
          >
            <span>Yay! ✨</span>
          </GameButton>
        </div>
      </div>
    </div>
  );
}

export function DailyRewardStripModal({
  isOpen,
  onClose,
  dailyRewardState,
  onClaim,
  isClaiming,
  isAuthenticated,
}) {
  if (!isOpen) return null;

  const { days, canClaimToday, activeDay } = dailyRewardState;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-reward-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#321E4A]/45 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-3xl rounded-[2rem] border-3 border-[#E6D8FA] bg-[#FFFDF9] p-5 shadow-[0_24px_55px_-12px_rgba(69,49,93,0.42)] md:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close daily rewards"
          className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EADCF8] bg-[#FFF9F3] text-[#7D639B] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2.5 pr-8">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#F4B3D1] bg-[#FFE6F1] text-xl shadow-xs">
            🎁
          </span>
          <div>
            <h2
              id="daily-reward-modal-title"
              className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]"
            >
              🎁 Daily Reward
            </h2>
            <p className="text-xs font-bold text-[#6F578D] md:text-sm">
              Come back every day for a little learning surprise!
            </p>
          </div>
        </div>

        {/* Visual 7-Day Horizontal Strip */}
        <div
          aria-label="7-day daily reward strip"
          className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-7"
        >
          {days.map((item) => {
            const isClaimed = item.status === 'claimed';
            const isCurrent = item.status === 'current';

            return (
              <div
                key={item.day}
                className={`flex flex-col items-center justify-between rounded-2xl border-2 px-2 py-3 text-center transition-colors ${
                  isClaimed
                    ? 'border-[#8ADBA3] bg-[#ECFFF2]'
                    : isCurrent
                      ? 'border-[#EC549D] bg-[#FFE8F2] shadow-sm'
                      : 'border-[#E6D8FA] bg-[#F8F3FF] opacity-85'
                }`}
              >
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                    isClaimed
                      ? 'bg-[#D6F7E1] text-[#1E6B3E]'
                      : isCurrent
                        ? 'bg-[#FFF9F3] text-[#B82D6F]'
                        : 'bg-[#EDE3FC] text-[#6F578D]'
                  }`}
                >
                  {isClaimed ? '✓' : isCurrent ? '🎁' : '🔒'} Day {item.day}
                </span>

                <div className="my-2 flex h-7 items-center justify-center text-2xl leading-none">
                  <RewardGraphic item={item} className="h-6 w-6" />
                </div>

                <p className="text-xs font-extrabold leading-tight text-[#45315D]">
                  {item.label}
                </p>

                {item.special && (
                  <span className="mt-1 rounded-full bg-[#FFF2CC] px-1.5 py-0.5 text-[10px] font-extrabold text-[#8C581A]">
                    Bonus
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EADCF8] bg-[#FAF4FF] px-4 py-3">
          <div className="text-xs font-bold text-[#5B3E82]">
            {isAuthenticated
              ? canClaimToday
                ? `Day ${activeDay} reward is ready to collect!`
                : 'You already collected today’s surprise — see you tomorrow! 💗'
              : 'Log in to collect and save your daily Puffland rewards!'}
          </div>

          {canClaimToday ? (
            <GameButton
              variant="primary"
              size="sm"
              disabled={isClaiming}
              onClick={onClaim}
              className="px-5 py-2 text-sm"
            >
              <Gift className="h-4 w-4" />
              <span>
                {isClaiming
                  ? 'Collecting...'
                  : isAuthenticated
                    ? 'Claim Reward 🎁'
                    : 'Log In to Claim'}
              </span>
            </GameButton>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#8ADBA3] bg-[#ECFFF2] px-4 py-2 font-[var(--font-display)] text-sm font-bold text-[#1E6B3E]"
            >
              <Check className="h-4 w-4" />
              <span>✓ Claimed Today</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DailyRewardCard() {
  const navigate = useNavigate();
  const {
    user,
    authLoading,
    dailyRewardState,
    dailyRewardPopup,
    dismissDailyRewardPopup,
    claimDailyReward,
  } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimError, setClaimError] = useState('');

  const { activeDay, canClaimToday, todayReward, days } = dailyRewardState;

  const handleClaim = async () => {
    if (authLoading) return;
    if (!user) {
      navigate('/login');
      return;
    }
    if (!canClaimToday || isClaiming) return;

    setClaimError('');
    setIsClaiming(true);
    try {
      const result = await claimDailyReward();
      if (result.ok) {
        setIsCalendarOpen(false);
        playSound('dailyReward');
        showToast({ type: 'reward', message: '🎁 Daily Reward Claimed' });
      }
    } catch (err) {
      console.error('Daily reward claim failed:', err);
      const msg = 'Something went wrong. Please try again 💗';
      setClaimError(msg);
      showToast({ type: 'error', message: msg });
    } finally {
      setIsClaiming(false);
    }
  };

  return (
    <>
      <div className="relative w-[240px] rounded-2xl border border-[#DFD1F5] bg-[#FFFDF9]/90 p-3.5 text-[#45315D] shadow-[0_12px_28px_-8px_rgba(78,56,118,0.14)] backdrop-blur-md md:w-[265px]">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#F0D58C] bg-[#FFF8DF] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase text-[#9A6518]">
            <Sparkles className="h-3 w-3" />
            Day {activeDay} / 7
          </span>

          <button
            type="button"
            onClick={() => setIsCalendarOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E5DAFA] bg-white/80 px-2 py-0.5 text-[11px] font-bold text-[#5B3E82] transition-colors hover:bg-[#F5EEFF]"
          >
            <CalendarDays className="h-3 w-3" />
            <span>7 Days</span>
          </button>
        </div>

        <h2 className="font-[var(--font-display)] text-sm font-bold leading-snug text-[#45315D] md:text-[15px]">
          🎁 Daily Reward
        </h2>
        <p className="mt-0.5 text-[11px] font-semibold leading-snug text-[#6F578D]">
          Come back every day for a little learning surprise!
        </p>

        {/* Compact 7-day horizontal strip preview */}
        <button
          type="button"
          onClick={() => setIsCalendarOpen(true)}
          aria-label="Open 7-day daily reward strip"
          className="mt-2 grid w-full cursor-pointer grid-cols-7 gap-1 rounded-xl border border-[#E8DDF9] bg-[#FBF8FF]/90 p-1.5 transition-colors hover:border-[#D3BEEF]"
        >
          {days.map((item) => {
            const isClaimed = item.status === 'claimed';
            const isCurrent = item.status === 'current';
            return (
              <div
                key={item.day}
                title={`Day ${item.day}: ${item.label}`}
                className={`flex flex-col items-center rounded-lg py-1 text-[10px] font-bold ${
                  isClaimed
                    ? 'bg-[#ECFFF2] text-[#1E6B3E]'
                    : isCurrent
                      ? 'border border-[#EC549D]/45 bg-[#FFF0F7] text-[#B83978]'
                      : 'bg-[#F2ECFC] text-[#8A73A8]'
                }`}
              >
                <span>{item.day}</span>
                {isClaimed ? (
                  <Check className="h-3 w-3" />
                ) : isCurrent ? (
                  <RewardGraphic item={item} className="h-3.5 w-3.5" />
                ) : (
                  <Lock className="h-2.5 w-2.5" />
                )}
              </div>
            );
          })}
        </button>

        {/* Today's Reward + Claim Button */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8E5912]">
            <RewardGraphic item={todayReward} className="h-4 w-4" />
            <span>{todayReward.label}</span>
          </span>

          {canClaimToday ? (
            <button
              type="button"
              disabled={isClaiming || authLoading}
              onClick={handleClaim}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-3 py-1.5 font-[var(--font-display)] text-xs font-semibold text-white shadow-[0_6px_14px_-4px_rgba(217,67,139,0.4)] transition-all duration-150 hover:from-[#F46AAE] hover:to-[#DE4B92] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {authLoading ? 'Loading...' : isClaiming ? 'Collecting...' : 'Claim Reward 🎁'}
              </span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#A5E0B9] bg-[#ECFFF2] px-2.5 py-1 text-[11px] font-bold text-[#1E6B3E]">
              ✓ Claimed Today
            </span>
          )}
        </div>

        {claimError && (
          <p className="mt-1.5 text-[11px] font-bold text-[#B82D6F]">
            {claimError}
          </p>
        )}
      </div>

      <DailyRewardStripModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        dailyRewardState={dailyRewardState}
        onClaim={handleClaim}
        isClaiming={isClaiming}
        isAuthenticated={Boolean(user)}
      />

      <RewardCollectedPopup
        reward={dailyRewardPopup}
        onClose={dismissDailyRewardPopup}
      />
    </>
  );
}
