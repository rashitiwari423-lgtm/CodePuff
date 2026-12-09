import React, { useEffect, useRef, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Check, Sparkles, Sprout, Trash2 } from 'lucide-react';
import { db } from '../../firebase/firebase';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { useSound } from '../../hooks/useSound';
import { resolveRoomMood } from '../../data/characterMoods';
import { BuddyCharacter } from '../characters/BuddyCharacter';

export const ROOM_JOBS = [
  { id: 'dust', label: 'Sweep dust', icon: '🧹', actionIcon: '🧹' },
  { id: 'toys', label: 'Toys away', icon: '🧸', actionIcon: '📦' },
  { id: 'plant', label: 'Water plant', icon: '🌱', actionIcon: '💧' },
  { id: 'trash', label: 'Take out trash', icon: '🗑️', actionIcon: '🗑️' },
  { id: 'cobweb', label: 'Clear cobweb', icon: '🕸️', actionIcon: '✨' },
];

const THEME_ROOM_SKINS = {
  bunny: {
    wallBg: '#F1DDF0',
    floorBg: '#E1BE99',
    rugBg: '#A78BFA',
    curtainBg: '#F472B6',
    windowSky: '#BAE6FD',
    bedBg: '#C084FC',
  },
  hero: {
    wallBg: '#DCEBFF',
    floorBg: '#E4C29A',
    rugBg: '#EF4444',
    curtainBg: '#2563EB',
    windowSky: '#93C5FD',
    bedBg: '#1D4ED8',
  },
  unicorn: {
    wallBg: '#F6E0FC',
    floorBg: '#F1D1B5',
    rugBg: '#C084FC',
    curtainBg: '#EC4899',
    windowSky: '#E0F2FE',
    bedBg: '#A855F7',
  },
  space: {
    wallBg: '#1E2252',
    floorBg: '#475569',
    rugBg: '#6366F1',
    curtainBg: '#312E81',
    windowSky: '#0F172A',
    bedBg: '#4338CA',
    isDark: true,
  },
  ocean: {
    wallBg: '#CFF4FC',
    floorBg: '#E8CF99',
    rugBg: '#14B8A6',
    curtainBg: '#0284C7',
    windowSky: '#7DD3FC',
    bedBg: '#0891B2',
  },
};

export function computeRoomMood(pendingCount, isCelebrating = false) {
  return resolveRoomMood(pendingCount, isCelebrating);
}

function getCareStorageKey(uid) {
  return uid ? `codepuff_room_care_v1_${uid}` : 'codepuff_room_care_v1_guest';
}

function getTodayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetweenDateKeys(prevKey, nextKey) {
  if (!prevKey || !nextKey || prevKey === nextKey) return 0;
  const a = Date.parse(`${prevKey}T00:00:00Z`);
  const b = Date.parse(`${nextKey}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / (24 * 60 * 60 * 1000)));
}

function stepDownJobsForNewDays(currentDoneList, dayDelta = 1) {
  let doneCount = Array.isArray(currentDoneList) ? currentDoneList.length : 1;
  for (let i = 0; i < dayDelta; i += 1) {
    if (doneCount >= 5) doneCount = 4; // Happy -> Bored (1 pending)
    else if (doneCount === 4) doneCount = 3; // Bored -> Grumpy (2 pending)
    else if (doneCount >= 2) doneCount = 1; // Grumpy -> Sad (4 pending)
    else doneCount = 0; // Sad -> Sick (5 pending)
  }
  const order = ['trash', 'cobweb', 'plant', 'toys', 'dust'];
  return order.slice(0, doneCount);
}

function JobIcon({ id }) {
  if (id === 'plant') return <Sprout className="h-5 w-5 text-[#16A34A]" />;
  if (id === 'trash') return <Trash2 className="h-5 w-5 text-[#2563EB]" />;
  const found = ROOM_JOBS.find((j) => j.id === id);
  return <span className="text-xl leading-none">{found?.icon || '✨'}</span>;
}

/**
 * Interactive Phase 7 Room Care & Mood Screen matching PDF Page 8 & Page 24.
 * Supports Care & Decorate tab switching inside the desktop/mobile card cleanly.
 */
export default function RoomCareView({
  onAwardStars,
  onSyncCareStars,
  onSwitchToDecorate,
  placedItems = [],
}) {
  const { user } = useAuth();
  const { themeId, theme, activeBuddyId, activeBuddy } = useTheme();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const uid = user?.uid || null;
  const skin = THEME_ROOM_SKINS[themeId] || THEME_ROOM_SKINS.bunny;

  // Initial state matches PDF Page 8: 1 done, 4 pending ("Sad")
  const [completedJobs, setCompletedJobs] = useState(['trash']);
  const [dayNumber, setDayNumber] = useState(1);
  const [careStars, setCareStars] = useState(0);
  const [activeToolAnim, setActiveToolAnim] = useState(null); // { id, key }
  const [isCelebratingAction, setIsCelebratingAction] = useState(false);

  const animTimerRef = useRef(null);
  const buddyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
      if (buddyTimerRef.current) window.clearTimeout(buddyTimerRef.current);
    };
  }, []);

  const persistCareState = (nextJobs, nextDay, nextStars, dateKey = getTodayDateKey()) => {
    const payload = {
      completedJobs: nextJobs,
      dayNumber: nextDay,
      careStars: nextStars,
      lastCareDate: dateKey,
      updatedAt: Date.now(),
    };
    try {
      localStorage.setItem(getCareStorageKey(uid), JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
    if (uid) {
      setDoc(doc(db, 'users', uid, 'room', 'care'), payload, { merge: true }).catch(() => {});
    }
  };

  useEffect(() => {
    let active = true;
    const key = getCareStorageKey(uid);
    const todayKey = getTodayDateKey();

    const hydrateCareData = (parsed) => {
      if (!parsed) return;
      const elapsedDays = daysBetweenDateKeys(parsed.lastCareDate, todayKey);
      let nextJobs = Array.isArray(parsed.completedJobs) ? parsed.completedJobs : ['trash'];
      let nextDay = typeof parsed.dayNumber === 'number' ? parsed.dayNumber : 1;
      const nextStars = typeof parsed.careStars === 'number' ? parsed.careStars : 0;

      if (elapsedDays > 0) {
        nextDay += elapsedDays;
        nextJobs = stepDownJobsForNewDays(nextJobs, elapsedDays);
        persistCareState(nextJobs, nextDay, nextStars, todayKey);
      }

      setCompletedJobs(nextJobs);
      setDayNumber(nextDay);
      setCareStars(nextStars);
      onSyncCareStars?.(nextStars);
    };

    try {
      const cached = localStorage.getItem(key);
      if (cached) hydrateCareData(JSON.parse(cached));
    } catch {
      // Ignore localStorage read errors
    }

    if (uid) {
      getDoc(doc(db, 'users', uid, 'room', 'care'))
        .then((snap) => {
          if (!active || !snap.exists()) return;
          hydrateCareData(snap.data());
        })
        .catch(() => {});
    }

    return () => {
      active = false;
    };
  }, [uid]);

  const pendingCount = Math.max(0, ROOM_JOBS.length - completedJobs.length);
  const doneCount = completedJobs.length;
  const mood = computeRoomMood(pendingCount, false);
  const allDone = doneCount >= ROOM_JOBS.length;

  const displayedMoodId = isCelebratingAction
    ? computeRoomMood(pendingCount, true).id
    : mood.id;

  const handleCompleteJob = (jobId) => {
    if (completedJobs.includes(jobId)) {
      playSound('click');
      return;
    }

    // Play interactive animation on the specific room spot
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    if (buddyTimerRef.current) window.clearTimeout(buddyTimerRef.current);

    setActiveToolAnim({ id: jobId, key: Date.now() });
    setIsCelebratingAction(true);

    playSound('correct');
    const nextJobs = [...completedJobs, jobId];
    const nextStars = careStars + 5;

    setCompletedJobs(nextJobs);
    setCareStars(nextStars);
    persistCareState(nextJobs, dayNumber, nextStars);
    onAwardStars?.(5);

    animTimerRef.current = window.setTimeout(() => {
      setActiveToolAnim(null);
    }, 680);

    buddyTimerRef.current = window.setTimeout(() => {
      setIsCelebratingAction(false);
    }, 1150);

    const jobMeta = ROOM_JOBS.find((j) => j.id === jobId);
    if (nextJobs.length >= ROOM_JOBS.length) {
      playSound('levelComplete');
      showToast({
        type: 'reward',
        message: '✨ Your room looks amazing! +5 ★',
      });
    } else {
      showToast({
        type: 'reward',
        message: `✨ ${jobMeta?.label || 'Job'} done! +5 ★`,
      });
    }
  };

  const handleNextDay = () => {
    playSound('click');
    const nextDay = dayNumber + 1;
    const nextJobs = stepDownJobsForNewDays(completedJobs, 1);
    setDayNumber(nextDay);
    setCompletedJobs(nextJobs);
    persistCareState(nextJobs, nextDay, careStars);
  };

  const hasDust = !completedJobs.includes('dust');
  const hasToys = !completedJobs.includes('toys');
  const plantDry = !completedJobs.includes('plant');
  const hasTrash = !completedJobs.includes('trash');
  const hasCobweb = !completedJobs.includes('cobweb');

  const accentColor = theme?.pdf?.accentColor || '#EC4899';

  return (
    <div className="flex flex-col gap-3 md:gap-5">
      {/* Room Mood Progress Bar + Next Day Control (PDF Page 8) */}
      <div
        data-theme-isolated="true"
        className="flex items-center gap-2.5 rounded-2xl bg-white/90 px-3 py-2 shadow-xs"
      >
        <span
          className="shrink-0 rounded-full px-3.5 py-1 font-[var(--font-display)] text-xs font-extrabold"
          style={{ backgroundColor: mood.pillBg, color: mood.pillText }}
        >
          {mood.label} &bull; Day {dayNumber}
        </span>

        <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#EFE8FA] shadow-inner">
          <div
            className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
            style={{ width: `${mood.percent}%` }}
          />
        </div>

        <button
          type="button"
          onClick={handleNextDay}
          className="shrink-0 cursor-pointer rounded-xl bg-[#231D3F] px-3 py-1.5 font-[var(--font-display)] text-[11px] font-extrabold text-white shadow-xs transition-transform hover:brightness-110 active:scale-95"
        >
          Next day &#9656;
        </button>
      </div>

      {/* RESPONSIVE ROOM WORKSPACE: Stacked Mobile, 8/4 Desktop (Matches Phase 7 Screenshot) */}
      <div className="flex flex-col gap-3.5 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
        {/* Interactive Cozy Room Scene */}
        <div
          data-theme-isolated="true"
          className="relative h-[308px] w-full overflow-hidden rounded-[2rem] border-2 border-white/65 shadow-[0_14px_34px_-10px_rgba(30,27,75,0.18)] transition-colors duration-300 sm:h-[340px] lg:col-span-8 lg:h-[450px]"
          style={{ backgroundColor: skin.wallBg }}
        >
          {/* Wooden / Station Floor */}
          <div
            className="absolute inset-x-0 bottom-0 h-[36%] transition-colors duration-300"
            style={{ backgroundColor: skin.floorBg }}
          />

          {/* Themed Room Rug */}
          <div
            className="absolute bottom-[13%] left-[44%] h-14 w-44 -translate-x-1/2 rounded-full opacity-70 transition-colors duration-300 lg:w-56"
            style={{ backgroundColor: skin.rugBg }}
          />

          {/* Desktop Cozy Room Name Plaque top-left */}
          <div className="pointer-events-none absolute top-3.5 left-4 z-30 hidden rounded-2xl border-2 border-[#D9B589] bg-[#FFF8EB] px-4 py-1 shadow-sm lg:block">
            <span className="font-[var(--font-display)] text-sm font-extrabold text-[#45315D]">
              🌸 {activeBuddy.name}&apos;s Room
            </span>
          </div>

          {/* Window + Curtains */}
          <div
            className="absolute top-6 left-7 h-28 w-28 overflow-hidden rounded-3xl border-4 border-white shadow-inner lg:top-12 lg:left-14 lg:h-34 lg:w-34"
            style={{ backgroundColor: skin.windowSky }}
          >
            {themeId === 'space' ? (
              <>
                <span className="absolute top-3 right-3 h-5 w-5 rounded-full bg-[#F59E0B]" />
                <span className="absolute top-6 left-4 h-1.5 w-1.5 rounded-full bg-white" />
                <span className="absolute bottom-6 left-8 h-1 w-1 rounded-full bg-white" />
              </>
            ) : (
              <>
                <div className="absolute top-4 left-3 h-3.5 w-10 rounded-full bg-white/85" />
                <div className="absolute right-2 bottom-0 h-8 w-full rounded-t-full bg-[#86EFAC]/70" />
              </>
            )}
            <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-white/85" />
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-white/85" />
          </div>

          {/* Cozy Curtain Accent */}
          <div
            className="pointer-events-none absolute top-5 left-5 h-24 w-4 rounded-b-xl opacity-85 lg:top-11 lg:left-12"
            style={{ backgroundColor: skin.curtainBg }}
          />
          <div
            className="pointer-events-none absolute top-5 left-[134px] h-24 w-4 rounded-b-xl opacity-85 lg:top-11 lg:left-[186px]"
            style={{ backgroundColor: skin.curtainBg }}
          />

          {/* Bed / Cozy Corner on Far Right */}
          <div className="pointer-events-none absolute right-5 bottom-[24%] h-16 w-28 rounded-2xl border-2 border-white/70 shadow-xs lg:h-20 lg:w-36" style={{ backgroundColor: skin.bedBg }}>
            <div className="m-2 h-5 w-10 rounded-xl bg-white/90" />
          </div>

          {/* Placed Decor Count Pill when customized in Decorate Tab */}
          {placedItems.length > 0 && (
            <button
              type="button"
              onClick={onSwitchToDecorate}
              className="absolute top-3.5 right-3.5 z-20 cursor-pointer rounded-full bg-white/88 px-2.5 py-1 font-[var(--font-display)] text-[11px] font-extrabold text-[#45315D] shadow-xs hover:bg-white"
            >
              ✨ {placedItems.length} decor placed
            </button>
          )}

          {/* 1. Clear Cobweb (Upper-left window corner) */}
          {hasCobweb && (
            <button
              type="button"
              onClick={() => handleCompleteJob('cobweb')}
              aria-label="Clear cobweb"
              className="absolute top-2 left-2 z-20 cursor-pointer transition-transform hover:scale-110 active:scale-90"
            >
              <svg viewBox="0 0 90 90" className="h-20 w-20" fill="none">
                <path d="M0 0 L80 40 M0 0 L40 80 M0 0 L68 68" stroke="#FFFFFF" strokeWidth="2.2" />
                <path d="M22 0 Q18 18 0 22 M44 0 Q36 36 0 44 M64 0 Q50 50 0 64" stroke="#FFFFFF" strokeWidth="2" fill="none" />
                <circle cx="28" cy="24" r="5" fill="#1E293B" />
              </svg>
            </button>
          )}
          {activeToolAnim?.id === 'cobweb' && (
            <span className="animate-puff-sparkle-pop pointer-events-none absolute top-4 left-4 z-30 text-3xl">
              ✨
            </span>
          )}

          {/* 2. Water Plant (Center Shelf) */}
          <button
            type="button"
            onClick={() => handleCompleteJob('plant')}
            aria-label="Water plant"
            className="animate-puff-plant-sway absolute top-[18%] left-[44%] z-20 cursor-pointer transition-transform hover:scale-110 active:scale-90"
          >
            {plantDry ? (
              <svg viewBox="0 0 54 64" className="h-14 w-12" fill="none">
                <polygon points="14,34 40,34 36,58 18,58" fill="#D97706" />
                <path d="M27 34 V14 C27 10 34 10 34 16" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M27 22 L18 18" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 54 64" className="h-15 w-13" fill="none">
                <polygon points="14,34 40,34 36,58 18,58" fill="#D97706" />
                <path d="M27 34 V14" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx="19" cy="24" rx="7" ry="4" fill="#22C55E" />
                <ellipse cx="35" cy="22" rx="7" ry="4" fill="#22C55E" />
                <circle cx="27" cy="11" r="6" fill="#EC4899" />
              </svg>
            )}
          </button>
          {activeToolAnim?.id === 'plant' && (
            <span className="animate-puff-item-pop pointer-events-none absolute top-[12%] left-[44%] z-30 text-2xl">
              💧💧
            </span>
          )}

          {/* 3. Sweep Dust */}
          {hasDust && (
            <button
              type="button"
              onClick={() => handleCompleteJob('dust')}
              aria-label="Sweep dust"
              className="absolute bottom-[16%] left-[12%] z-20 cursor-pointer transition-transform hover:scale-110 active:scale-90"
            >
              <div className="flex items-center gap-1.5 opacity-80">
                <span className="h-6 w-6 rounded-full bg-[#CBD5E1]" />
                <span className="h-8 w-8 rounded-full bg-[#94A3B8]" />
                <span className="h-5 w-5 rounded-full bg-[#CBD5E1]" />
              </div>
            </button>
          )}
          {activeToolAnim?.id === 'dust' && (
            <span className="animate-puff-gentle-wiggle pointer-events-none absolute bottom-[18%] left-[14%] z-30 text-3xl">
              🧹✨
            </span>
          )}

          {/* 4. Toys Away (Scattered Toys -> Tidy Toy Box) */}
          {hasToys ? (
            <button
              type="button"
              onClick={() => handleCompleteJob('toys')}
              aria-label="Toys away"
              className="absolute right-8 bottom-[9%] left-8 z-20 flex cursor-pointer items-center justify-between transition-transform hover:scale-103 active:scale-95"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-6 w-6 rotate-12 rounded-md bg-[#3B82F6] shadow-xs" />
                <span className="h-5 w-5 -rotate-12 rounded-md bg-[#F59E0B] shadow-xs" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🚗</span>
                <span className="h-7 w-7 rounded-full border-2 border-white bg-[#F43F5E] shadow-xs" />
              </div>
            </button>
          ) : (
            <div
              title="Toys neatly stored!"
              className="pointer-events-none absolute right-6 bottom-[8%] z-20 flex items-center gap-1 rounded-xl border-2 border-[#F59E0B] bg-[#FEF3C7] px-2.5 py-1 text-xs font-extrabold text-[#92400E] shadow-xs"
            >
              <span>🧸</span>
              <span>Tidy!</span>
            </div>
          )}

          {/* 5. Take Out Trash */}
          {hasTrash && (
            <button
              type="button"
              onClick={() => handleCompleteJob('trash')}
              aria-label="Take out trash"
              className="absolute right-6 bottom-[42%] z-20 cursor-pointer rounded-full bg-white/85 px-2.5 py-1 text-lg shadow-xs transition-transform hover:scale-110 active:scale-90"
            >
              🗑️
            </button>
          )}
          {activeToolAnim?.id === 'trash' && (
            <span className="animate-puff-sparkle-pop pointer-events-none absolute right-6 bottom-[44%] z-30 text-2xl">
              ✨
            </span>
          )}

          {/* Buddy Speech Bubble */}
          <div className="absolute top-[16%] right-3 z-20 max-w-[148px] rounded-2xl border-2 border-[#EDE5F8] bg-white px-3 py-2 shadow-sm sm:max-w-[170px] lg:top-[22%] lg:right-14 lg:max-w-[185px] lg:px-3.5">
            <p className="font-[var(--font-display)] text-xs font-extrabold leading-snug text-[#231D3F] lg:text-sm">
              {allDone ? 'Your room looks amazing! ✨' : mood.speech}
            </p>
          </div>

          {/* Spotless Room Sparkle Overlay when 5/5 Done */}
          {allDone && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
              <Sparkles className="animate-puff-twinkle absolute top-14 left-[28%] h-5 w-5 text-[#FACC15]" />
              <Sparkles className="animate-puff-twinkle absolute right-[28%] bottom-24 h-6 w-6 text-[#EC4899]" />
            </div>
          )}

          {/* Central Buddy Character reacting live */}
          <div className="absolute bottom-[10%] left-[44%] z-10 -translate-x-1/2">
            <BuddyCharacter
              buddyId={activeBuddyId}
              mood={displayedMoodId}
              className="h-auto w-[124px] drop-shadow-md lg:w-[158px]"
            />
          </div>
        </div>

        {/* Today's Room Jobs Panel (Segmented Progress + Large Tactile Buttons) */}
        <section
          aria-label="Today's room jobs"
          data-theme-isolated="true"
          className="rounded-[1.75rem] bg-white p-4 shadow-[0_12px_28px_-8px_rgba(30,27,75,0.14)] lg:col-span-4 lg:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F] lg:text-lg">
              Today&apos;s room jobs
            </h2>
            <span className="text-xs font-extrabold text-[#6E5C89]">
              {doneCount} of {ROOM_JOBS.length} done &bull; +5 ★ each
            </span>
          </div>

          {/* 5 Discrete Segment Pills matching Phase 7 Visual Reference */}
          <div className="mt-2.5 mb-3 grid grid-cols-5 gap-1.5" aria-hidden="true">
            {ROOM_JOBS.map((_, idx) => {
              const filled = idx < doneCount;
              return (
                <div
                  key={idx}
                  className={`flex h-4 items-center justify-center rounded-full transition-colors duration-300 ${
                    filled ? 'bg-[#22C55E] text-white' : 'bg-[#E5DDF5]'
                  }`}
                >
                  {filled && <Check className="h-2.5 w-2.5" strokeWidth={3.5} />}
                </div>
              );
            })}
          </div>

          {/* Large Child-Friendly Job Controls */}
          <div className="flex flex-col gap-2">
            {ROOM_JOBS.map((job) => {
              const done = completedJobs.includes(job.id);
              return (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => handleCompleteJob(job.id)}
                  aria-pressed={done}
                  className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-3.5 py-2 text-left transition-all duration-150 active:scale-[0.98] ${
                    done
                      ? 'border-[#22C55E] bg-[#F0FDF4] text-[#15803D]'
                      : 'border-[#E9E2F5] bg-[#FAF8FD] text-[#231D3F] hover:border-[#EC4899]/45 hover:bg-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <JobIcon id={job.id} />
                    <span className="font-[var(--font-display)] text-sm font-extrabold">
                      {job.label}
                    </span>
                  </span>

                  <span
                    className={`flex h-7 min-w-[28px] items-center justify-center rounded-lg border-2 px-1.5 font-[var(--font-display)] text-xs font-extrabold ${
                      done
                        ? 'border-[#22C55E] bg-[#22C55E] text-white'
                        : 'border-[#CBD5E1] bg-white text-[#6E5C89]'
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" strokeWidth={3.2} /> : '+5 ★'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* 5/5 Celebration Strip */}
      {allDone && (
        <div
          className="animate-puff-item-pop rounded-2xl px-4 py-3 text-center font-[var(--font-display)] text-sm font-extrabold text-white shadow-sm"
          style={{ backgroundColor: accentColor }}
        >
          🌟 Your room looks amazing! Every care job done with {activeBuddy.name}! ✨
        </div>
      )}
    </div>
  );
}
