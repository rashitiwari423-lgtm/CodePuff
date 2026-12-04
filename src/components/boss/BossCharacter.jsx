import React from 'react';
import { PipArtwork } from '../home/PipCompanion';

function NullBugArtwork({ reaction }) {
  const isHit = reaction === 'hit';
  const isDefeated = reaction === 'defeated';

  return (
    <svg
      viewBox="0 0 220 205"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NullBug mischievous boss creature"
      className="h-auto w-[132px] drop-shadow-[0_14px_20px_rgba(24,10,48,0.55)] sm:w-[162px] xl:w-[186px]"
    >
      {/* Golden Mini Boss Crown matching Bug Kingdom reference */}
      <path
        d="M84 56L92 38L110 49L128 38L136 56Z"
        fill="#FFD66B"
        stroke="#45315D"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="110" cy="48" r="3" fill="#EC549D" />

      {/* Pastel Translucent Wings */}
      <ellipse
        cx="52"
        cy="96"
        rx="32"
        ry="18"
        transform="rotate(-24 52 96)"
        fill="#E5F2FF"
        fillOpacity="0.82"
        stroke="#45315D"
        strokeWidth="2.8"
      />
      <ellipse
        cx="168"
        cy="96"
        rx="32"
        ry="18"
        transform="rotate(24 168 96)"
        fill="#E5F2FF"
        fillOpacity="0.82"
        stroke="#45315D"
        strokeWidth="2.8"
      />

      {/* Clawed Feet & Side Arms */}
      <path d="M74 166L66 180M146 166L154 180" stroke="#2D1B4E" strokeWidth="7" strokeLinecap="round" />
      <path d="M62 126C48 134 45 144 50 150" stroke="#2D1B4E" strokeWidth="6" strokeLinecap="round" />
      <path d="M158 126C172 134 175 144 170 150" stroke="#2D1B4E" strokeWidth="6" strokeLinecap="round" />

      {/* Plump Violet Bug Body */}
      <ellipse cx="110" cy="116" rx="54" ry="52" fill="#5D378F" stroke="#2E1B4B" strokeWidth="3.2" />
      <ellipse cx="110" cy="106" rx="46" ry="40" fill="#7446B5" />

      {/* Glowing </> Emblem */}
      <text
        x="110"
        y="148"
        textAnchor="middle"
        fill="#F8F0FF"
        fontSize="20"
        fontWeight="800"
        fontFamily="monospace"
      >
        &lt;/&gt;
      </text>

      {/* Bouncy Antennae */}
      <path d="M88 66C80 42 68 34 60 36" stroke="#2E1B4B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="58" cy="36" r="7.5" fill="#C084FC" stroke="#2E1B4B" strokeWidth="2.4" />
      <path d="M132 66C140 42 152 34 160 36" stroke="#2E1B4B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="162" cy="36" r="7.5" fill="#C084FC" stroke="#2E1B4B" strokeWidth="2.4" />

      {/* Expressive Eyes */}
      {isHit || isDefeated ? (
        <>
          <path d="M86 92L98 102M98 92L86 102" stroke="#FFD66B" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M122 92L134 102M134 92L122 102" stroke="#FFD66B" strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M80 90C86 86 96 90 100 98C92 102 82 100 80 90Z" fill="#FFF8E2" stroke="#FF77B7" strokeWidth="2" />
          <path d="M140 90C134 86 124 90 120 98C128 102 138 100 140 90Z" fill="#FFF8E2" stroke="#FF77B7" strokeWidth="2" />
        </>
      )}

      <path d="M98 115C105 110 115 110 122 115" stroke="#FFC2DC" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Reusable battle fighter component supporting Pip and extensible boss themes.
 */
export default function BossCharacter({
  side = 'player', // 'player' | 'boss'
  bossId = 'nullbug',
  bossEmoji = '🐞',
  bossName = 'NullBug',
  reaction = 'idle', // 'idle' | 'attack' | 'hit' | 'celebrate' | 'defeated'
}) {
  const isPlayer = side === 'player';

  const motionClass =
    reaction === 'attack'
      ? isPlayer
        ? 'translate-x-5 -translate-y-1 scale-105'
        : '-translate-x-5 -translate-y-1 scale-105'
      : reaction === 'hit'
        ? isPlayer
          ? '-translate-x-3 -rotate-4 scale-95'
          : 'translate-x-3 rotate-6 scale-95'
        : reaction === 'celebrate'
          ? '-translate-y-2 scale-105'
          : reaction === 'defeated'
            ? 'translate-y-3 rotate-12 opacity-60'
            : 'animate-puff-float-slow';

  return (
    <div className={`relative flex flex-col items-center select-none transition-transform duration-300 ease-out ${motionClass}`}>
      {/* Fighter Sprite */}
      <div className="relative z-10">
        {isPlayer ? (
          <PipArtwork
            className="h-auto w-[134px] drop-shadow-[0_14px_20px_rgba(24,10,48,0.5)] sm:w-[164px] xl:w-[186px]"
            ariaLabel="Pip ready to cast debugging spells"
          />
        ) : bossId === 'nullbug' ? (
          <NullBugArtwork reaction={reaction} />
        ) : (
          <div
            aria-label={`${bossName} boss sprite`}
            className="flex h-[155px] w-[155px] items-center justify-center rounded-full border-3 border-[#C084FC] bg-[#4C2C7A]/90 text-6xl shadow-[0_0_24px_rgba(192,132,252,0.5)]"
          >
            {bossEmoji}
          </div>
        )}
      </div>

      {/* Luminous Arena Platform Beneath Character */}
      <div
        aria-hidden="true"
        className={`-mt-4 h-4 w-[138px] rounded-full border-2 sm:w-[166px] ${
          isPlayer
            ? 'border-[#FFD66B]/85 bg-gradient-to-r from-[#F9D976]/45 via-[#FF8EC4]/45 to-[#F9D976]/45 shadow-[0_0_16px_rgba(255,214,107,0.45)]'
            : 'border-[#E879F9]/80 bg-gradient-to-r from-[#A855F7]/45 via-[#EC4899]/45 to-[#A855F7]/45 shadow-[0_0_16px_rgba(232,121,249,0.5)]'
        }`}
      />
    </div>
  );
}
