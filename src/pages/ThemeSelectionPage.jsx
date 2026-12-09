import React, { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';
import { getThemeBuddy } from '../data/buddiesData';
import { getThemeById, isValidThemeId } from '../themes/themesConfig';
import { BuddyCharacter, BuddyPortrait } from '../components/characters/BuddyCharacter';
import ThemeSceneGround from '../components/themes/ThemeSceneGround';

/**
 * Onboarding Step 3 ("My theme") matching the attached visual flow:
 * PICK YOUR BUDDY -> CHOOSE THEME -> SAVE -> HOME.
 */
export default function ThemeSelectionPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isChangeMode = searchParams.get('change') === '1';
  const fromOnboarding = Boolean(location.state?.fromOnboarding);

  const { profile, authLoading } = useAuth();
  const {
    themeId,
    themes,
    hasSavedTheme,
    selectAndSaveTheme,
    activeBuddyId,
    activeBuddy,
    playerName,
  } = useTheme();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [selectedThemeId, setSelectedThemeId] = useState(() => {
    if (isValidThemeId(profile?.theme)) return profile.theme;
    if (isValidThemeId(themeId)) return themeId;
    return 'hero';
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isValidThemeId(profile?.theme) && isChangeMode) {
      setSelectedThemeId(profile.theme);
    }
  }, [isChangeMode, profile?.theme]);

  // Do not show onboarding automatically on subsequent logins if user already saved a theme
  // unless they explicitly came from Pick Your Buddy or ?change=1.
  if (!authLoading && hasSavedTheme && !isChangeMode && !fromOnboarding) {
    return <Navigate to="/" replace />;
  }

  const activeThemeObj = getThemeById(selectedThemeId);
  const topRowThemes = themes.slice(0, 3); // Bunny, Hero, Unicorn
  const bottomRowThemes = themes.slice(3, 5); // Space, Ocean
  const isSpace = activeThemeObj.id === 'space';

  const handleBack = () => {
    playSound('click');
    if (isChangeMode) {
      navigate('/profile');
    } else {
      navigate('/choose-buddy');
    }
  };

  const handleSaveAndContinue = async () => {
    if (!selectedThemeId || isSaving) return;
    setIsSaving(true);
    try {
      await selectAndSaveTheme(selectedThemeId);
      playSound('correct');
      showToast({
        type: 'success',
        message: `${activeThemeObj.emoji} ${activeThemeObj.name} theme & ${activeBuddy.name} saved!`,
      });
      navigate(isChangeMode ? '/profile' : '/', { replace: true });
    } catch (err) {
      console.error('Failed to save theme:', err);
      showToast({
        type: 'error',
        message: 'Could not save your style right now. Please try again! 💗',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const renderThemeCard = (item) => {
    const isSelected = item.id === selectedThemeId;
    const mascot = getThemeBuddy(item.id);
    return (
      <button
        key={item.id}
        type="button"
        role="radio"
        aria-checked={isSelected}
        onClick={() => {
          playSound('click');
          setSelectedThemeId(item.id);
        }}
        className={`relative flex cursor-pointer flex-col items-center justify-between rounded-[1.4rem] bg-white px-2.5 pt-3 pb-2.5 text-center transition-all duration-150 active:scale-95 ${
          isSelected
            ? 'scale-[1.03] border-3 border-[#EC4899] shadow-[0_10px_22px_-6px_rgba(236,72,153,0.45)]'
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
          buddyId={mascot.id}
          mood="happy"
          className="h-16 w-16 rounded-2xl shadow-2xs sm:h-18 sm:w-18"
        />

        <span className="mt-2 font-[var(--font-display)] text-sm font-extrabold text-[#2B2349]">
          {item.name}
        </span>
      </button>
    );
  };

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center px-4 py-5 transition-colors duration-300 md:px-6 md:py-10"
      style={{
        background:
          activeThemeObj.background?.gradient ||
          'linear-gradient(180deg, #EDE7FB 0%, #F7ECFE 60%, #DFF3E4 100%)',
      }}
    >
      <div
        data-theme-isolated="true"
        className="flex w-full max-w-[430px] flex-col gap-5 rounded-[2rem] bg-white/92 p-5 text-[#2B2349] shadow-[0_20px_50px_-14px_rgba(30,27,75,0.2)] backdrop-blur-sm md:max-w-[920px] md:gap-6 md:rounded-[2.5rem] md:bg-white md:p-8"
      >
        {/* Top Back Arrow + Step 3 of 3 Progress Bar */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            aria-label={isChangeMode ? 'Back to Profile' : 'Back to Pick Your Buddy'}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5DDF5] bg-white text-[#45315D] shadow-xs transition-transform active:scale-95"
          >
            <ArrowLeft className="h-4.5 w-4.5" strokeWidth={2.5} />
          </button>

          <div className="flex flex-1 flex-col items-center gap-1">
            <span className="font-[var(--font-display)] text-xs font-extrabold text-[#45315D] sm:text-sm">
              {isChangeMode ? 'Change theme' : 'Step 3 of 3'}
            </span>
            <div className="h-2.5 w-full max-w-[220px] overflow-hidden rounded-full bg-[#E6DFF4]">
              <div
                className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <span className="w-9 shrink-0" aria-hidden="true" />
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1 className="font-[var(--font-display)] text-[1.75rem] font-extrabold leading-tight text-[#2B2349] md:text-3xl">
            <span className="mr-1.5 text-[#FACC15]" aria-hidden="true">✨</span>
            My theme
            <span className="ml-1.5 text-[#FACC15]" aria-hidden="true">✨</span>
          </h1>
          <p className="mt-1 text-xs font-bold text-[#6E5C89] sm:text-sm">
            Pick how {playerName}&apos;s world and buddy look everywhere!
          </p>
        </div>

        {/* Responsive Body: 5 Cards (3 top + 2 bottom) | Live Scenery + Save CTA */}
        <div className="flex flex-col gap-5 md:grid md:grid-cols-12 md:items-stretch md:gap-7">
          {/* 5 Theme Cards: 3 top + 2 centered bottom */}
          <div
            role="radiogroup"
            aria-label="CodePuff visual themes"
            className="flex flex-col justify-center gap-3.5 md:col-span-7"
          >
            <div className="grid grid-cols-3 gap-3">
              {topRowThemes.map((item) => renderThemeCard(item))}
            </div>
            <div className="mx-auto grid w-[68%] grid-cols-2 gap-3 sm:w-[66%]">
              {bottomRowThemes.map((item) => renderThemeCard(item))}
            </div>
          </div>

          {/* Live Theme Scenery Preview + Chosen Character + Save Button */}
          <div className="flex flex-col justify-between gap-4 md:col-span-5">
            <div
              className="relative flex min-h-[210px] flex-col items-center justify-end overflow-hidden rounded-[1.75rem] border-2 border-[#E9E1F8] px-4 pt-5 pb-3 transition-colors duration-300 md:flex-1"
              style={{
                backgroundColor: activeThemeObj.pdf?.worldCardBg || '#BCE2FA',
              }}
            >
              <ThemeSceneGround themeId={selectedThemeId} showHills />

              <div className="relative z-10 mb-1 flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1 shadow-xs">
                <span className="text-sm">{activeThemeObj.emoji}</span>
                <span className="font-[var(--font-display)] text-xs font-extrabold text-[#2B2349]">
                  {activeThemeObj.name} Theme &bull; {activeBuddy.name}
                </span>
              </div>

              <div className="relative z-10 mt-1">
                <BuddyCharacter
                  buddyId={activeBuddyId}
                  mood="excited"
                  className="h-auto w-[124px] drop-shadow-[0_10px_14px_rgba(30,27,75,0.2)] md:w-[144px]"
                />
              </div>

              {isSpace && (
                <p className="relative z-10 mt-1 text-[11px] font-bold text-white/90">
                  Blast off with {activeBuddy.name}!
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={!selectedThemeId || isSaving}
              onClick={handleSaveAndContinue}
              className="min-h-[54px] w-full cursor-pointer rounded-full bg-[#EC4899] px-6 py-3.5 font-[var(--font-display)] text-lg font-extrabold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(236,72,153,0.55)] transition-transform hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
            >
              {isSaving
                ? 'SAVING...'
                : isChangeMode
                  ? 'SAVE THEME'
                  : 'SAVE & PLAY'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
