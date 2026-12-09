import React from 'react';
import { normalizeThemeId } from '../../themes/themesConfig';

/**
 * Shared scenic sky + landscape decorations for the 5 CodePuff themes
 * (Bunny, Hero, Unicorn, Space, Ocean) used on onboarding previews and Home.
 */
export default function ThemeSceneGround({
  themeId = 'bunny',
  showHills = true,
  showCastle = false,
  className = '',
}) {
  const id = normalizeThemeId(themeId) || 'bunny';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Top Sky / Celestial Layer */}
      {id === 'space' ? (
        <>
          <span className="absolute top-6 right-8 h-10 w-10 rounded-full bg-[#F59E0B] shadow-[0_0_20px_rgba(245,158,11,0.5)]" />
          <span className="absolute top-5 left-12 h-6 w-6 rounded-full border-2 border-[#C084FC]/60 bg-[#6366F1]/40" />
          <span className="absolute top-12 left-28 h-2 w-2 rounded-full bg-white/90" />
          <span className="absolute top-24 right-24 h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="absolute top-16 right-1/3 h-1.5 w-1.5 rounded-full bg-[#FDE047]" />
          <span className="absolute bottom-24 left-12 h-2 w-2 rounded-full bg-white/85" />
        </>
      ) : id === 'unicorn' ? (
        <>
          {/* Pastel Rainbow Arc */}
          <svg
            viewBox="0 0 400 160"
            fill="none"
            className="absolute top-2 left-1/2 w-[340px] -translate-x-1/2 opacity-55 md:w-[440px]"
          >
            <path d="M40 150 A160 120 0 0 1 360 150" stroke="#F472B6" strokeWidth="10" strokeLinecap="round" />
            <path d="M56 150 A144 106 0 0 1 344 150" stroke="#FACC15" strokeWidth="9" strokeLinecap="round" />
            <path d="M72 150 A128 92 0 0 1 328 150" stroke="#38BDF8" strokeWidth="9" strokeLinecap="round" />
          </svg>
          <div className="absolute top-6 left-8 h-5 w-16 rounded-full bg-white/85" />
          <div className="absolute top-12 right-10 h-6 w-20 rounded-full bg-white/85" />
        </>
      ) : id === 'ocean' ? (
        <>
          <span className="absolute top-6 right-10 h-6 w-6 rounded-full border-2 border-white/75 bg-white/25" />
          <span className="absolute top-14 right-20 h-3.5 w-3.5 rounded-full border border-white/75 bg-white/25" />
          <span className="absolute top-10 left-12 h-4.5 w-4.5 rounded-full border-2 border-white/75 bg-white/25" />
          <svg
            viewBox="0 0 400 60"
            fill="none"
            className="absolute right-0 bottom-0 left-0 w-full opacity-45"
            preserveAspectRatio="none"
          >
            <path
              d="M0 30 Q50 10 100 30 T200 30 T300 30 T400 30 L400 60 L0 60 Z"
              fill="#0EA5E9"
            />
          </svg>
        </>
      ) : id === 'hero' ? (
        <>
          {/* City Skyline Silhouette + White Clouds matching Hero screenshot */}
          <div className="absolute top-5 left-10 h-5 w-16 rounded-full bg-white/85" />
          <div className="absolute top-7 right-12 h-6 w-20 rounded-full bg-white/85" />
          <svg
            viewBox="0 0 420 130"
            fill="none"
            className="absolute right-0 bottom-8 left-0 w-full opacity-40"
            preserveAspectRatio="none"
          >
            <rect x="16" y="46" width="38" height="84" rx="5" fill="#93C5FD" />
            <rect x="24" y="58" width="8" height="10" rx="2" fill="#E0F2FE" />
            <rect x="38" y="58" width="8" height="10" rx="2" fill="#E0F2FE" />
            <rect x="62" y="28" width="44" height="102" rx="6" fill="#A5B4FC" />
            <rect x="72" y="42" width="9" height="10" rx="2" fill="#EEF2FF" />
            <rect x="88" y="42" width="9" height="10" rx="2" fill="#EEF2FF" />
            <rect x="114" y="54" width="34" height="76" rx="5" fill="#93C5FD" />
            <rect x="280" y="50" width="36" height="80" rx="5" fill="#A5B4FC" />
            <rect x="322" y="24" width="46" height="106" rx="6" fill="#93C5FD" />
            <rect x="332" y="38" width="9" height="11" rx="2" fill="#E0F2FE" />
            <rect x="348" y="38" width="9" height="11" rx="2" fill="#E0F2FE" />
            <rect x="374" y="48" width="32" height="82" rx="5" fill="#A5B4FC" />
          </svg>
        </>
      ) : (
        /* Bunny Pastel Clouds */
        <>
          <div className="absolute top-5 right-8 h-5 w-16 rounded-full bg-white/85" />
          <div className="absolute top-16 left-10 h-5 w-14 rounded-full bg-white/80" />
        </>
      )}

      {/* Optional Floating Waterfall & Pastel Castle Accent (Desktop Map / Landscape) */}
      {showCastle && (id === 'bunny' || id === 'hero' || id === 'unicorn') && (
        <svg
          viewBox="0 0 180 150"
          fill="none"
          className="absolute right-0 bottom-8 hidden h-auto w-[170px] opacity-85 md:block lg:w-[210px]"
        >
          {/* Floating Cliff & Waterfall */}
          <path d="M50 88 Q115 62 180 80 L180 150 L40 150 Z" fill="#C4B5FD" opacity="0.5" />
          <path d="M78 86 Q90 112 86 150 H112 Q114 112 104 86 Z" fill="#7DD3FC" opacity="0.7" />
          {/* Pastel Castle Silhouette */}
          <rect x="92" y="42" width="44" height="44" rx="4" fill="#F3E8FF" />
          <rect x="82" y="54" width="14" height="32" rx="3" fill="#E9D5FF" />
          <rect x="132" y="54" width="14" height="32" rx="3" fill="#E9D5FF" />
          <polygon points="80,54 89,36 98,54" fill={id === 'hero' ? '#EC4899' : '#A855F7'} />
          <polygon points="104,42 114,20 124,42" fill={id === 'hero' ? '#EC4899' : '#A855F7'} />
          <polygon points="130,54 139,36 148,54" fill={id === 'hero' ? '#EC4899' : '#A855F7'} />
          <line x1="114" y1="20" x2="114" y2="10" stroke="#EC4899" strokeWidth="2.5" />
          <polygon points="114,10 128,14 114,18" fill="#EC4899" />
        </svg>
      )}

      {/* Optional Soft Meadow / Ocean Floor */}
      {showHills && id !== 'ocean' && (
        <svg
          viewBox="0 0 420 90"
          fill="none"
          className="absolute right-0 bottom-0 left-0 h-20 w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44 Q110 8 230 38 T420 34 L420 90 L0 90 Z"
            fill={
              id === 'space'
                ? '#312E81'
                : id === 'unicorn'
                  ? '#D8B4FE'
                  : id === 'hero'
                    ? '#86EFAC'
                    : '#BBF7D0'
            }
            opacity={id === 'space' ? '0.65' : '0.85'}
          />
          <path
            d="M0 58 Q160 32 300 54 T420 48 L420 90 L0 90 Z"
            fill={
              id === 'space'
                ? '#1E1B4B'
                : id === 'unicorn'
                  ? '#C084FC'
                  : id === 'hero'
                    ? '#4ADE80'
                    : '#86EFAC'
            }
            opacity={id === 'space' ? '0.75' : '0.75'}
          />
        </svg>
      )}
    </div>
  );
}
