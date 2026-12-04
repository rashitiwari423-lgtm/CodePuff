export const MAX_HEARTS = 5;
export const HEART_REGEN_MS = 30 * 60 * 1000; // 30 minutes per heart

export const DAILY_REWARDS = [
  {
    day: 1,
    icon: '🪙',
    label: '+20 Coins',
    type: 'coins',
    amount: 20,
    special: false,
  },
  {
    day: 2,
    icon: '⭐',
    label: '+10 XP',
    type: 'xp',
    amount: 10,
    special: false,
  },
  {
    day: 3,
    icon: '🪙',
    label: '+40 Coins',
    type: 'coins',
    amount: 40,
    special: false,
  },
  {
    day: 4,
    icon: '💎',
    label: '+5 Gems',
    type: 'gems',
    amount: 5,
    special: false,
  },
  {
    day: 5,
    icon: '🪙',
    label: '+60 Coins',
    type: 'coins',
    amount: 60,
    special: false,
  },
  {
    day: 6,
    icon: '❤️',
    label: '+1 Heart',
    type: 'hearts',
    amount: 1,
    special: false,
  },
  {
    day: 7,
    icon: '🎁',
    label: '+150 Coins',
    type: 'coins',
    amount: 150,
    special: true,
    specialTitle: 'Special Reward',
  },
];

export function toMillis(timestampValue) {
  if (!timestampValue) return null;
  if (typeof timestampValue === 'number') return timestampValue;
  if (typeof timestampValue?.toMillis === 'function') {
    return timestampValue.toMillis();
  }
  if (typeof timestampValue?.toDate === 'function') {
    return timestampValue.toDate().getTime();
  }
  const parsed = Date.parse(timestampValue);
  return Number.isNaN(parsed) ? null : parsed;
}

/**
 * Pure timestamp-based heart regeneration calculation (1 heart every 30 mins, max 5).
 */
export function computeRegeneratedHearts(
  rawHearts,
  lastHeartUpdate,
  nowMs = Date.now()
) {
  const baseHearts = Math.max(
    0,
    Math.min(MAX_HEARTS, rawHearts ?? MAX_HEARTS)
  );

  if (baseHearts >= MAX_HEARTS) {
    return {
      hearts: MAX_HEARTS,
      heartsRegenerated: 0,
      nextRefillMs: 0,
      anchorMs: nowMs,
    };
  }

  const lastMs = toMillis(lastHeartUpdate) ?? nowMs;
  const elapsed = Math.max(0, nowMs - lastMs);
  const gained = Math.floor(elapsed / HEART_REGEN_MS);
  const nextHearts = Math.min(MAX_HEARTS, baseHearts + gained);

  if (nextHearts >= MAX_HEARTS) {
    return {
      hearts: MAX_HEARTS,
      heartsRegenerated: nextHearts - baseHearts,
      nextRefillMs: 0,
      anchorMs: nowMs,
    };
  }

  const remainder = elapsed % HEART_REGEN_MS;
  return {
    hearts: nextHearts,
    heartsRegenerated: gained,
    nextRefillMs: HEART_REGEN_MS - remainder,
    anchorMs: lastMs + gained * HEART_REGEN_MS,
  };
}

export function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.ceil((ms || 0) / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function toLocalDateKey(dateInput = new Date()) {
  const d =
    dateInput instanceof Date
      ? dateInput
      : new Date(toMillis(dateInput) ?? Date.now());
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Resolves 7-day Daily Reward state from persisted { currentDay, lastClaimedAt }.
 */
export function resolveDailyRewardState(dailyRewardDoc, now = new Date()) {
  const lastMs = toMillis(dailyRewardDoc?.lastClaimedAt);

  if (!lastMs) {
    return {
      activeDay: 1,
      claimedToday: false,
      canClaimToday: true,
      todayReward: DAILY_REWARDS[0],
      days: DAILY_REWARDS.map((r) => ({
        ...r,
        status: r.day === 1 ? 'current' : 'locked',
      })),
    };
  }

  const lastKey = toLocalDateKey(lastMs);
  const todayKey = toLocalDateKey(now);
  const savedDay = Math.max(
    1,
    Math.min(7, Number(dailyRewardDoc?.currentDay || 1))
  );

  if (lastKey === todayKey) {
    return {
      activeDay: savedDay,
      claimedToday: true,
      canClaimToday: false,
      todayReward: DAILY_REWARDS[savedDay - 1],
      days: DAILY_REWARDS.map((r) => ({
        ...r,
        status: r.day <= savedDay ? 'claimed' : 'locked',
      })),
    };
  }

  // New calendar day: advance 1..7 and restart at 1 after Day 7
  const nextDay = (savedDay % 7) + 1;
  return {
    activeDay: nextDay,
    claimedToday: false,
    canClaimToday: true,
    todayReward: DAILY_REWARDS[nextDay - 1],
    days: DAILY_REWARDS.map((r) => ({
      ...r,
      status:
        r.day < nextDay ? 'claimed' : r.day === nextDay ? 'current' : 'locked',
    })),
  };
}
