import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/firebase';
import {
  DEFAULT_USER_PROFILE,
  awardUserBonusStars,
  claimAchievementReward,
  claimDailyRewardTx,
  claimQuestRewardTx,
  claimUnitTreasureTx,
  consumePlayerHeart,
  createUserProfile,
  fetchUserProfileAndProgress,
  purchaseShopItem,
  saveBossPhaseProgress,
  saveBossVictory,
  saveLevelCompletion,
  saveUserTheme,
  syncRegeneratedHearts,
  syncUnlockedAchievements,
  updateUserProfileInfo,
} from '../firebase/userProgress';
import {
  DEFAULT_THEME_ID,
  normalizeThemeId,
  isValidThemeId,
} from '../themes/themesConfig';
import {
  readGuestOnboardingBuddy,
  writeGuestOnboardingBuddy,
} from '../data/buddiesData';
import {
  computePlayerStats,
  resolveAchievements,
} from '../data/achievementsData';
import { resolveQuests } from '../data/questsData';
import {
  MAX_HEARTS,
  computeRegeneratedHearts,
  formatCountdown,
  resolveDailyRewardState,
} from '../data/heartsAndDailyData';

const AuthContext = createContext(null);

export function mapFirebaseAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
      return "We couldn't sign you in. Please check your details.";
    case 'auth/email-already-in-use':
      return "Looks like you're already a Puffland coder! Try logging in. 🌸";
    case 'auth/invalid-email':
      return 'Please enter a valid email.';
    case 'auth/weak-password':
      return 'Your password needs to be a little stronger.';
    case 'auth/missing-password':
      return 'Please enter your password to continue. 💗';
    case 'auth/too-many-requests':
      return 'Pip says take a short breather and try again in a moment! 🌸';
    case 'auth/network-request-failed':
      return 'Something went wrong. Please try again 💗';
    default:
      return 'Something went wrong. Please try again 💗';
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [progress, setProgress] = useState({});
  const [inventory, setInventory] = useState({});
  const [savedAchievements, setSavedAchievements] = useState({});
  const [savedQuests, setSavedQuests] = useState({});
  const [bossProgress, setBossProgress] = useState({});
  const [recentUnlockedAchievement, setRecentUnlockedAchievement] =
    useState(null);
  const [dailyRewardDoc, setDailyRewardDoc] = useState({
    currentDay: 1,
    lastClaimedAt: null,
  });
  const [dailyRewardPopup, setDailyRewardPopup] = useState(null);
  const [clockMs, setClockMs] = useState(() => Date.now());
  const [authLoading, setAuthLoading] = useState(true);
  const [guestBuddy, setGuestBuddy] = useState(() => readGuestOnboardingBuddy());
  const [guestInventory, setGuestInventory] = useState(() => {
    try {
      const raw = localStorage.getItem('codepuff_guest_inventory_v1');
      return raw ? JSON.parse(raw) || {} : {};
    } catch {
      return {};
    }
  });
  const [guestBonusStars, setGuestBonusStars] = useState(() => {
    try {
      const raw = Number(localStorage.getItem('codepuff_guest_bonus_stars_v1') || 0);
      return Number.isFinite(raw) ? raw : 0;
    } catch {
      return 0;
    }
  });
  const [guestSpentStars, setGuestSpentStars] = useState(() => {
    try {
      const raw = Number(localStorage.getItem('codepuff_guest_spent_stars_v1') || 0);
      return Number.isFinite(raw) ? raw : 0;
    } catch {
      return 0;
    }
  });

  const authOperationInFlightRef = useRef(false);
  const syncingRegenRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (authOperationInFlightRef.current) {
        return;
      }

      if (!firebaseUser) {
        setUser(null);
        setProfile(null);
        setProgress({});
        setInventory({});
        setSavedAchievements({});
        setSavedQuests({});
        setBossProgress({});
        setRecentUnlockedAchievement(null);
        setDailyRewardDoc({ currentDay: 1, lastClaimedAt: null });
        setDailyRewardPopup(null);
        setAuthLoading(false);
        return;
      }

      setUser(firebaseUser);

      try {
        const data = await fetchUserProfileAndProgress(firebaseUser);
        setProfile(data.profile);
        setProgress(data.progress);
        setInventory(data.inventory || {});
        setSavedAchievements(data.achievements || {});
        setSavedQuests(data.quests || {});
        setBossProgress(data.bossProgress || {});
        setDailyRewardDoc(
          data.dailyReward || { currentDay: 1, lastClaimedAt: null }
        );
      } catch {
        setProfile({
          uid: firebaseUser.uid,
          name:
            firebaseUser.displayName ||
            firebaseUser.email?.split('@')[0] ||
            'Coder',
          email: firebaseUser.email || '',
          character: 'bunny',
          ...DEFAULT_USER_PROFILE,
        });
        setProgress({});
        setInventory({});
        setSavedAchievements({});
        setSavedQuests({});
        setBossProgress({});
        setDailyRewardDoc({ currentDay: 1, lastClaimedAt: null });
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const signup = async ({ name, email, password, character }) => {
    authOperationInFlightRef.current = true;
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const firebaseUser = credential.user;

      await updateProfile(firebaseUser, { displayName: name.trim() });
      const createdProfile = await createUserProfile({
        uid: firebaseUser.uid,
        name: name.trim(),
        email: email.trim(),
        character: character || 'bunny',
      });
      setUser(firebaseUser);
      setProfile(createdProfile);
      setProgress({});
      setInventory({});
      setSavedAchievements({});
      setSavedQuests({});
      setDailyRewardDoc({ currentDay: 1, lastClaimedAt: null });
      setDailyRewardPopup(null);
      setAuthLoading(false);
      return createdProfile;
    } finally {
      authOperationInFlightRef.current = false;
    }
  };

  const login = async ({ email, password }) => {
    authOperationInFlightRef.current = true;
    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const firebaseUser = credential.user;
      const data = await fetchUserProfileAndProgress(firebaseUser);
      setUser(firebaseUser);
      setProfile(data.profile);
      setProgress(data.progress);
      setInventory(data.inventory || {});
      setSavedAchievements(data.achievements || {});
      setSavedQuests(data.quests || {});
      setDailyRewardDoc(
        data.dailyReward || { currentDay: 1, lastClaimedAt: null }
      );
      setDailyRewardPopup(null);
      setAuthLoading(false);
      return data.profile;
    } finally {
      authOperationInFlightRef.current = false;
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setProfile(null);
    setProgress({});
    setInventory({});
    setSavedAchievements({});
    setSavedQuests({});
    setBossProgress({});
    setRecentUnlockedAchievement(null);
    setDailyRewardDoc({ currentDay: 1, lastClaimedAt: null });
    setDailyRewardPopup(null);
  };

  const recordLevelSuccess = async ({
    levelId,
    stars = 1,
    attempts = 1,
    hintUsed = false,
    solutionViewed = false,
    xpReward = 50,
    coinsReward = 20,
  }) => {
    if (!user?.uid) return null;

    // Optimistic progress mark so Next Level works immediately
    const optimisticProgress = {
      ...progress,
      [Number(levelId)]: {
        ...(progress[Number(levelId)] || {}),
        levelId: Number(levelId),
        completed: true,
        stars: Math.max(progress[Number(levelId)]?.stars || 0, stars),
        hintsUsed:
          progress[Number(levelId)]?.hintsUsed ?? (hintUsed ? 1 : 0),
        viewedSolution:
          progress[Number(levelId)]?.viewedSolution ?? Boolean(solutionViewed),
      },
    };
    setProgress(optimisticProgress);

    const result = await saveLevelCompletion({
      uid: user.uid,
      levelId,
      stars,
      attempts,
      hintUsed,
      solutionViewed,
      xpReward,
      coinsReward,
    });

    const nextProgress = {
      ...progress,
      [Number(levelId)]: result.levelProgress,
    };
    setProfile(result.profile);
    setProgress(nextProgress);

    // Sync any newly unlocked achievements into users/{uid}/achievements/{id}
    const { newlyUnlocked, savedAchievements: updatedAch } =
      await syncUnlockedAchievements({
        uid: user.uid,
        profile: result.profile,
        progress: nextProgress,
        savedAchievements,
      });

    setSavedAchievements(updatedAch);
    if (newlyUnlocked.length > 0) {
      setRecentUnlockedAchievement(newlyUnlocked[0]);
    }

    return { ...result, newlyUnlocked };
  };

  const effectiveInventory = user?.uid ? inventory : guestInventory;

  const purchaseItem = async (item) => {
    if (!item?.id) {
      return { ok: false, reason: 'invalid_item' };
    }
    const price = Math.max(0, Number(item.price || 0));
    if (effectiveInventory[item.id]) {
      return { ok: false, reason: 'already_owned' };
    }

    if (!user?.uid) {
      const currentStars = Math.max(0, 42 + guestBonusStars - guestSpentStars);
      if (currentStars < price) {
        return { ok: false, reason: 'insufficient_stars' };
      }
      const nextSpent = guestSpentStars + price;
      const nextInv = { ...guestInventory, [item.id]: true };
      setGuestSpentStars(nextSpent);
      setGuestInventory(nextInv);
      try {
        localStorage.setItem('codepuff_guest_spent_stars_v1', String(nextSpent));
        localStorage.setItem('codepuff_guest_inventory_v1', JSON.stringify(nextInv));
      } catch {
        // ignore storage quota errors
      }
      return { ok: true, itemId: item.id };
    }

    const levelStars = stats?.totalStars || 0;
    const currentStars = Math.max(
      0,
      levelStars + Number(profile?.bonusStars || 0) - Number(profile?.spentStars || 0)
    );
    if (currentStars < price) {
      return { ok: false, reason: 'insufficient_stars' };
    }

    const result = await purchaseShopItem({ uid: user.uid, item, levelStars });
    if (result.ok) {
      setProfile(result.profile);
      setInventory((prev) => ({
        ...prev,
        [result.itemId]: true,
      }));
    }
    return result;
  };

  const addBonusStars = async (delta) => {
    const cleanDelta = Math.max(0, Number(delta || 0));
    if (cleanDelta <= 0) return null;

    if (!user?.uid) {
      const nextBonus = guestBonusStars + cleanDelta;
      setGuestBonusStars(nextBonus);
      try {
        localStorage.setItem('codepuff_guest_bonus_stars_v1', String(nextBonus));
      } catch {
        // ignore storage error
      }
      return nextBonus;
    }

    setProfile((prev) =>
      prev ? { ...prev, bonusStars: Number(prev.bonusStars || 0) + cleanDelta } : prev
    );
    const updated = await awardUserBonusStars({ uid: user.uid, delta: cleanDelta }).catch(() => null);
    if (updated) {
      setProfile((prev) => ({ ...(prev || {}), ...updated }));
    }
    return updated;
  };

  const claimAchievement = async (achievement) => {
    if (!user?.uid) return { ok: false, reason: 'not_authenticated' };
    if (!achievement.unlocked) return { ok: false, reason: 'not_unlocked' };
    if (achievement.claimed) return { ok: false, reason: 'already_claimed' };

    const result = await claimAchievementReward({
      uid: user.uid,
      achievementId: achievement.id,
      rewardXp: achievement.rewardXp,
    });

    if (result.ok) {
      setProfile(result.profile);
      setSavedAchievements((prev) => ({
        ...prev,
        [achievement.id]: result.achievement,
      }));
    }

    return result;
  };

  const claimQuest = async (quest) => {
    if (!user?.uid) return { ok: false, reason: 'not_authenticated' };
    if (!quest?.completed) return { ok: false, reason: 'not_completed' };
    if (quest.claimed) return { ok: false, reason: 'already_claimed' };

    const res = await claimQuestRewardTx({
      uid: user.uid,
      questId: quest.id,
      rewardXp: quest.rewardXp,
      rewardCoins: quest.rewardCoins,
    });

    if (res.ok) {
      setProfile(res.profile);
      setSavedQuests((prev) => ({
        ...prev,
        [quest.id]: res.quest,
      }));

      const { newlyUnlocked, savedAchievements: updatedAch } =
        await syncUnlockedAchievements({
          uid: user.uid,
          profile: res.profile,
          progress,
          savedAchievements,
        }).catch(() => ({ newlyUnlocked: [], savedAchievements }));

      setSavedAchievements(updatedAch);
      if (newlyUnlocked.length > 0) {
        setRecentUnlockedAchievement(newlyUnlocked[0]);
      }
    }

    return res;
  };

  const editProfile = async ({ name, character, buddySelected = true }) => {
    const cleanName = name?.trim() || (user ? profile?.name : guestBuddy?.name) || 'Aarav';
    const nextCharacter = character || (user ? profile?.character : guestBuddy?.character) || 'zap-teal';

    if (!user?.uid) {
      const nextGuest = {
        name: cleanName,
        character: nextCharacter,
        buddySelected: Boolean(buddySelected),
      };
      writeGuestOnboardingBuddy(nextGuest);
      setGuestBuddy(nextGuest);
      return nextGuest;
    }

    const updated = await updateUserProfileInfo({
      uid: user.uid,
      name: cleanName,
      character: nextCharacter,
      buddySelected,
    });
    setProfile((prev) => ({
      ...(prev || {}),
      ...updated,
    }));
    return updated;
  };

  const updateUserTheme = async (themeId) => {
    const nextTheme = normalizeThemeId(themeId) || DEFAULT_THEME_ID;
    setProfile((prev) => (prev ? { ...prev, theme: nextTheme } : prev));
    if (!user?.uid) return nextTheme;
    await saveUserTheme({ uid: user.uid, themeId: nextTheme });
    return nextTheme;
  };

  // Heart regeneration countdown ticker (1 heart every 30 minutes)
  const rawHearts = profile?.hearts ?? MAX_HEARTS;
  const lastHeartUpdate = profile?.lastHeartUpdate ?? null;

  useEffect(() => {
    if (rawHearts >= MAX_HEARTS) {
      return undefined;
    }

    setClockMs(Date.now());
    const intervalId = setInterval(() => {
      setClockMs(Date.now());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [rawHearts, lastHeartUpdate]);

  useEffect(() => {
    const refreshClock = () => setClockMs(Date.now());
    window.addEventListener('focus', refreshClock);
    return () => window.removeEventListener('focus', refreshClock);
  }, []);

  const heartRegen = useMemo(
    () => computeRegeneratedHearts(rawHearts, lastHeartUpdate, clockMs),
    [rawHearts, lastHeartUpdate, clockMs]
  );

  useEffect(() => {
    if (
      !user?.uid ||
      heartRegen.heartsRegenerated <= 0 ||
      syncingRegenRef.current
    ) {
      return;
    }

    syncingRegenRef.current = true;
    syncRegeneratedHearts(user.uid)
      .then((synced) => {
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                hearts: synced.hearts,
                lastHeartUpdate: synced.lastHeartUpdate,
              }
            : prev
        );
      })
      .catch(() => {})
      .finally(() => {
        syncingRegenRef.current = false;
      });
  }, [user?.uid, heartRegen.heartsRegenerated]);

  const consumeHeart = async () => {
    const nowMs = Date.now();
    setClockMs(nowMs);

    if (!user?.uid) {
      const current = computeRegeneratedHearts(rawHearts, lastHeartUpdate, nowMs);
      if (current.hearts <= 0) {
        return { ok: false, reason: 'no_hearts', hearts: 0 };
      }
      const nextHearts = current.hearts - 1;
      const nextAnchor =
        current.hearts >= MAX_HEARTS || !current.anchorMs
          ? nowMs
          : current.anchorMs;
      setProfile((prev) => ({
        ...(prev || DEFAULT_USER_PROFILE),
        hearts: nextHearts,
        lastHeartUpdate: nextAnchor,
      }));
      return { ok: true, hearts: nextHearts, lastHeartUpdate: nextAnchor };
    }

    const result = await consumePlayerHeart(user.uid);
    if (result.profile) {
      setProfile(result.profile);
    } else {
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              hearts: result.hearts,
              lastHeartUpdate: result.lastHeartUpdate,
            }
          : prev
      );
    }
    return result;
  };

  const claimDailyReward = async () => {
    if (!user?.uid) {
      return { ok: false, reason: 'not_authenticated' };
    }

    const result = await claimDailyRewardTx(user.uid);
    if (result.ok) {
      setProfile(result.profile);
      setDailyRewardDoc(result.dailyReward);
      setDailyRewardPopup(result.reward);
      setClockMs(Date.now());

      const { newlyUnlocked, savedAchievements: updatedAch } =
        await syncUnlockedAchievements({
          uid: user.uid,
          profile: result.profile,
          progress,
          savedAchievements,
        }).catch(() => ({ newlyUnlocked: [], savedAchievements }));

      setSavedAchievements(updatedAch);
      if (newlyUnlocked.length > 0) {
        setRecentUnlockedAchievement(newlyUnlocked[0]);
      }
    } else if (result.dailyReward) {
      setDailyRewardDoc(result.dailyReward);
    }
    return result;
  };

  const dailyRewardState = useMemo(
    () => resolveDailyRewardState(dailyRewardDoc, new Date(clockMs)),
    [dailyRewardDoc, clockMs]
  );

  const nextHeartRefillMs = heartRegen.nextRefillMs;
  const nextHeartRefillLabel =
    nextHeartRefillMs > 0 ? formatCountdown(nextHeartRefillMs) : '';

  const stats = useMemo(
    () => computePlayerStats({ profile, progress }),
    [profile, progress]
  );

  const spendableStars = useMemo(() => {
    if (!user?.uid) {
      return Math.max(0, 42 + guestBonusStars - guestSpentStars);
    }
    return Math.max(
      0,
      (stats?.totalStars || 0) +
        Number(profile?.bonusStars || 0) -
        Number(profile?.spentStars || 0)
    );
  }, [user?.uid, guestBonusStars, guestSpentStars, stats?.totalStars, profile?.bonusStars, profile?.spentStars]);

  const achievements = useMemo(
    () =>
      resolveAchievements({
        profile,
        progress,
        bossProgress,
        savedAchievements,
      }),
    [profile, progress, bossProgress, savedAchievements]
  );

  const quests = useMemo(
    () =>
      resolveQuests({
        profile,
        progress,
        savedQuests,
      }),
    [profile, progress, savedQuests]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        guestBuddy,
        hasCompletedOnboarding: Boolean(
          user && profile && isValidThemeId(profile.theme)
        ),
        progress,
        inventory: effectiveInventory,
        stats,
        spendableStars,
        achievements,
        quests,
        bossProgress,
        savedAchievements,
        recentUnlockedAchievement,
        dismissUnlockedAchievement: () => setRecentUnlockedAchievement(null),
        hearts: heartRegen.hearts,
        maxHearts: MAX_HEARTS,
        nextHeartRefillMs,
        nextHeartRefillLabel,
        dailyRewardState,
        dailyRewardPopup,
        dismissDailyRewardPopup: () => setDailyRewardPopup(null),
        authLoading,
        isAuthenticated: Boolean(user),
        signup,
        login,
        logout,
        recordLevelSuccess,
        purchaseItem,
        addBonusStars,
        claimAchievement,
        claimQuest,
        editProfile,
        updateUserTheme,
        consumeHeart,
        claimDailyReward,
        claimUnitTreasure: async ({ worldId, bonusStars = 25, coinsReward = 25 }) => {
          const storageKey = user?.uid
            ? `codepuff_claimed_treasures_${user.uid}`
            : 'codepuff_claimed_treasures_guest';
          let localMap = {};
          try {
            localMap = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
          } catch {
            localMap = {};
          }

          if (!user?.uid) {
            if (localMap[worldId]) {
              return { ok: false, reason: 'already_claimed' };
            }
            const nextMap = { ...localMap, [worldId]: Date.now() };
            try {
              localStorage.setItem(storageKey, JSON.stringify(nextMap));
            } catch {
              // ignore storage error
            }
            return { ok: true, claimedUnitTreasures: nextMap };
          }

          const res = await claimUnitTreasureTx({
            uid: user.uid,
            worldId,
            bonusStars,
            coinsReward,
          });
          if (res.ok && res.profile) {
            setProfile(res.profile);
            try {
              localStorage.setItem(
                storageKey,
                JSON.stringify(res.profile.claimedUnitTreasures || {})
              );
            } catch {
              // ignore storage error
            }
          }
          return res;
        },
        recordBossPhase: async ({
          bossId,
          currentPhase,
          completedPhases = [],
          attempts,
          hintsUsed = 0,
        }) => {
          if (!user?.uid) return null;
          setBossProgress((prev) => ({
            ...prev,
            [bossId]: {
              ...(prev[bossId] || {}),
              bossId,
              currentPhase,
              completedPhases,
              attempts,
              hintsUsed,
            },
          }));
          return saveBossPhaseProgress({
            uid: user.uid,
            bossId,
            currentPhase,
            completedPhases,
            attempts,
            hintsUsed,
          });
        },
        recordBossVictory: async ({
          bossId,
          totalPhases,
          completedPhases,
          stars,
          attempts,
          hintsUsed = 0,
          xpReward,
          coinsReward,
        }) => {
          if (!user?.uid) return null;
          const res = await saveBossVictory({
            uid: user.uid,
            bossId,
            totalPhases,
            completedPhases,
            stars,
            attempts,
            hintsUsed,
            xpReward,
            coinsReward,
          });
          setProfile(res.profile);
          const nextBossMap = {
            ...bossProgress,
            [bossId]: res.bossRecord,
          };
          setBossProgress(nextBossMap);

          const { newlyUnlocked, savedAchievements: updatedAch } =
            await syncUnlockedAchievements({
              uid: user.uid,
              profile: res.profile,
              progress,
              bossProgress: nextBossMap,
              savedAchievements,
            });
          setSavedAchievements(updatedAch);
          if (newlyUnlocked.length > 0) {
            setRecentUnlockedAchievement(newlyUnlocked[0]);
          }
          return { ...res, newlyUnlocked };
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
