import React from 'react';
import { Play, Sparkles, Star } from 'lucide-react';
import { getThemeById } from '../../themes/themesConfig';
import { ThemeArtById } from './ThemeArtwork';

/**
 * Compact Live Website Skin Preview shown on the Theme Selection screen.
 * Demonstrates how the selected theme transforms WonderPuff's background,
 * cards, buttons, decorative motifs, and accent colors — while keeping the
 * learning worlds (e.g. Math Valley) unchanged.
 */
export default function ThemeLivePreview({ themeId }) {
  const activeTheme = themeId ? getThemeById(themeId) : null;
  const displayTheme = activeTheme || getThemeById('bunny');
  const c = displayTheme.colors;

  return (
    <div
      data-theme-isolated="true"
      data-theme-scope={displayTheme.id}
      className="relative overflow-hidden rounded-[2rem] border-3 p-4 shadow-[0_14px_34px_-10px_rgba(69,49,93,0.22)] transition-all duration-300"
      style={{
        background: displayTheme.background.previewGradient,
        borderColor: c.cardBorder,
        color: c.text,
      }}
    >
      {/* Top Preview Label */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold"
          style={{
            backgroundColor: c.surface,
            borderColor: c.cardBorder,
            color: c.textSecondary,
          }}
        >
          <Sparkles className="h-3.5 w-3.5" style={{ color: c.primary }} />
          <span>
            {activeTheme
              ? `Live Preview: ${displayTheme.name} Style`
              : 'Live Website Preview'}
          </span>
        </div>

        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
          style={{
            backgroundColor: c.accentSoft,
            color: c.accentText,
          }}
        >
          {activeTheme ? `${displayTheme.emoji} Full Website Skin` : 'Tap a card!'}
        </span>
      </div>

      {/* Miniature WonderPuff Screen Frame */}
      <div
        className="relative overflow-hidden rounded-3xl border-2 p-3.5 transition-all duration-300"
        style={{
          background: displayTheme.background.gradient,
          borderColor: c.cardBorder,
        }}
      >
        {/* Decorative floating theme elements inside mini-preview */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -right-3 opacity-80"
        >
          <ThemeArtById themeId={displayTheme.id} className="h-20 w-24" />
        </div>

        {/* Mini Nav Pill Bar */}
        <div
          className="relative z-10 flex items-center justify-between gap-2 rounded-full border px-3 py-1.5 backdrop-blur-xs"
          style={{
            backgroundColor: c.headerBg,
            borderColor: c.headerBorder,
          }}
        >
          <span
            className="font-[var(--font-display)] text-xs font-extrabold"
            style={{ color: c.text }}
          >
            {displayTheme.emoji} Wonder<span style={{ color: c.primary }}>Puff</span>
          </span>

          <div className="flex items-center gap-1.5">
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-extrabold"
              style={{
                backgroundColor: c.accentSoft,
                color: c.accentText,
              }}
            >
              ⭐ 15
            </span>
            <span
              className="rounded-full border px-2 py-0.5 text-[10px] font-extrabold"
              style={{
                backgroundColor: c.surface,
                borderColor: c.cardBorder,
                color: c.textSecondary,
              }}
            >
              Lv. 1
            </span>
          </div>
        </div>

        {/* Mini Learning Card Preview (shows same Math Valley world under chosen skin) */}
        <div
          className="relative z-10 mt-3 rounded-2xl border-2 p-3 shadow-xs transition-all duration-300"
          style={{
            backgroundColor: c.card,
            borderColor: c.cardBorderStrong,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <p
                className="text-[10px] font-extrabold uppercase tracking-wider"
                style={{ color: c.textMuted }}
              >
                Your Adventure Look
              </p>
              <p
                className="font-[var(--font-display)] text-sm font-bold sm:text-base"
                style={{ color: c.text }}
              >
                🌸 Math Valley &bull; Level 1
              </p>
            </div>
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border"
              style={{
                backgroundColor: c.surfaceMuted,
                borderColor: c.cardBorder,
              }}
            >
              <Star className="h-4 w-4 fill-[#FFD66B] text-[#C8841B]" />
            </span>
          </div>

          {/* Mini Progress Bar */}
          <div
            className="mt-2.5 h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: c.surfaceMuted }}
          >
            <div
              className="h-full w-2/3 rounded-full transition-all duration-300"
              style={{
                background: `linear-gradient(90deg, ${c.progressFrom}, ${c.progressTo})`,
              }}
            />
          </div>

          {/* Mini Sample Buttons */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-white shadow-xs transition-all duration-300"
              style={{
                background: displayTheme.buttonStyle.gradient,
                borderColor: c.buttonBorder,
                boxShadow: `0 3px 0 ${c.buttonShadow}`,
              }}
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Play Level</span>
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-full border-2 px-3 py-1.5 font-[var(--font-display)] text-xs font-bold transition-all duration-300"
              style={{
                backgroundColor: c.secondaryBtnBg,
                borderColor: c.secondaryBtnBorder,
                color: c.secondaryBtnText,
              }}
            >
              <span>My Room</span>
            </div>
          </div>
        </div>
      </div>

      {/* Swatch Strip */}
      <div className="mt-3 flex items-center justify-between gap-2 px-1">
        <span className="text-[11px] font-extrabold" style={{ color: c.textSecondary }}>
          {activeTheme
            ? 'All worlds stay the same — only the skin changes!'
            : 'Pick any style card to preview your adventure!'}
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {displayTheme.decorations.swatchColors.map((hex, i) => (
            <span
              key={i}
              className="h-3.5 w-3.5 rounded-full border border-white/80 shadow-2xs"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
