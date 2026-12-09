import React from 'react';
import { Check, Lock, Sparkles, Star } from 'lucide-react';

export const WORLD_THEMES = {
  1: {
    name: 'Math Valley',
    pageBg: 'from-[#FDE7F4] via-[#F4ECFE] to-[#E6F8EE]',
    skyTop: '#FCE4F2',
    skyBottom: '#ECE6FE',
    hillFar: '#D8CEF6',
    hillMid: '#BEE5A8',
    hillFront: '#9ED68E',
    hillAccent: '#CEF1B9',
    pathOuter: '#FFFDF8',
    pathInner: '#FAD9BE',
    pathGlow: 'rgba(236, 84, 157, 0.25)',
    water: '#A8E2FA',
    waterFoam: '#E4F7FF',
    foliageMain: '#FF9FCE',
    foliageLight: '#FFC9E4',
    portalRune: '123',
    portalGlow: '#C084FC',
    badgeClass: 'border-[#F4B3D1] bg-[#FFE3F0] text-[#B82D6F]',
    cardBorder: 'border-[#F2BDD8]',
    progressBar: 'from-[#FF7CB9] to-[#EC549D]',
    accentHex: '#EC549D',
  },
  2: {
    name: 'Word Woods',
    pageBg: 'from-[#E2F3FF] via-[#EAF0FF] to-[#DFF7F0]',
    skyTop: '#DBF0FF',
    skyBottom: '#EAEBFF',
    hillFar: '#C7DAFA',
    hillMid: '#9FDCD6',
    hillFront: '#84CCC5',
    hillAccent: '#BEECE7',
    pathOuter: '#FFFDF9',
    pathInner: '#BFE4FF',
    pathGlow: 'rgba(59, 130, 246, 0.22)',
    water: '#7CCDF8',
    waterFoam: '#DFF5FF',
    foliageMain: '#84D9C7',
    foliageLight: '#BCEEE3',
    portalRune: 'ABC',
    portalGlow: '#60A5FA',
    badgeClass: 'border-[#A8D5FA] bg-[#E6F4FF] text-[#225C9C]',
    cardBorder: 'border-[#B6D9FA]',
    progressBar: 'from-[#60B4FF] to-[#3B82F6]',
    accentHex: '#3B82F6',
  },
  3: {
    name: 'Wonder World',
    pageBg: 'from-[#ECE6FF] via-[#EBF5FF] to-[#E0F5E8]',
    skyTop: '#EAE3FF',
    skyBottom: '#E3F3EE',
    hillFar: '#C7C9F2',
    hillMid: '#9ED5AE',
    hillFront: '#82C295',
    hillAccent: '#BFE8CA',
    pathOuter: '#FFFDF9',
    pathInner: '#CDECD5',
    pathGlow: 'rgba(34, 155, 97, 0.22)',
    water: '#93D6F2',
    waterFoam: '#E2F5FD',
    foliageMain: '#9783E8',
    foliageLight: '#C5B8FA',
    portalRune: '🌱',
    portalGlow: '#34D399',
    badgeClass: 'border-[#9AE0B7] bg-[#E8FAEF] text-[#1E7545]',
    cardBorder: 'border-[#B8E5C8]',
    progressBar: 'from-[#4CD38E] to-[#279E61]',
    accentHex: '#279E61',
  },
  4: {
    name: 'Puzzle Island',
    pageBg: 'from-[#F9E7FF] via-[#EFE6FF] to-[#FFF2DF]',
    skyTop: '#F9E3FF',
    skyBottom: '#FFF0DF',
    hillFar: '#D8C5F8',
    hillMid: '#C3AFE8',
    hillFront: '#AE97DB',
    hillAccent: '#DCD0F7',
    pathOuter: '#FFFDF9',
    pathInner: '#FCE1B6',
    pathGlow: 'rgba(139, 92, 246, 0.25)',
    water: '#A4CCF8',
    waterFoam: '#EBF5FF',
    foliageMain: '#F6B8D6',
    foliageLight: '#FFDCEB',
    portalRune: '🧩',
    portalGlow: '#A855F7',
    badgeClass: 'border-[#D5B6FB] bg-[#F3E9FF] text-[#6636A8]',
    cardBorder: 'border-[#D9C0FB]',
    progressBar: 'from-[#A57DF8] to-[#7C4CE8]',
    accentHex: '#7C4CE8',
  },
  5: {
    name: 'Creative Corner',
    pageBg: 'from-[#E9D9FF] via-[#E2D6F9] to-[#EDE2FC]',
    skyTop: '#E5D3FF',
    skyBottom: '#EFE2FF',
    hillFar: '#BDA3E8',
    hillMid: '#A688DB',
    hillFront: '#8F6EC9',
    hillAccent: '#C5AFE8',
    pathOuter: '#FFFDF9',
    pathInner: '#E7C1F8',
    pathGlow: 'rgba(168, 85, 247, 0.28)',
    water: '#B49CF2',
    waterFoam: '#EFE7FF',
    foliageMain: '#C78BFF',
    foliageLight: '#E3BFFF',
    portalRune: '🎨',
    portalGlow: '#D946EF',
    badgeClass: 'border-[#D5AEFA] bg-[#F2E5FF] text-[#6A2CA8]',
    cardBorder: 'border-[#CFAFF8]',
    progressBar: 'from-[#C165F6] to-[#9333EA]',
    accentHex: '#9333EA',
  },
};

const NODE_COORDS = [
  { xPct: 15, yPct: 43 },
  { xPct: 31, yPct: 37 },
  { xPct: 46, yPct: 54 },
  { xPct: 64, yPct: 67 },
  { xPct: 82, yPct: 58 },
];

function getPipDialogue(world, currentLevel, completedCount) {
  if (completedCount >= world.totalLevels) {
    return `Amazing! ${world.name} is complete! 🎉`;
  }
  if (completedCount > 0) {
    return `Great job! Let's complete Level ${currentLevel.id}! ⭐`;
  }
  return `Let's start Level ${currentLevel.id}! ${world.emoji}`;
}

function PipPathCompanion({ world, currentLevel, completedCount }) {
  const message = getPipDialogue(world, currentLevel, completedCount);

  return (
    <div className="pointer-events-none relative flex items-end gap-1.5 select-none">
      {/* Pip Bunny with Explorer Goggles, Cape & Laptop */}
      <div className="animate-puff-float-slow shrink-0">
        <svg
          viewBox="0 0 185 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-[112px] drop-shadow-[0_10px_14px_rgba(69,49,93,0.2)] sm:w-[128px] xl:w-[144px]"
          aria-label="Pip companion cheering you on"
        >
          <ellipse cx="96" cy="168" rx="48" ry="8" fill="#45315D" opacity="0.18" />

          {/* Flowing Starry Lavender Cape */}
          <path
            d="M66 105C40 112 22 126 17 139C35 144 54 142 69 131Z"
            fill="#8E6AE6"
            stroke="#45315D"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="126" r="2.6" fill="#FFE07D" />
          <circle cx="32" cy="133" r="1.9" fill="#FFE07D" />

          {/* Ears */}
          <path
            d="M73 63C62 32 66 13 79 12C90 11 94 31 90 60"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />
          <path d="M76 55C69 34 71 20 79 19C85 19 88 33 84 54" fill="#FFC2DC" />
          <path
            d="M108 60C114 30 127 13 137 17C146 21 141 42 123 67"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />
          <path d="M112 55C118 35 127 23 132 25C137 27 134 42 120 60" fill="#FFC2DC" />

          {/* Round Body & Feet */}
          <path
            d="M62 136C60 112 75 99 95 99C115 99 130 112 128 136C126 154 114 163 95 163C76 163 64 154 62 136Z"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />
          <ellipse cx="81" cy="162" rx="12" ry="6.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.6" />
          <ellipse cx="111" cy="162" rx="12" ry="6.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.6" />

          {/* Purple Starry Scarf */}
          <path
            d="M66 105C78 114 110 114 122 104C123 111 118 118 109 121C94 125 77 124 67 116C64 113 63 108 66 105Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="2.6"
          />
          <circle cx="95" cy="119" r="5.5" fill="#FFD66B" stroke="#45315D" strokeWidth="2" />

          {/* Round Head & Cheeks */}
          <ellipse cx="95" cy="79" rx="34" ry="29" fill="#FFF9F6" stroke="#45315D" strokeWidth="3" />
          <ellipse cx="73" cy="85" rx="6" ry="3.8" fill="#FFB3D1" opacity="0.88" />
          <ellipse cx="117" cy="85" rx="6" ry="3.8" fill="#FFB3D1" opacity="0.88" />
          <circle cx="82" cy="78" r="3.4" fill="#45315D" />
          <circle cx="108" cy="78" r="3.4" fill="#45315D" />
          <circle cx="81" cy="76.8" r="1.2" fill="#FFFFFF" />
          <circle cx="107" cy="76.8" r="1.2" fill="#FFFFFF" />
          <ellipse cx="95" cy="84" rx="2.6" ry="1.8" fill="#F472B6" />
          <path d="M90 88C91.5 91.2 93.5 91.2 95 88.6C96.5 91.2 98.5 91.2 100 88" stroke="#45315D" strokeWidth="2.2" strokeLinecap="round" />

          {/* Goggles */}
          <path d="M64 65C76 59 114 59 126 66" stroke="#7A5648" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="81" cy="59" r="10" fill="#E8B87D" stroke="#45315D" strokeWidth="2.4" />
          <circle cx="81" cy="59" r="6.6" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.8" />
          <circle cx="109" cy="59" r="10" fill="#E8B87D" stroke="#45315D" strokeWidth="2.4" />
          <circle cx="109" cy="59" r="6.6" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.8" />

          {/* Cute Purple </> Laptop held by Pip */}
          <g transform="translate(108, 118)">
            <rect x="0" y="4" width="44" height="30" rx="5" fill="#9A7CEB" stroke="#45315D" strokeWidth="2.6" />
            <text
              x="22"
              y="24"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="800"
              fontFamily="Fredoka, sans-serif"
            >
              {'</>'}
            </text>
          </g>
        </svg>
      </div>

      {/* Small Reactive Speech Bubble */}
      <div className="relative mb-12 max-w-[205px] rounded-2xl border-2 border-[#E3D1FA] bg-[#FFFDF9]/96 px-3.5 py-2.5 shadow-[0_10px_22px_-6px_rgba(91,62,130,0.22)] sm:mb-14">
        <span className="mb-0.5 inline-block rounded-full bg-[#F3E8FF] px-2 py-0.5 text-[10px] font-extrabold text-[#7A54B8]">
          Pip
        </span>
        <p className="font-[var(--font-display)] text-xs font-bold leading-snug text-[#45315D] sm:text-[13px]">
          {message}
        </p>
        <span
          aria-hidden="true"
          className="absolute bottom-3 -left-2 h-3.5 w-3.5 rotate-45 border-b-2 border-l-2 border-[#E3D1FA] bg-[#FFFDF9]"
        />
      </div>
    </div>
  );
}

export default function WorldPathStage({
  world,
  levels,
  selectedLevelId,
  onSelectLevel,
  onHoverLevel,
  currentLevel,
  completedCount,
}) {
  const theme = WORLD_THEMES[world.number] || WORLD_THEMES[1];

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border-3 ${theme.cardBorder} bg-[#FFFDF9]/90 shadow-[0_18px_42px_-12px_rgba(69,49,93,0.25)]`}
    >
      {/* Desktop & Tablet Winding Fantasy World Canvas */}
      <div
        data-theme-isolated="true"
        className="relative hidden min-h-[470px] w-full sm:block lg:min-h-[535px]"
      >
        {/* Illustrated Dynamic World Environment SVG */}
        <svg
          viewBox="0 0 920 520"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`sky-${world.number}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.skyTop} />
              <stop offset="100%" stopColor={theme.skyBottom} />
            </linearGradient>
            <linearGradient id={`portal-${world.number}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="100%" stopColor={theme.portalGlow} stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Soft Pastel Sky */}
          <rect width="920" height="520" fill={`url(#sky-${world.number})`} />

          {/* Fluffy Clouds */}
          <ellipse cx="170" cy="80" rx="75" ry="28" fill="#FFFFFF" opacity="0.72" />
          <ellipse cx="225" cy="78" rx="48" ry="22" fill="#FFFFFF" opacity="0.72" />
          <ellipse cx="520" cy="68" rx="85" ry="26" fill="#FFFFFF" opacity="0.65" />
          <ellipse cx="770" cy="95" rx="68" ry="24" fill="#FFFFFF" opacity="0.68" />

          {/* Distant Silky Fantasy Spire / Hills */}
          <path
            d="M0 240 Q180 180 390 230 T780 215 L920 230 L920 520 L0 520 Z"
            fill={theme.hillFar}
            opacity="0.7"
          />
          {world.number === 4 || world.number === 1 ? (
            <g transform="translate(360, 108)" opacity="0.45">
              <rect x="28" y="42" width="44" height="54" fill="#B59FE2" />
              <polygon points="24,42 50,12 76,42" fill="#E39EC9" />
              <rect x="6" y="58" width="22" height="38" fill="#B59FE2" />
              <polygon points="3,58 17,34 31,58" fill="#C4B0EE" />
              <rect x="72" y="54" width="24" height="42" fill="#B59FE2" />
              <polygon points="69,54 84,30 99,54" fill="#C4B0EE" />
            </g>
          ) : null}

          {/* Mid Rolling Meadow / Landscape */}
          <path
            d="M0 285 Q210 215 470 295 T920 265 L920 520 L0 520 Z"
            fill={theme.hillMid}
          />
          <path
            d="M0 375 Q240 315 510 385 T920 355 L920 520 L0 520 Z"
            fill={theme.hillFront}
          />
          <path
            d="M0 445 Q280 410 560 452 T920 432 L920 520 L0 520 Z"
            fill={theme.hillAccent}
          />

          {/* Shimmering Stream / Lake + Waterfall + Bridge */}
          <path
            d="M520 392 C580 382 650 382 715 415 L775 520 L465 520 Z"
            fill={theme.water}
            opacity="0.92"
          />
          <path
            d="M565 408 C605 402 645 408 672 428"
            stroke={theme.waterFoam}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M578 446 C618 440 658 448 688 468"
            stroke={theme.waterFoam}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Cozy Wooden Garden Bridge across the stream */}
          <g transform="translate(536, 386)">
            <path
              d="M8 38 Q48 16 92 38"
              stroke="#B88B68"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M12 22 Q48 4 88 22"
              stroke="#8F6344"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <line x1="20" y1="20" x2="20" y2="33" stroke="#8F6344" strokeWidth="4" strokeLinecap="round" />
            <line x1="50" y1="14" x2="50" y2="27" stroke="#8F6344" strokeWidth="4" strokeLinecap="round" />
            <line x1="80" y1="20" x2="80" y2="33" stroke="#8F6344" strokeWidth="4" strokeLinecap="round" />
          </g>

          {/* Left Hero Tree / Foliage */}
          <g transform="translate(8, 128)">
            <path
              d="M72 190 C78 145 78 115 98 86"
              stroke="#8D6857"
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="88" cy="70" r="54" fill={theme.foliageMain} opacity="0.92" />
            <circle cx="52" cy="86" r="42" fill={theme.foliageLight} opacity="0.95" />
            <circle cx="122" cy="88" r="44" fill={theme.foliageLight} opacity="0.9" />
            <circle cx="92" cy="44" r="38" fill={theme.foliageMain} opacity="0.95" />
          </g>

          {/* Right Accent Blossom / Forest Tree */}
          <g transform="translate(530, 175)">
            <path d="M55 95 L55 52" stroke="#8D6857" strokeWidth="9" strokeLinecap="round" />
            <circle cx="55" cy="40" r="32" fill={theme.foliageMain} opacity="0.88" />
            <circle cx="36" cy="50" r="22" fill={theme.foliageLight} opacity="0.9" />
            <circle cx="74" cy="48" r="22" fill={theme.foliageLight} opacity="0.9" />
          </g>

          {/* World End Glowing Stone Code Portal behind Node 5 */}
          <g transform="translate(696, 128)">
            <path
              d="M12 138 V68 C12 24 108 24 108 68 V138 Z"
              fill="#D9CCE8"
              stroke="#7A6298"
              strokeWidth="4"
            />
            <path
              d="M28 134 V72 C28 42 92 42 92 72 V134 Z"
              fill={`url(#portal-${world.number})`}
            />
            <text
              x="60"
              y="98"
              textAnchor="middle"
              fill="#5B3E82"
              fontSize="24"
              fontWeight="800"
              fontFamily="Fredoka, sans-serif"
            >
              {theme.portalRune}
            </text>
          </g>

          {/* Decorative Crystals / Wildflowers */}
          {world.number === 5 && (
            <g>
              <polygon points="270,415 282,382 296,415" fill="#D5A6FF" stroke="#6B4A99" strokeWidth="2" />
              <polygon points="790,440 806,396 822,440" fill="#C288FF" stroke="#6B4A99" strokeWidth="2" />
            </g>
          )}
          <circle cx="350" cy="442" r="5" fill="#FF9FCE" />
          <circle cx="366" cy="452" r="4" fill="#FFE07D" />
          <circle cx="798" cy="462" r="5" fill="#FF9FCE" />
          <circle cx="818" cy="448" r="4.5" fill="#FFFFFF" />

          {/* Winding Trail Path connecting 1 -> 2 -> 3 -> 4 -> 5 */}
          <path
            d="M 138 224 C 204 196, 234 192, 285 192 C 350 192, 372 268, 424 282 C 490 302, 526 355, 588 348 C 658 340, 700 315, 754 302"
            stroke={theme.pathOuter}
            strokeWidth="26"
            strokeLinecap="round"
            fill="none"
            opacity="0.94"
          />
          <path
            d="M 138 224 C 204 196, 234 192, 285 192 C 350 192, 372 268, 424 282 C 490 302, 526 355, 588 348 C 658 340, 700 315, 754 302"
            stroke={theme.pathInner}
            strokeWidth="13"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* 5 Interactive Level Pedestal Nodes along the Winding Path */}
        {levels.map((lvl, idx) => {
          const coord = NODE_COORDS[idx] || NODE_COORDS[0];
          const isSelected = lvl.id === selectedLevelId;
          const isCompleted = lvl.state === 'completed';
          const isCurrent = lvl.state === 'current';
          const isLocked = lvl.state === 'locked';

          return (
            <div
              key={lvl.id}
              style={{ left: `${coord.xPct}%`, top: `${coord.yPct}%` }}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                onClick={() => onSelectLevel(lvl.id)}
                onMouseEnter={() => onHoverLevel?.(lvl.id)}
                onFocus={() => onHoverLevel?.(lvl.id)}
                aria-pressed={isSelected}
                aria-label={`Level ${lvl.id}: ${lvl.title} (${lvl.state})`}
                className={`group relative flex cursor-pointer flex-col items-center transition-transform duration-150 focus:outline-none ${
                  isCurrent ? 'animate-puff-float-slow' : ''
                } ${isSelected ? 'scale-108' : 'hover:scale-105'}`}
              >
                {/* Floating CURRENT Pill */}
                {isCurrent && (
                  <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#EC549D] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white shadow-sm">
                    <Sparkles className="h-2.5 w-2.5" />
                    CURRENT
                  </span>
                )}

                {/* 3D Stone Pedestal Button */}
                <div className="relative">
                  {/* Selection / Current Glow Halo */}
                  {(isCurrent || isSelected) && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-2.5 rounded-full blur-xs ${
                        isCurrent
                          ? 'bg-[#EC549D]/38'
                          : 'bg-[#7C4CE8]/28'
                      }`}
                    />
                  )}

                  {/* Lower Pedestal Base Rim */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-2 mx-auto h-5 w-[72px] rounded-full border-2 ${
                      isLocked
                        ? 'border-[#C6B6E0] bg-[#D9CEE9]'
                        : isCurrent
                          ? 'border-[#F7B6D7] bg-[#FDE4F0]'
                          : 'border-[#D7C6F0] bg-[#EAE0F8]'
                    }`}
                  />

                  {/* Pedestal Top Disc */}
                  <span
                    className={`relative flex h-[66px] w-[66px] items-center justify-center rounded-full border-3 font-[var(--font-display)] text-2xl font-extrabold shadow-md transition-all md:h-[74px] md:w-[74px] ${
                      isCurrent
                        ? 'border-white bg-gradient-to-b from-[#FF87C1] to-[#EC549D] text-white'
                        : isCompleted
                          ? 'border-[#9BE4B8] bg-gradient-to-b from-[#FFFFFF] to-[#F3ECFF] text-[#45315D]'
                          : isLocked
                            ? 'border-[#D4C5EA] bg-gradient-to-b from-[#EFEAF7] to-[#DFD5EE] text-[#7D669E] opacity-90'
                            : 'border-[#CBB4F5] bg-gradient-to-b from-[#FFFFFF] to-[#F5EEFF] text-[#45315D]'
                    } ${isSelected ? 'ring-4 ring-[#6E45B5]/25' : ''}`}
                  >
                    {lvl.id}
                  </span>

                  {/* Top-Right Status Badge: ✓ Completed OR 🔒 Locked */}
                  {isCompleted && (
                    <span
                      aria-label="Completed"
                      className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#2EAE63] text-white shadow-xs"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                  )}
                  {isLocked && (
                    <span
                      aria-label="Locked"
                      className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#8462B8] text-white shadow-xs"
                    >
                      <Lock className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                  )}
                </div>

                {/* Star Rating Bar Below Pedestal */}
                <div
                  className="mt-3 flex items-center gap-0.5 rounded-full border border-[#EFE3FA] bg-[#FFFDF9]/92 px-2 py-0.5 shadow-xs"
                  aria-label={`${lvl.stars} of 3 stars`}
                >
                  {[1, 2, 3].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`h-3.5 w-3.5 ${
                        !isLocked && starIdx <= lvl.stars
                          ? 'fill-[#FFD66B] text-[#C8841B]'
                          : 'fill-[#ECE5F8] text-[#CAB7EA]'
                      }`}
                    />
                  ))}
                </div>
              </button>
            </div>
          );
        })}

        {/* Lower-Left Reactive Pip Companion */}
        <div className="absolute bottom-2 left-2 z-30 lg:bottom-3 lg:left-4">
          <PipPathCompanion
            world={world}
            currentLevel={currentLevel}
            completedCount={completedCount}
          />
        </div>
      </div>

      {/* Mobile Compact Path List (< sm screens) */}
      <div className="flex flex-col gap-3 p-4 sm:hidden">
        <div className="rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] px-3.5 py-2.5 text-center">
          <p className="font-[var(--font-display)] text-xs font-bold text-[#5B3E82]">
            🐰 Pip: &ldquo;{getPipDialogue(world, currentLevel, completedCount)}&rdquo;
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          {levels.map((lvl) => {
            const isSelected = lvl.id === selectedLevelId;
            const isCompleted = lvl.state === 'completed';
            const isCurrent = lvl.state === 'current';
            const isLocked = lvl.state === 'locked';

            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onSelectLevel(lvl.id)}
                aria-label={`Level ${lvl.id}: ${lvl.title} (${lvl.state})`}
                className={`flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 p-3 text-left transition-all active:scale-98 ${
                  isSelected
                    ? 'border-[#EC549D] bg-[#FFF4FA] ring-3 ring-[#EC549D]/20'
                    : isLocked
                      ? 'border-[#E2D6F5] bg-[#F6F1FC] opacity-85'
                      : 'border-[#DFCEFA] bg-[#FFFFFF]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-[var(--font-display)] text-base font-extrabold ${
                      isCurrent
                        ? 'border-[#D13D85] bg-[#EC549D] text-white'
                        : isCompleted
                          ? 'border-[#2EAE63] bg-[#E3F9EC] text-[#1D7A43]'
                          : isLocked
                            ? 'border-[#D4C5EA] bg-[#ECE4F8] text-[#7D669E]'
                            : 'border-[#C7A6F5] bg-[#F5EEFF] text-[#45315D]'
                    }`}
                  >
                    {isLocked ? <Lock className="h-4 w-4" /> : lvl.id}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8A71A8]">
                        Level {lvl.id}
                      </span>
                      {isCurrent && (
                        <span className="rounded-full bg-[#EC549D] px-2 py-0.5 text-[9px] font-extrabold text-white">
                          CURRENT
                        </span>
                      )}
                    </div>
                    <p className="font-[var(--font-display)] text-sm font-bold text-[#45315D]">
                      {lvl.title}
                    </p>
                  </div>
                </div>

                {isCompleted ? (
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`h-3.5 w-3.5 ${
                          s <= lvl.stars
                            ? 'fill-[#FFD66B] text-[#C8841B]'
                            : 'fill-[#ECE5F8] text-[#CBB7EB]'
                        }`}
                      />
                    ))}
                  </div>
                ) : isLocked ? (
                  <Lock className="h-4 w-4 shrink-0 text-[#8A71A8]" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
