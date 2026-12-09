import {
  Timestamp,
  collection,
  doc,
  getDoc,
  getDocs,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { auth, db } from './firebase';
import { resolveAchievements } from '../data/achievementsData';
import {
  MAX_HEARTS,
  computeRegeneratedHearts,
  resolveDailyRewardState,
} from '../data/heartsAndDailyData';

export const DEFAULT_USER_PROFILE = {
  level: 1,
  xp: 0,
  coins: 0,
  totalCoinsEarned: 0,
  bonusStars: 0,
  spentStars: 0,
  gems: 12,
  hearts: 5,
  lastHeartUpdate: null,
  streakDays: 1,
  currentWorld: 'logic-garden',
};

export function computeLevelFromXp(xp) {
  return Math.max(1, 1 + Math.floor((xp || 0) / 100));
}

export function getXpToNextLevel(level) {
  return Math.max(100, (level || 1) * 100);
}

/**
 * Creates a brand-new user profile document at users/{uid}.
 * Passwords are never stored in Firestore.
 */
export async function createUserProfile({ uid, name, email, character }) {
  const userRef = doc(db, 'users', uid);
  const profileData = {
    uid,
    name: name?.trim() || 'Coder',
    email: email?.trim() || '',
    character: character || 'bunny',
    ...DEFAULT_USER_PROFILE,
    lastHeartUpdate: serverTimestamp(),
    createdAt: serverTimestamp(),
  };

  await setDoc(userRef, profileData);
  return {
    ...profileData,
    lastHeartUpdate: Date.now(),
    createdAt: new Date().toISOString(),
  };
}

/**
 * Fetches users/{uid} and all docs from users/{uid}/progress/*.
 * Creates a fallback profile doc if missing so authenticated users always have state.
 */
export async function fetchUserProfileAndProgress(firebaseUser) {
  const uid = firebaseUser.uid;
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);

  let profile;
  if (userSnap.exists()) {
    profile = {
      ...DEFAULT_USER_PROFILE,
      ...userSnap.data(),
      uid,
    };
  } else {
    profile = await createUserProfile({
      uid,
      name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Coder',
      email: firebaseUser.email || '',
      character: 'bunny',
    });
  }

  const progressRef = collection(db, 'users', uid, 'progress');
  const progressSnap = await getDocs(progressRef);
  const progress = {};
  progressSnap.forEach((docSnap) => {
    const data = docSnap.data();
    const numericId = Number(data.levelId ?? docSnap.id);
    if (!Number.isNaN(numericId)) {
      progress[numericId] = {
        ...data,
        levelId: numericId,
      };
    }
  });

  const inventoryRef = collection(db, 'users', uid, 'inventory');
  const inventorySnap = await getDocs(inventoryRef);
  const inventory = {};
  inventorySnap.forEach((docSnap) => {
    const data = docSnap.data();
    if (data?.owned !== false) {
      inventory[docSnap.id] = true;
    }
  });

  const achievementsRef = collection(db, 'users', uid, 'achievements');
  const achievementsSnap = await getDocs(achievementsRef);
  const achievements = {};
  achievementsSnap.forEach((docSnap) => {
    const data = docSnap.data();
    achievements[docSnap.id] = {
      ...data,
      unlocked: Boolean(data.unlocked),
      claimed: Boolean(data.claimed),
    };
  });

  const questsRef = collection(db, 'users', uid, 'quests');
  const questsSnap = await getDocs(questsRef);
  const quests = {};
  questsSnap.forEach((docSnap) => {
    const data = docSnap.data();
    quests[docSnap.id] = {
      ...data,
      claimed: Boolean(data.claimed),
    };
  });

  const bossProgress = {};
  try {
    const bossRef = collection(db, 'users', uid, 'bossProgress');
    const bossSnap = await getDocs(bossRef);
    bossSnap.forEach((docSnap) => {
      bossProgress[docSnap.id] = {
        ...docSnap.data(),
        bossId: docSnap.id,
      };
    });
  } catch {
    // Fallback to mirrored bossProgressMap on user doc when subcollection rule is absent
  }
  if (profile?.bossProgressMap && typeof profile.bossProgressMap === 'object') {
    for (const [bId, bData] of Object.entries(profile.bossProgressMap)) {
      if (!bossProgress[bId]) {
        bossProgress[bId] = { ...bData, bossId: bId };
      }
    }
  }

  const dailyRef = doc(db, 'users', uid, 'dailyReward', 'state');
  const dailySnap = await getDoc(dailyRef);
  const dailyReward = dailySnap.exists()
    ? dailySnap.data()
    : { currentDay: 1, lastClaimedAt: null };

  const nowMs = Date.now();
  const regen = computeRegeneratedHearts(profile.hearts, profile.lastHeartUpdate, nowMs);
  let normalizedAnchorMs = regen.anchorMs;
  if (regen.hearts < MAX_HEARTS && !normalizedAnchorMs) {
    normalizedAnchorMs = nowMs;
  }

  if (
    regen.heartsRegenerated > 0 ||
    (regen.hearts < MAX_HEARTS && !profile.lastHeartUpdate)
  ) {
    await updateDoc(userRef, {
      hearts: regen.hearts,
      lastHeartUpdate: normalizedAnchorMs
        ? Timestamp.fromMillis(normalizedAnchorMs)
        : null,
    }).catch(() => {});
  }

  profile = {
    ...profile,
    hearts: regen.hearts,
    lastHeartUpdate: normalizedAnchorMs,
  };

  return {
    profile,
    progress,
    inventory,
    achievements,
    quests,
    dailyReward,
    bossProgress,
  };
}

/**
 * Persists level completion inside users/{uid}/progress/{levelId}
 * and atomically awards XP & Coins to users/{uid} on first completion.
 */
export async function saveLevelCompletion({
  uid,
  levelId,
  stars = 1,
  attempts = 1,
  hintUsed = false,
  solutionViewed = false,
  xpReward = 50,
  coinsReward = 20,
}) {
  const levelKey = String(levelId);
  const userRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'progress', levelKey);

  const result = await runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const progSnap = await transaction.get(progressRef);

    const userData = userSnap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };

    const existingProg = progSnap.exists() ? progSnap.data() : null;
    const alreadyCompleted = Boolean(existingProg?.completed);

    const nextXp = alreadyCompleted
      ? userData.xp
      : (userData.xp || 0) + xpReward;
    const nextCoins = alreadyCompleted
      ? userData.coins
      : (userData.coins || 0) + coinsReward;
    const nextTotalCoinsEarned = alreadyCompleted
      ? Math.max(userData.totalCoinsEarned || 0, userData.coins || 0)
      : Math.max(userData.totalCoinsEarned || 0, userData.coins || 0) +
        coinsReward;
    const nextLevel = computeLevelFromXp(nextXp);

    const bestScore = Math.max(
      existingProg?.bestScore || 0,
      stars * 100
    );
    const nextStars = Math.max(existingProg?.stars || 0, stars);
    const nextAttempts = Math.max(1, attempts || 1);
    const hintsUsedForLevel = alreadyCompleted
      ? Math.min(existingProg?.hintsUsed ?? (hintUsed ? 1 : 0), hintUsed ? 1 : 0)
      : hintUsed
        ? 1
        : 0;
    const viewedSolutionForLevel = alreadyCompleted
      ? Boolean(existingProg?.viewedSolution && solutionViewed)
      : Boolean(solutionViewed);

    const progressPayload = {
      levelId: Number(levelId),
      completed: true,
      stars: nextStars,
      attempts: nextAttempts,
      hintsUsed: hintsUsedForLevel,
      usedHint: hintsUsedForLevel > 0,
      viewedSolution: viewedSolutionForLevel,
      bestScore,
      completedAt: existingProg?.completedAt || serverTimestamp(),
    };

    transaction.set(
      userRef,
      {
        ...userData,
        xp: nextXp,
        coins: nextCoins,
        totalCoinsEarned: nextTotalCoinsEarned,
        level: nextLevel,
      },
      { merge: true }
    );
    transaction.set(progressRef, progressPayload, { merge: true });

    return {
      alreadyCompleted,
      profile: {
        ...userData,
        xp: nextXp,
        coins: nextCoins,
        totalCoinsEarned: nextTotalCoinsEarned,
        level: nextLevel,
      },
      levelProgress: {
        ...progressPayload,
        completedAt: new Date().toISOString(),
      },
    };
  });

  return result;
}

/**
 * Persists newly unlocked achievements to users/{uid}/achievements/{achievementId}.
 */
export async function syncUnlockedAchievements({
  uid,
  profile,
  progress,
  bossProgress = {},
  savedAchievements,
}) {
  const resolved = resolveAchievements({
    profile,
    progress,
    bossProgress,
    savedAchievements,
  });

  const newlyUnlocked = [];
  const nextSaved = { ...savedAchievements };

  for (const item of resolved) {
    if (item.unlocked && !savedAchievements[item.id]?.unlocked) {
      const achRef = doc(db, 'users', uid, 'achievements', item.id);
      const payload = {
        unlocked: true,
        claimed: false,
        unlockedAt: serverTimestamp(),
      };
      await setDoc(achRef, payload, { merge: true });
      nextSaved[item.id] = {
        unlocked: true,
        claimed: false,
        unlockedAt: new Date().toISOString(),
      };
      newlyUnlocked.push({
        ...item,
        unlockedAt: nextSaved[item.id].unlockedAt,
      });
    }
  }

  return { newlyUnlocked, savedAchievements: nextSaved };
}

/**
 * Atomically claims an achievement's XP reward in Firestore and prevents duplicate claims.
 */
export async function claimAchievementReward({ uid, achievementId, rewardXp }) {
  const userRef = doc(db, 'users', uid);
  const achRef = doc(db, 'users', uid, 'achievements', achievementId);

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const achSnap = await transaction.get(achRef);

    const existingAch = achSnap.exists() ? achSnap.data() : null;
    if (existingAch?.claimed) {
      return { ok: false, reason: 'already_claimed' };
    }

    const userData = userSnap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };

    const nextXp = (userData.xp || 0) + rewardXp;
    const nextLevel = computeLevelFromXp(nextXp);

    const achPayload = {
      unlocked: true,
      claimed: true,
      unlockedAt: existingAch?.unlockedAt || serverTimestamp(),
      claimedAt: serverTimestamp(),
    };

    transaction.set(
      userRef,
      {
        ...userData,
        xp: nextXp,
        level: nextLevel,
      },
      { merge: true }
    );
    transaction.set(achRef, achPayload, { merge: true });

    return {
      ok: true,
      profile: {
        ...userData,
        xp: nextXp,
        level: nextLevel,
      },
      achievement: {
        unlocked: true,
        claimed: true,
        unlockedAt: existingAch?.unlockedAt || new Date().toISOString(),
      },
    };
  });
}

/**
 * Updates editable profile fields (display name and starter character) on users/{uid}.
 */
export async function updateUserProfileInfo({ uid, name, character, buddySelected = true }) {
  const trimmedName = name?.trim() || 'Coder';
  const nextCharacter = character || 'bunny';
  const userRef = doc(db, 'users', uid);

  await setDoc(
    userRef,
    {
      name: trimmedName,
      character: nextCharacter,
      buddySelected: Boolean(buddySelected),
    },
    { merge: true }
  );

  if (auth.currentUser) {
    await updateProfile(auth.currentUser, { displayName: trimmedName });
  }

  return { name: trimmedName, character: nextCharacter, buddySelected: Boolean(buddySelected) };
}

/**
 * Persists the user's selected global visual theme onto users/{uid}.
 */
export async function saveUserTheme({ uid, themeId }) {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, { theme: themeId }, { merge: true });
  return themeId;
}

/**
 * Atomically deducts spendable stars from users/{uid} (with level-earned fallback)
 * and records item ownership in users/{uid}/inventory/{item.id}.
 * Prevents double purchases & negative balance.
 */
export async function purchaseShopItem({ uid, item, levelStars = 0 }) {
  const userRef = doc(db, 'users', uid);
  const itemRef = doc(db, 'users', uid, 'inventory', item.id);

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const itemSnap = await transaction.get(itemRef);

    if (itemSnap.exists() && itemSnap.data()?.owned !== false) {
      return { ok: false, reason: 'already_owned' };
    }

    const userData = userSnap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };

    const earnedStars = Math.max(0, Number(levelStars || 0) + Number(userData.bonusStars || 0));
    const currentSpent = Math.max(0, Number(userData.spentStars || 0));
    const spendableStars = Math.max(0, earnedStars - currentSpent);
    const price = Math.max(0, Number(item.price || 0));

    if (spendableStars < price) {
      return { ok: false, reason: 'insufficient_stars' };
    }

    const nextSpentStars = currentSpent + price;

    transaction.set(
      userRef,
      {
        ...userData,
        spentStars: nextSpentStars,
      },
      { merge: true }
    );

    transaction.set(
      itemRef,
      {
        itemId: item.id,
        category: item.category || 'decorations',
        purchased: true,
        equipped: false,
        [item.id]: true,
        owned: true,
        purchasedAt: serverTimestamp(),
      },
      { merge: true }
    );

    return {
      ok: true,
      profile: {
        ...userData,
        spentStars: nextSpentStars,
      },
      itemId: item.id,
    };
  });
}

/**
 * Persists earned bonus stars (e.g. Room Care jobs / Round stars) on users/{uid}.
 */
export async function awardUserBonusStars({ uid, delta }) {
  if (!uid || !delta || delta <= 0) return null;
  const userRef = doc(db, 'users', uid);
  return runTransaction(db, async (transaction) => {
    const snap = await transaction.get(userRef);
    const userData = snap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...snap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };
    const nextBonus = Math.max(0, Number(userData.bonusStars || 0) + Number(delta));
    transaction.set(userRef, { bonusStars: nextBonus }, { merge: true });
    return { ...userData, bonusStars: nextBonus };
  });
}

/**
 * Persists equipped buddy items map onto users/{uid}.backpackEquipped.
 */
export async function saveUserEquippedItems({ uid, equippedItems }) {
  if (!uid) return equippedItems;
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, { backpackEquipped: equippedItems }, { merge: true });
  return equippedItems;
}

/**
 * Atomically consumes 1 heart (respecting any elapsed 30-min regeneration first)
 * and persists the updated heart count and regen anchor timestamp.
 */
export async function consumePlayerHeart(uid) {
  const userRef = doc(db, 'users', uid);

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const userData = userSnap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };

    const nowMs = Date.now();
    const regen = computeRegeneratedHearts(
      userData.hearts,
      userData.lastHeartUpdate,
      nowMs
    );

    if (regen.hearts <= 0) {
      const anchorMs = regen.anchorMs || nowMs;
      return {
        ok: false,
        reason: 'no_hearts',
        hearts: 0,
        lastHeartUpdate: anchorMs,
      };
    }

    const nextHearts = regen.hearts - 1;
    const nextAnchorMs =
      regen.hearts >= MAX_HEARTS || !regen.anchorMs ? nowMs : regen.anchorMs;

    transaction.set(
      userRef,
      {
        ...userData,
        hearts: nextHearts,
        lastHeartUpdate: Timestamp.fromMillis(nextAnchorMs),
      },
      { merge: true }
    );

    return {
      ok: true,
      hearts: nextHearts,
      lastHeartUpdate: nextAnchorMs,
      profile: {
        ...userData,
        hearts: nextHearts,
        lastHeartUpdate: nextAnchorMs,
      },
    };
  });
}

/**
 * Persists newly regenerated hearts when a 30-minute refill interval elapses.
 */
export async function syncRegeneratedHearts(uid) {
  const userRef = doc(db, 'users', uid);

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    if (!userSnap.exists()) {
      return { hearts: MAX_HEARTS, lastHeartUpdate: null, heartsRegenerated: 0 };
    }

    const userData = { ...DEFAULT_USER_PROFILE, ...userSnap.data() };
    const nowMs = Date.now();
    const regen = computeRegeneratedHearts(
      userData.hearts,
      userData.lastHeartUpdate,
      nowMs
    );

    if (regen.heartsRegenerated > 0) {
      transaction.update(userRef, {
        hearts: regen.hearts,
        lastHeartUpdate: regen.anchorMs
          ? Timestamp.fromMillis(regen.anchorMs)
          : null,
      });
    }

    return {
      hearts: regen.hearts,
      lastHeartUpdate: regen.anchorMs,
      heartsRegenerated: regen.heartsRegenerated,
    };
  });
}

/**
 * Atomically claims today's Daily Reward in users/{uid}/dailyReward/state
 * and applies Coins, XP, Gems, or Heart rewards to users/{uid}.
 */
export async function claimDailyRewardTx(uid) {
  const userRef = doc(db, 'users', uid);
  const dailyRef = doc(db, 'users', uid, 'dailyReward', 'state');

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const dailySnap = await transaction.get(dailyRef);

    const existingDaily = dailySnap.exists()
      ? dailySnap.data()
      : { currentDay: 1, lastClaimedAt: null };

    const now = new Date();
    const nowMs = now.getTime();
    const dailyState = resolveDailyRewardState(existingDaily, now);

    if (!dailyState.canClaimToday) {
      return {
        ok: false,
        reason: 'already_claimed',
        dailyReward: existingDaily,
      };
    }

    const userData = userSnap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };

    const regen = computeRegeneratedHearts(
      userData.hearts,
      userData.lastHeartUpdate,
      nowMs
    );

    const reward = dailyState.todayReward;
    let nextCoins = userData.coins || 0;
    let nextTotalCoinsEarned = userData.totalCoinsEarned ?? nextCoins;
    let nextXp = userData.xp || 0;
    let nextLevel = computeLevelFromXp(nextXp);
    let nextGems = userData.gems || 0;
    let nextHearts = regen.hearts;
    let nextLastHeartUpdateMs = regen.anchorMs;

    if (reward.type === 'coins') {
      nextCoins += reward.amount;
      nextTotalCoinsEarned += reward.amount;
    } else if (reward.type === 'xp') {
      nextXp += reward.amount;
      nextLevel = computeLevelFromXp(nextXp);
    } else if (reward.type === 'gems') {
      nextGems += reward.amount;
    } else if (reward.type === 'hearts') {
      nextHearts = Math.min(MAX_HEARTS, regen.hearts + reward.amount);
      if (nextHearts >= MAX_HEARTS) {
        nextLastHeartUpdateMs = null;
      } else if (!nextLastHeartUpdateMs) {
        nextLastHeartUpdateMs = nowMs;
      }
    }

    const nextDailyDoc = {
      currentDay: reward.day,
      lastClaimedAt: Timestamp.fromMillis(nowMs),
      lastRewardDay: reward.day,
    };

    transaction.set(
      userRef,
      {
        ...userData,
        coins: nextCoins,
        totalCoinsEarned: nextTotalCoinsEarned,
        xp: nextXp,
        level: nextLevel,
        gems: nextGems,
        hearts: nextHearts,
        lastHeartUpdate: nextLastHeartUpdateMs
          ? Timestamp.fromMillis(nextLastHeartUpdateMs)
          : null,
      },
      { merge: true }
    );

    transaction.set(dailyRef, nextDailyDoc, { merge: true });

    const updatedProfile = {
      ...userData,
      coins: nextCoins,
      totalCoinsEarned: nextTotalCoinsEarned,
      xp: nextXp,
      level: nextLevel,
      gems: nextGems,
      hearts: nextHearts,
      lastHeartUpdate: nextLastHeartUpdateMs,
    };

    return {
      ok: true,
      reward,
      profile: updatedProfile,
      dailyReward: {
        currentDay: reward.day,
        lastClaimedAt: nowMs,
        lastRewardDay: reward.day,
      },
    };
  });
}

/**
 * Atomically claims a Quest XP + Coin reward in users/{uid}/quests/{questId}
 * and prevents duplicate claims on repeated clicks or refreshes.
 */
export async function claimQuestRewardTx({
  uid,
  questId,
  rewardXp = 20,
  rewardCoins = 10,
}) {
  const userRef = doc(db, 'users', uid);
  const questRef = doc(db, 'users', uid, 'quests', questId);

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const questSnap = await transaction.get(questRef);

    if (questSnap.exists() && questSnap.data()?.claimed) {
      return { ok: false, reason: 'already_claimed' };
    }

    const userData = userSnap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };

    const nextXp = (userData.xp || 0) + rewardXp;
    const nextLevel = computeLevelFromXp(nextXp);
    const nextCoins = (userData.coins || 0) + rewardCoins;
    const nextTotalCoinsEarned = Math.max(
      userData.totalCoinsEarned || 0,
      userData.coins || 0
    ) + rewardCoins;

    const questPayload = {
      questId,
      claimed: true,
      claimedAt: serverTimestamp(),
    };

    transaction.set(
      userRef,
      {
        ...userData,
        xp: nextXp,
        level: nextLevel,
        coins: nextCoins,
        totalCoinsEarned: nextTotalCoinsEarned,
      },
      { merge: true }
    );
    transaction.set(questRef, questPayload, { merge: true });

    return {
      ok: true,
      profile: {
        ...userData,
        xp: nextXp,
        level: nextLevel,
        coins: nextCoins,
        totalCoinsEarned: nextTotalCoinsEarned,
      },
      quest: {
        ...questPayload,
        claimedAt: new Date().toISOString(),
      },
    };
  });
}

/**
 * Updates intermediate boss phase progression cleanly in users/{uid}/bossProgress/{bossId}.
 */
export async function saveBossPhaseProgress({
  uid,
  bossId,
  currentPhase,
  completedPhases = [],
  attempts = 0,
  hintsUsed = 0,
}) {
  const bossRef = doc(db, 'users', uid, 'bossProgress', bossId);
  const userRef = doc(db, 'users', uid);
  const payload = {
    bossId,
    currentPhase,
    completedPhases,
    attempts,
    hintsUsed,
    defeated: false,
  };

  try {
    await setDoc(bossRef, payload, { merge: true });
    await setDoc(userRef, { bossProgressMap: { [bossId]: payload } }, { merge: true }).catch(() => {});
  } catch {
    await setDoc(userRef, { bossProgressMap: { [bossId]: payload } }, { merge: true }).catch(() => {});
  }

  return payload;
}

/**
 * Atomically marks a Boss defeated in users/{uid}/bossProgress/{bossId}
 * and awards XP + Coins to users/{uid} ONLY on first defeat.
 */
export async function saveBossVictory({
  uid,
  bossId,
  totalPhases = 5,
  completedPhases = [1, 2, 3, 4, 5],
  stars = 3,
  attempts = 1,
  hintsUsed = 0,
  xpReward = 100,
  coinsReward = 50,
}) {
  const userRef = doc(db, 'users', uid);
  const bossRef = doc(db, 'users', uid, 'bossProgress', bossId);

  try {
    return await runTransaction(db, async (transaction) => {
      const userSnap = await transaction.get(userRef);
      const bossSnap = await transaction.get(bossRef);

      const userData = userSnap.exists()
        ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
        : { ...DEFAULT_USER_PROFILE, uid };
      const existingBoss = bossSnap.exists()
        ? bossSnap.data()
        : userData.bossProgressMap?.[bossId] || null;

      const alreadyDefeated = Boolean(existingBoss?.defeated);
      const nextXp = alreadyDefeated ? userData.xp : (userData.xp || 0) + xpReward;
      const nextLevel = computeLevelFromXp(nextXp);
      const nextCoins = alreadyDefeated ? userData.coins : (userData.coins || 0) + coinsReward;
      const nextTotalCoinsEarned = alreadyDefeated
        ? Math.max(userData.totalCoinsEarned || 0, userData.coins || 0)
        : Math.max(userData.totalCoinsEarned || 0, userData.coins || 0) + coinsReward;

      const nextStars = Math.max(existingBoss?.stars || 0, stars);
      const completedAtIso = existingBoss?.completedAt || new Date().toISOString();

      const bossPayload = {
        bossId,
        currentPhase: totalPhases,
        completedPhases,
        defeated: true,
        stars: nextStars,
        attempts: Math.max(1, attempts || 1),
        hintsUsed: Math.max(0, hintsUsed || 0),
        completedAt: serverTimestamp(),
      };

      const mirrorPayload = {
        bossId,
        currentPhase: totalPhases,
        completedPhases,
        defeated: true,
        stars: nextStars,
        attempts: Math.max(1, attempts || 1),
        hintsUsed: Math.max(0, hintsUsed || 0),
        completedAt: completedAtIso,
      };

      transaction.set(
        userRef,
        {
          ...userData,
          xp: nextXp,
          level: nextLevel,
          coins: nextCoins,
          totalCoinsEarned: nextTotalCoinsEarned,
          bossProgressMap: {
            ...(userData.bossProgressMap || {}),
            [bossId]: mirrorPayload,
          },
        },
        { merge: true }
      );
      transaction.set(bossRef, bossPayload, { merge: true });

      return {
        alreadyDefeated,
        profile: {
          ...userData,
          xp: nextXp,
          level: nextLevel,
          coins: nextCoins,
          totalCoinsEarned: nextTotalCoinsEarned,
        },
        bossRecord: mirrorPayload,
      };
    });
  } catch {
    // Fallback transaction on userDoc alone if remote rules restrict bossProgress subcollection
    return runTransaction(db, async (transaction) => {
      const userSnap = await transaction.get(userRef);
      const userData = userSnap.exists()
        ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
        : { ...DEFAULT_USER_PROFILE, uid };
      const existingBoss = userData.bossProgressMap?.[bossId] || null;
      const alreadyDefeated = Boolean(existingBoss?.defeated);
      const nextXp = alreadyDefeated ? userData.xp : (userData.xp || 0) + xpReward;
      const nextLevel = computeLevelFromXp(nextXp);
      const nextCoins = alreadyDefeated ? userData.coins : (userData.coins || 0) + coinsReward;
      const nextTotalCoinsEarned = alreadyDefeated
        ? Math.max(userData.totalCoinsEarned || 0, userData.coins || 0)
        : Math.max(userData.totalCoinsEarned || 0, userData.coins || 0) + coinsReward;
      const nextStars = Math.max(existingBoss?.stars || 0, stars);

      const mirrorPayload = {
        bossId,
        currentPhase: totalPhases,
        completedPhases,
        defeated: true,
        stars: nextStars,
        attempts: Math.max(1, attempts || 1),
        completedAt: existingBoss?.completedAt || new Date().toISOString(),
      };

      transaction.set(
        userRef,
        {
          ...userData,
          xp: nextXp,
          level: nextLevel,
          coins: nextCoins,
          totalCoinsEarned: nextTotalCoinsEarned,
          bossProgressMap: {
            ...(userData.bossProgressMap || {}),
            [bossId]: mirrorPayload,
          },
        },
        { merge: true }
      );

      return {
        alreadyDefeated,
        profile: {
          ...userData,
          xp: nextXp,
          level: nextLevel,
          coins: nextCoins,
          totalCoinsEarned: nextTotalCoinsEarned,
        },
        bossRecord: mirrorPayload,
      };
    });
  }
}

/**
 * Atomically claims a Unit Map Treasure Chest reward once on users/{uid},
 * adding bonusStars & coins using the existing Firebase user document.
 */
export async function claimUnitTreasureTx({
  uid,
  worldId,
  bonusStars = 25,
  coinsReward = 25,
}) {
  const userRef = doc(db, 'users', uid);

  return runTransaction(db, async (transaction) => {
    const userSnap = await transaction.get(userRef);
    const userData = userSnap.exists()
      ? { ...DEFAULT_USER_PROFILE, ...userSnap.data() }
      : { ...DEFAULT_USER_PROFILE, uid };

    const existingMap = userData.claimedUnitTreasures || {};
    if (existingMap[worldId]) {
      return { ok: false, reason: 'already_claimed', profile: userData };
    }

    const nextBonusStars = (userData.bonusStars || 0) + bonusStars;
    const nextCoins = (userData.coins || 0) + coinsReward;
    const nextTotalCoins = Math.max(userData.totalCoinsEarned || 0, userData.coins || 0) + coinsReward;
    const nextMap = {
      ...existingMap,
      [worldId]: Date.now(),
    };

    transaction.set(
      userRef,
      {
        ...userData,
        bonusStars: nextBonusStars,
        coins: nextCoins,
        totalCoinsEarned: nextTotalCoins,
        claimedUnitTreasures: nextMap,
      },
      { merge: true }
    );

    return {
      ok: true,
      profile: {
        ...userData,
        bonusStars: nextBonusStars,
        coins: nextCoins,
        totalCoinsEarned: nextTotalCoins,
        claimedUnitTreasures: nextMap,
      },
    };
  });
}
