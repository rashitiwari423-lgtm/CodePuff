import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';
import { getThemeById, isValidThemeId } from '../themes/themesConfig';
import { PipArtwork } from '../components/home/PipCompanion';
import BrandLogo from '../components/common/BrandLogo';
import { ThemeArtById } from '../components/themes/ThemeArtwork';
import ThemeLivePreview from '../components/themes/ThemeLivePreview';
import ThemeBackdrop from '../components/themes/ThemeBackdrop';

export default function ThemeSelectionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isChangeMode = searchParams.get('change') === '1';

  const { profile, authLoading } = useAuth();
  const { themes, hasSavedTheme, selectAndSaveTheme } = useTheme();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [selectedThemeId, setSelectedThemeId] = useState(() =>
    isChangeMode && isValidThemeId(profile?.theme) ? profile.theme : null
  );
  const [selectionBounceKey, setSelectionBounceKey] = useState(0);
  const [pipHopKey, setPipHopKey] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  // If entering Change Mode after profile hydrates, pre-fill current theme
  useEffect(() => {
    if (isChangeMode && !selectedThemeId && isValidThemeId(profile?.theme)) {
      setSelectedThemeId(profile.theme);
    }
  }, [isChangeMode, profile?.theme, selectedThemeId]);

  // Do not show theme selection again automatically if user already has a saved theme
  if (!authLoading && hasSavedTheme && !isChangeMode) {
    return <Navigate to="/" replace />;
  }

  const activePreviewTheme = selectedThemeId
    ? getThemeById(selectedThemeId)
    : null;

  const handleSelectCard = (themeId) => {
    playSound('click');
    setSelectedThemeId(themeId);
    setSelectionBounceKey((k) => k + 1);
    setPipHopKey((k) => k + 1);
  };

  const handleConfirm = async () => {
    if (!selectedThemeId || isSaving) return;
    setIsSaving(true);
    try {
      await selectAndSaveTheme(selectedThemeId);
      playSound('correct');
      const chosen = getThemeById(selectedThemeId);
      showToast({
        type: 'success',
        message: `${chosen.emoji} ${chosen.name} style is ready!`,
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

  const pipSpeech = selectedThemeId
    ? 'Yay! This looks awesome!'
    : 'Pick your favourite style!';

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden transition-colors duration-300"
      style={{
        background: activePreviewTheme
          ? activePreviewTheme.background.gradient
          : 'linear-gradient(180deg, #FDF0F8 0%, #F7ECFC 55%, #EFF6FF 100%)',
        color: activePreviewTheme ? activePreviewTheme.colors.text : '#45315D',
      }}
    >
      {/* Subtle Live Theme Backdrop Atmosphere */}
      <ThemeBackdrop
        variant="page"
        overrideThemeId={selectedThemeId || 'bunny'}
      />

      {/* Minimal Top Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1320px] items-center justify-between gap-3 px-4 pt-4 sm:px-6">
        <div
          data-theme-isolated="true"
          className="rounded-full border border-[#E5DAFA] bg-[#FFFDF9]/90 px-3 py-1 shadow-xs backdrop-blur-xs"
        >
          <BrandLogo compact />
        </div>

        {isChangeMode && (
          <button
            type="button"
            data-theme-isolated="true"
            onClick={() => navigate('/profile')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E5DAFA] bg-[#FFFDF9]/92 px-4 py-1.5 font-[var(--font-display)] text-sm font-bold text-[#5B3E82] shadow-xs transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Profile</span>
          </button>
        )}
      </header>

      <main className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center gap-6 px-4 py-5 sm:px-6 lg:py-6">
        {/* Top Hero Row: Title + Pip Companion */}
        <div
          data-theme-isolated="true"
          className="flex flex-col items-center justify-between gap-4 rounded-[2rem] border-2 border-white/75 bg-white/85 px-5 py-4 shadow-[0_12px_30px_-8px_rgba(69,49,93,0.16)] backdrop-blur-md md:flex-row md:px-8"
        >
          <div className="text-center md:text-left">
            <div
              data-theme-isolated="true"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-3.5 py-1 text-xs font-extrabold text-[#B82D6F]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Website Skin</span>
            </div>

            <h1
              className="mt-2 font-[var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem]"
              style={{
                color: activePreviewTheme?.isDark ? '#1E1B4B' : '#45315D',
              }}
            >
              Choose Your Style! ✨
            </h1>
            <p
              className="mt-1 font-[var(--font-display)] text-base font-bold sm:text-lg"
              style={{
                color: activePreviewTheme?.isDark ? '#4338CA' : '#6D4D9A',
              }}
            >
              How should your WonderPuff look?
            </p>
          </div>

          {/* Existing Pip Character with Speech Bubble & Reaction Animation */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              key={`speech-${pipHopKey}`}
              className="animate-puff-item-pop relative max-w-[210px] rounded-2xl border-2 border-[#E3D1FA] bg-[#FFFDF9] px-4 py-2.5 text-center shadow-sm"
            >
              <p className="font-[var(--font-display)] text-sm font-extrabold text-[#45315D] sm:text-base">
                {pipSpeech}
              </p>
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border-t-2 border-r-2 border-[#E3D1FA] bg-[#FFFDF9]"
              />
            </div>

            <div className="relative shrink-0">
              {selectedThemeId && (
                <span
                  key={`pip-sparkle-${pipHopKey}`}
                  aria-hidden="true"
                  className="animate-puff-sparkle-pop pointer-events-none absolute -top-2 -right-1 z-20 text-xl"
                >
                  ✨
                </span>
              )}
              <div
                key={`pip-hop-${pipHopKey}`}
                className={
                  selectedThemeId ? 'animate-puff-pip-hop' : 'animate-puff-float-slow'
                }
              >
                <PipArtwork
                  className="h-auto w-[112px] drop-shadow-[0_10px_14px_rgba(69,49,93,0.18)] sm:w-[132px]"
                  ariaLabel="Pip cheering for your style choice"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid: 5 Collectible Style Cards + Live Preview */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
          {/* 5 Collectible Theme Cards (Responsive: 1 col mobile, 2 col tablet, 5 cards grid desktop) */}
          <div className="xl:col-span-8">
            <div
              role="radiogroup"
              aria-label="WonderPuff visual themes"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {themes.map((item) => {
                const isSelected = item.id === selectedThemeId;
                const c = item.colors;

                return (
                  <button
                    key={
                      isSelected
                        ? `${item.id}-selected-${selectionBounceKey}`
                        : item.id
                    }
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    data-theme-isolated="true"
                    onClick={() => handleSelectCard(item.id)}
                    className={`group relative flex min-h-[215px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] border-3 p-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-4 ${
                      isSelected
                        ? 'animate-theme-card-bounce z-10 scale-[1.03]'
                        : 'hover:-translate-y-1 hover:shadow-lg'
                    }`}
                    style={{
                      background: item.cardStyle.previewBg,
                      borderColor: isSelected
                        ? item.cardStyle.selectedRing
                        : item.cardStyle.borderColor,
                      boxShadow: isSelected
                        ? `0 0 0 4px ${c.glowRgba}, 0 18px 34px -8px ${c.glowRgba}`
                        : '0 10px 24px -8px rgba(69, 49, 93, 0.16)',
                      color: c.text,
                    }}
                  >
                    {/* Subtle Sparkle Pop when Selected */}
                    {isSelected && (
                      <>
                        <span
                          aria-hidden="true"
                          className="animate-puff-sparkle-pop pointer-events-none absolute top-3 left-3 z-20 text-lg"
                        >
                          ✨
                        </span>
                        <span
                          aria-hidden="true"
                          className="animate-puff-sparkle-pop pointer-events-none absolute right-11 bottom-14 z-20 text-base"
                        >
                          ⭐
                        </span>
                      </>
                    )}

                    {/* Selected Checkmark Badge */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-white shadow-md"
                        style={{ backgroundColor: item.cardStyle.selectedRing }}
                      >
                        <Check className="h-4.5 w-4.5" strokeWidth={3.2} />
                      </span>
                    )}

                    {/* Large Collectible Illustration */}
                    <div className="relative flex h-[110px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/50 bg-white/35 p-2 backdrop-blur-2xs">
                      <ThemeArtById
                        themeId={item.id}
                        className="h-24 w-32 transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>

                    {/* Theme Name + Short Line + Swatches */}
                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xl leading-none" aria-hidden="true">
                            {item.emoji}
                          </span>
                          <h2
                            className="font-[var(--font-display)] text-xl font-extrabold tracking-tight"
                            style={{ color: c.text }}
                          >
                            {item.name}
                          </h2>
                        </div>
                        <p
                          className="mt-0.5 text-sm font-bold"
                          style={{ color: c.textSecondary }}
                        >
                          {item.shortLine}
                        </p>
                      </div>

                      {/* Mini Skin Palette Dots */}
                      <div className="flex shrink-0 items-center gap-1 pb-1" aria-hidden="true">
                        {item.decorations.swatchColors.slice(0, 3).map((hex, i) => (
                          <span
                            key={i}
                            className="h-3 w-3 rounded-full border border-white/80 shadow-2xs"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Bottom Style Indicator Pill */}
                    <div className="mt-2.5 flex items-center justify-between">
                      <span
                        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                        style={{
                          backgroundColor: item.cardStyle.badgeBg,
                          color: item.cardStyle.badgeText,
                        }}
                      >
                        {isSelected ? '✓ Selected Style' : 'Website Look'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right / Bottom: Live Website Skin Preview + Let's Go! CTA */}
          <div className="flex flex-col gap-4 xl:col-span-4">
            <ThemeLivePreview themeId={selectedThemeId} />

            {/* Large Primary Action Button: Disabled until a theme is selected */}
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                disabled={!selectedThemeId || isSaving}
                onClick={handleConfirm}
                data-theme-isolated="true"
                className={`flex min-h-[58px] w-full items-center justify-center gap-2 rounded-full border-2 px-8 py-4 font-[var(--font-display)] text-xl font-extrabold tracking-wide text-white transition-all duration-200 select-none ${
                  selectedThemeId && !isSaving
                    ? 'cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5'
                    : 'cursor-not-allowed opacity-50'
                }`}
                style={
                  activePreviewTheme
                    ? {
                        background: activePreviewTheme.buttonStyle.gradient,
                        borderColor: activePreviewTheme.buttonStyle.borderColor,
                        boxShadow: `0 6px 0 ${activePreviewTheme.buttonStyle.shadowColor}, 0 14px 26px -4px ${activePreviewTheme.colors.glowRgba}`,
                      }
                    : {
                        background: '#CBD5E1',
                        borderColor: '#E2E8F0',
                        boxShadow: '0 4px 0 #94A3B8',
                      }
                }
              >
                <span>
                  {isSaving
                    ? 'Saving Style...'
                    : isChangeMode
                      ? 'Save Style ✨'
                      : "Let's Go! ✨"}
                </span>
              </button>

              {!selectedThemeId && (
                <p
                  className="text-center text-xs font-extrabold"
                  style={{
                    color: activePreviewTheme?.isDark ? '#E0E7FF' : '#5B3E82',
                  }}
                >
                  Tap one of the 5 styles to unlock!
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
