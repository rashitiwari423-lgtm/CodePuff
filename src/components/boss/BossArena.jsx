import React from 'react';
import BossCharacter from './BossCharacter';
import BossHealthBar from './BossHealthBar';
import BossPhaseProgress from './BossPhaseProgress';
import { StarSparkleIcon } from '../common/GameIcon';

function ArenaCrystal({ className = '' }) {
  return (
    <svg viewBox="0 0 60 80" fill="none" className={className} aria-hidden="true">
      <polygon
        points="26,6 44,32 38,76 16,76 10,36"
        fill="#C084FC"
        fillOpacity="0.65"
        stroke="#F5D0FE"
        strokeWidth="2"
      />
      <polygon
        points="42,26 56,46 50,76 34,76"
        fill="#F472B6"
        fillOpacity="0.55"
        stroke="#FBCFE8"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function BossArena({
  boss,
  bossHp,
  hearts,
  maxHearts,
  currentPhaseIndex,
  completedPhases = [],
  defeated = false,
  battleEffect = 'idle', // 'idle' | 'pip-attack' | 'boss-attack' | 'pip-celebrate'
  statusBanner = '',
  spellBadge = '',
}) {
  const theme = boss.theme || {};
  const pipAttacking = battleEffect === 'pip-attack';
  const bossAttacking = battleEffect === 'boss-attack';
  const pipCelebrating = battleEffect === 'pip-celebrate';

  return (
    <section
      aria-label="Bug Boss Battle Arena"
      className={`relative flex h-full min-h-[470px] flex-col justify-between overflow-hidden rounded-[2rem] border-3 border-[#7A59B5]/80 bg-gradient-to-b ${
        theme.arenaBg || 'from-[#2A1948] via-[#3A2263] to-[#23143C]'
      } p-4 text-white shadow-[0_18px_42px_-10px_rgba(32,16,64,0.55)] sm:p-5 lg:min-h-[545px]`}
    >
      {/* Fantasy Cave Archway, Misty Glow, Twinkling Stars & Glowing Crystals */}
      <svg
        viewBox="0 0 680 500"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="caveGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor={theme.portalGlow || '#A855F7'} stopOpacity="0.34" />
            <stop offset="100%" stopColor="#1B1030" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="680" height="500" fill="url(#caveGlow)" />

        {/* Cave Rock Silhouette Walls */}
        <path d="M0 0 H185 C120 85 92 175 112 270 L0 330 Z" fill="#1E1136" opacity="0.72" />
        <path d="M680 0 H495 C560 85 588 175 568 270 L680 330 Z" fill="#1E1136" opacity="0.72" />

        {/* Cave Floor Plateau */}
        <path d="M0 355 Q340 315 680 355 L680 500 L0 500 Z" fill="#321F56" opacity="0.9" />
        <ellipse cx="340" cy="395" rx="220" ry="38" fill="#492F7A" opacity="0.55" />

        {/* Glowing </> Portal Arch Centered Behind Fighters */}
        <path
          d="M250 355 V205 C250 142 430 142 430 205 V355 Z"
          fill="#241542"
          stroke="#7C5BB8"
          strokeWidth="12"
        />
        <path
          d="M270 350 V212 C270 166 410 166 410 212 V350 Z"
          fill={theme.portalGlow || '#A855F7'}
          opacity="0.38"
        />
        <text
          x="340"
          y="258"
          textAnchor="middle"
          fill="#F9F2FF"
          fontSize="36"
          fontWeight="800"
          fontFamily="monospace"
          opacity="0.88"
        >
          &lt;/&gt;
        </text>
      </svg>

      {/* Glowing Cave Crystals */}
      <ArenaCrystal className="pointer-events-none absolute bottom-16 left-3 h-16 w-14 opacity-85" />
      <ArenaCrystal className="pointer-events-none absolute right-4 bottom-16 h-16 w-14 -scale-x-100 opacity-85" />

      {/* Subtle Ambient Stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <StarSparkleIcon className="animate-puff-twinkle absolute top-[20%] left-[16%] h-4 w-4 opacity-85" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-[22%] right-[16%] h-4 w-4 opacity-80"
          fill="#F5D0FE"
          stroke="#A855F7"
        />
      </div>

      {/* TOP: Arena Title + BOSS BATTLE Banner */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="rounded-full border border-[#8E6AD0] bg-[#241542]/85 px-3 py-0.5 text-[10px] font-extrabold tracking-widest uppercase text-[#E5D4FF]">
          {boss.badgeEmoji} {boss.arenaName || 'BUG KINGDOM'}
        </span>

        <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border-2 border-[#B388F5] bg-gradient-to-b from-[#4B2E80] to-[#341D5E] px-6 py-1 shadow-[0_8px_20px_rgba(20,8,45,0.45)]">
          <h1 className="font-[var(--font-display)] text-lg font-extrabold tracking-wide text-[#FFFDF9] sm:text-xl">
            {boss.title || 'BOSS BATTLE'}
          </h1>
          <span className="font-[var(--font-display)] text-sm font-bold text-[#FFD66B] sm:text-base">
            {boss.subtitle || `vs ${boss.name}`}
          </span>
        </div>

        {boss.tagline && (
          <p className="mt-1 text-xs font-bold text-[#DFCEFA]">
            {boss.tagline}
          </p>
        )}
      </div>

      {/* MIDDLE: Pip (Left) VS NullBug (Right) + Attack Spell Pill */}
      <div className="relative z-10 my-2 flex flex-1 flex-col items-center justify-end pb-1">
        {statusBanner && (
          <div className="mb-7 rounded-full border border-[#A684E2]/80 bg-[#23143C]/90 px-4 py-1 text-center font-[var(--font-display)] text-xs font-bold text-[#FFFDF9] shadow-sm">
            {statusBanner}
          </div>
        )}

        <div className="relative flex w-full max-w-[540px] items-end justify-between px-2 sm:px-6">
          <BossCharacter
            side="player"
            reaction={
              pipAttacking
                ? 'attack'
                : pipCelebrating
                  ? 'celebrate'
                  : bossAttacking
                    ? 'hit'
                    : 'idle'
            }
          />

          {/* Center VS Indicator */}
          <div className="mb-14 flex h-11 w-11 shrink-0 -rotate-6 items-center justify-center rounded-full border-2 border-[#FFFDF9] bg-gradient-to-b from-[#FF87B7] to-[#EC549D] font-[var(--font-display)] text-sm font-extrabold text-white shadow-[0_0_20px_rgba(236,84,157,0.7)] sm:mb-16">
            VS
          </div>

          <div className="relative">
            {/* Floating Spell Hit Popup (-3 HP) */}
            {spellBadge && (
              <div
                role="status"
                className="animate-puff-float-slow pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#FFD66B] bg-[#4C1D95]/95 px-3 py-1 text-center font-[var(--font-display)] text-xs font-extrabold text-[#FFE58F] shadow-[0_0_16px_rgba(255,214,107,0.65)]"
              >
                {spellBadge}
              </div>
            )}

            <BossCharacter
              side="boss"
              bossId={boss.id}
              bossEmoji={boss.badgeEmoji}
              bossName={boss.name}
              reaction={
                defeated
                  ? 'defeated'
                  : pipAttacking
                    ? 'hit'
                    : bossAttacking
                      ? 'attack'
                      : 'idle'
              }
            />
          </div>
        </div>
      </div>

      {/* BOTTOM HUD: Dual HP Bars Directly Below Characters + Phase Stepper */}
      <div className="relative z-10 space-y-2.5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4">
          <BossHealthBar variant="player" name="Pip" hp={hearts} maxHp={maxHearts} />
          <BossHealthBar variant="boss" name={boss.name} hp={bossHp} maxHp={boss.maxHp} />
        </div>

        <BossPhaseProgress
          totalPhases={boss.phases.length}
          currentPhase={currentPhaseIndex + 1}
          completedPhases={completedPhases}
          defeated={defeated}
        />
      </div>
    </section>
  );
}
