import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Pencil } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';
import {
  ONBOARDING_BUDDIES,
  ONBOARDING_BUDDY_CATEGORIES,
  findOnboardingBuddyById,
} from '../data/buddiesData';
import { BuddyCharacter, BuddyPortrait } from '../components/characters/BuddyCharacter';
import ThemeSceneGround from '../components/themes/ThemeSceneGround';

/**
 * Onboarding Step 2 ("Pick your buddy!") matching the attached visual flow:
 * PICK YOUR BUDDY -> CHOOSE THEME -> SAVE -> HOME.
 */
export default function CharacterSelectionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEditMode = searchParams.get('edit') === '1';

  const { user, profile, guestBuddy, editProfile } = useAuth();
  const { themeId } = useTheme();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const initialBuddy =
    (user ? profile?.character : guestBuddy?.character) || 'zap-teal';
  const initialCategory =
    ONBOARDING_BUDDY_CATEGORIES.find((cat) =>
      (ONBOARDING_BUDDIES[cat.id] || []).some((b) => b.id === initialBuddy)
    )?.id || 'heroes';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedBuddyId, setSelectedBuddyId] = useState(initialBuddy);
  const [playerName, setPlayerName] = useState(
    () => (user ? profile?.name : guestBuddy?.name) || 'Aarav'
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const savedChar = user ? profile?.character : guestBuddy?.character;
    const savedName = user ? profile?.name : guestBuddy?.name;
    if (savedChar) {
      setSelectedBuddyId(savedChar);
      const matchedCat = ONBOARDING_BUDDY_CATEGORIES.find((cat) =>
        (ONBOARDING_BUDDIES[cat.id] || []).some((b) => b.id === savedChar)
      );
      if (matchedCat) setActiveCategory(matchedCat.id);
    }
    if (savedName) {
      setPlayerName(savedName);
    }
  }, [user, profile?.character, profile?.name, guestBuddy?.character, guestBuddy?.name]);

  const categoryBuddies =
    ONBOARDING_BUDDIES[activeCategory] || ONBOARDING_BUDDIES.heroes;
  const selectedMeta = findOnboardingBuddyById(selectedBuddyId);
  const previewSceneTheme =
    activeCategory === 'animals'
      ? 'bunny'
      : activeCategory === 'space'
        ? 'space'
        : activeCategory === 'ocean'
          ? 'ocean'
          : themeId || 'hero';

  const handleBack = () => {
    playSound('click');
    if (isEditMode) {
      navigate('/profile');
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const handleNext = async (e) => {
    e?.preventDefault();
    if (isSaving) return;

    const cleanName = playerName.trim() || 'Aarav';
    playSound('click');
    setIsSaving(true);

    try {
      await editProfile({
        name: cleanName,
        character: selectedBuddyId,
        buddySelected: true,
      });

      if (isEditMode) {
        playSound('correct');
        showToast({
          type: 'success',
          message: `${selectedMeta?.name || 'Buddy'} updated! ✨`,
        });
        navigate('/profile', { replace: true });
      } else {
        navigate('/choose-theme', {
          replace: false,
          state: { fromOnboarding: true },
        });
      }
    } catch (err) {
      console.error('Failed to save buddy selection:', err);
      showToast({
        type: 'error',
        message: 'Could not save your buddy right now. Please try again! 💗',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-b from-[#EDE7FB] via-[#F7ECFE] to-[#DFF3E4] px-4 py-5 text-[#2B2349] md:px-6 md:py-10">
      <form
        onSubmit={handleNext}
        data-theme-isolated="true"
        className="flex w-full max-w-[430px] flex-col gap-4 rounded-[2rem] bg-white/90 p-5 shadow-[0_18px_46px_-14px_rgba(30,27,75,0.18)] backdrop-blur-sm md:max-w-[920px] md:gap-6 md:rounded-[2.5rem] md:bg-white md:p-8"
      >
        {/* Top Back Button + Step Progress Bar */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            aria-label={isEditMode ? 'Back to Profile' : 'Go Back'}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5DDF5] bg-white text-[#45315D] shadow-xs transition-transform active:scale-95"
          >
            <ArrowLeft className="h-4.5 w-4.5" strokeWidth={2.5} />
          </button>

          <div className="flex flex-1 flex-col items-center gap-1">
            <span className="font-[var(--font-display)] text-xs font-extrabold text-[#45315D] sm:text-sm">
              {isEditMode ? 'Edit your buddy' : 'Step 2 of 3'}
            </span>
            <div className="h-2.5 w-full max-w-[220px] overflow-hidden rounded-full bg-[#E6DFF4]">
              <div
                className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                style={{ width: isEditMode ? '100%' : '66%' }}
              />
            </div>
          </div>

          <span className="w-9 shrink-0" aria-hidden="true" />
        </div>

        {/* Heading */}
        <div className="text-center md:text-left">
          <h1 className="font-[var(--font-display)] text-[1.65rem] font-extrabold leading-tight text-[#2B2349] md:text-3xl">
            <span className="mr-1.5 text-[#FACC15]" aria-hidden="true">✨</span>
            Pick your buddy!
            <span className="ml-1.5 text-[#FACC15]" aria-hidden="true">✨</span>
          </h1>
          <p className="mt-1 text-xs font-bold text-[#6E5C89] sm:text-sm">
            This is your profile picture. You can change it later.
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="flex flex-col gap-4 md:grid md:grid-cols-12 md:items-stretch md:gap-7">
          {/* Buddy Tabs + 3x2 Portrait Grid */}
          <div className="flex flex-col gap-4 md:col-span-7">
            <div
              role="tablist"
              aria-label="Buddy categories"
              className="grid grid-cols-4 gap-2"
            >
              {ONBOARDING_BUDDY_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => {
                      playSound('click');
                      setActiveCategory(cat.id);
                    }}
                    className={`min-h-[40px] cursor-pointer rounded-full px-2 py-1.5 font-[var(--font-display)] text-xs font-extrabold transition-all sm:text-sm ${
                      active
                        ? 'border-2 border-[#EC4899] bg-white text-[#2B2349] shadow-sm'
                        : 'border border-[#E9E1F8] bg-white/80 text-[#5E5278] hover:bg-[#FAF5FF]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {categoryBuddies.map((buddy) => {
                const isSelected = selectedBuddyId === buddy.id;
                return (
                  <button
                    key={buddy.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setSelectedBuddyId(buddy.id);
                    }}
                    aria-pressed={isSelected}
                    aria-label={`Select ${buddy.name}`}
                    className={`group relative aspect-square cursor-pointer rounded-[1.35rem] bg-white p-1 transition-all duration-150 active:scale-95 ${
                      isSelected
                        ? 'scale-[1.03] border-3 border-[#EC4899] shadow-[0_8px_20px_-6px_rgba(236,72,153,0.45)]'
                        : 'border-2 border-[#EDE7F6] shadow-xs hover:-translate-y-0.5'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-2 -right-1.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#22C55E] text-white shadow-sm"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3.2} />
                      </span>
                    )}
                    <BuddyPortrait
                      buddyId={buddy.id}
                      mood={isSelected ? 'happy' : 'normal'}
                      showEquipped={false}
                      className="h-full w-full rounded-[1.05rem]"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Chosen Buddy Stage + Name Input */}
          <div className="flex flex-col justify-between gap-4 md:col-span-5">
            <div
              className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[1.75rem] border-2 border-[#E9E1F8] p-4 md:flex-1 md:flex-col md:justify-center md:p-5"
              style={{
                background:
                  previewSceneTheme === 'space'
                    ? 'linear-gradient(180deg, #1E1B4B 0%, #312E81 100%)'
                    : 'linear-gradient(180deg, #E8EEFF 0%, #F7ECFE 65%, #DCFCE7 100%)',
              }}
            >
              <ThemeSceneGround themeId={previewSceneTheme} showHills />

              <div className="relative z-10 flex shrink-0 flex-col items-center">
                <BuddyCharacter
                  buddyId={selectedBuddyId}
                  mood="excited"
                  className="h-auto w-[108px] drop-shadow-md md:w-[138px]"
                />
                {selectedMeta?.name && (
                  <span className="mt-1 rounded-full bg-white/92 px-3 py-0.5 font-[var(--font-display)] text-xs font-extrabold text-[#2B2349] shadow-2xs">
                    {selectedMeta.name}
                  </span>
                )}
              </div>

              {/* Name input beside buddy on mobile, below buddy on desktop */}
              <div className="relative z-10 min-w-0 flex-1 md:mt-2 md:w-full">
                <label
                  htmlFor="onboarding-buddy-name"
                  className={`mb-1 block font-[var(--font-display)] text-xs font-extrabold ${
                    previewSceneTheme === 'space' ? 'text-[#E0E7FF]' : 'text-[#45315D]'
                  }`}
                >
                  My name
                </label>
                <div className="flex items-center gap-2 rounded-full border-2 border-[#E3D7F7] bg-white px-4 py-2.5 shadow-sm focus-within:border-[#EC4899]">
                  <input
                    id="onboarding-buddy-name"
                    type="text"
                    maxLength={24}
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="Aarav"
                    className="min-w-0 flex-1 bg-transparent font-[var(--font-display)] text-base font-extrabold text-[#2B2349] focus:outline-none"
                  />
                  <Pencil className="h-4 w-4 shrink-0 text-[#6E5C89]" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="min-h-[54px] w-full cursor-pointer rounded-full bg-[#EC4899] px-6 py-3.5 font-[var(--font-display)] text-lg font-extrabold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(236,72,153,0.55)] transition-transform hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
            >
              {isSaving ? 'SAVING...' : isEditMode ? 'SAVE BUDDY' : 'NEXT'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
