import React, { useEffect, useState } from 'react';
import { PIP_LINES } from '../../data/playerMock';
import { StarSparkleIcon } from '../common/GameIcon';
import Character from '../room/Character';
import { useAuth } from '../../context/AuthContext';
import {
  DEFAULT_EQUIPPED_ITEMS,
  normalizeEquippedItems,
} from '../../data/backpackItems';

function readHomeEquippedItems(uid, profileEquipped) {
  const v2Key = `wonderpuff_backpack_equipped_v2_${uid || 'guest'}`;
  const legacyKey = `wonderpuff_backpack_equipped_${uid || 'guest'}`;
  try {
    const savedV2 = localStorage.getItem(v2Key);
    if (savedV2) return normalizeEquippedItems(JSON.parse(savedV2));
    const savedLegacy = localStorage.getItem(legacyKey);
    if (savedLegacy) return normalizeEquippedItems(JSON.parse(savedLegacy));
  } catch {
    // Ignore storage access errors
  }
  if (profileEquipped) return normalizeEquippedItems(profileEquipped);
  return { ...DEFAULT_EQUIPPED_ITEMS };
}
export function PipArtwork({
  className = 'h-auto w-[210px] drop-shadow-[0_10px_14px_rgba(69,49,93,0.18)] md:w-[225px] xl:w-[265px]',
  ariaLabel = 'Pip the learning bunny companion',
}) {
  return (
    <svg
      viewBox="0 0 290 255"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
          {/* Soft Ground Contact Shadow */}
          <ellipse cx="145" cy="233" rx="102" ry="13" fill="#45315D" opacity="0.2" />

          {/* Stacked Spellbooks behind Pip's left */}
          <g transform="translate(8, 162)">
            {/* Bottom book */}
            <rect
              x="4"
              y="32"
              width="66"
              height="18"
              rx="5"
              fill="#F3A6C8"
              stroke="#45315D"
              strokeWidth="2.8"
            />
            <path d="M12 37H62" stroke="#FFF8F5" strokeWidth="3" strokeLinecap="round" />
            {/* Top book */}
            <rect
              x="10"
              y="14"
              width="58"
              height="18"
              rx="5"
              fill="#B9A0F5"
              stroke="#45315D"
              strokeWidth="2.8"
            />
            <path d="M18 19H60" stroke="#FFF8F5" strokeWidth="3" strokeLinecap="round" />
            {/* Tiny bookmark ribbon */}
            <path d="M52 32V42L56 39L60 42V32" fill="#FFD66B" stroke="#45315D" strokeWidth="2" />
          </g>

          {/* Pip's Fluffy Tail */}
          <circle
            cx="78"
            cy="202"
            r="15"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />
          <path
            d="M72 208C76 213 84 212 88 206"
            stroke="#E5D5F7"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Bunny Ears (behind head) */}
          <g>
            {/* Left Ear */}
            <path
              d="M108 82C93 40 97 14 114 12C130 10 137 37 132 78"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M112 72C102 42 105 22 115 21C124 20 128 39 124 70"
              fill="#FFC2DC"
            />
            {/* Right Ear */}
            <path
              d="M158 78C166 37 182 14 196 18C209 22 202 52 178 86"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M163 72C170 43 182 26 190 28C197 30 192 52 174 78"
              fill="#FFC2DC"
            />
          </g>

          {/* Pip's Chubby Body */}
          <path
            d="M88 186C85 152 106 132 138 132C170 132 190 154 186 188C183 215 166 229 136 229C106 229 90 214 88 186Z"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3.2"
          />
          {/* Soft Belly Shading */}
          <ellipse cx="137" cy="196" rx="28" ry="22" fill="#FFF0F6" />

          {/* Pip's Little Foot */}
          <ellipse
            cx="106"
            cy="223"
            rx="16"
            ry="10"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />
          <ellipse cx="105" cy="224" rx="7" ry="4" fill="#FFC7E1" />

          {/* Lavender Adventure Scarf */}
          <path
            d="M94 143C112 156 158 156 177 141C180 148 175 161 163 165C142 171 114 170 96 160C90 157 89 147 94 143Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Flowing Scarf Tail */}
          <path
            d="M97 151C79 156 66 165 61 177C72 180 86 177 99 166"
            fill="#9474F4"
            stroke="#45315D"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Little Star Pin on Scarf */}
          <path
            d="M126 156L129 162L136 163L131 168L132 175L126 171L120 175L121 168L116 163L123 162L126 156Z"
            fill="#FFD66B"
            stroke="#45315D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Pip's Round Head */}
          <ellipse
            cx="138"
            cy="108"
            rx="48"
            ry="41"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3.2"
          />
          {/* Soft Head Shading */}
          <path
            d="M95 117C98 134 116 146 138 146C160 146 178 134 181 117C170 132 155 138 138 138C121 138 106 132 95 117Z"
            fill="#EFE4FA"
            opacity="0.7"
          />

          {/* Happy Eyes & Rosy Cheeks */}
          <ellipse cx="107" cy="117" rx="8.5" ry="5.2" fill="#FFB3D1" opacity="0.8" />
          <ellipse cx="169" cy="117" rx="8.5" ry="5.2" fill="#FFB3D1" opacity="0.8" />
          {/* Left Happy Curved Eye */}
          <path
            d="M112 109C114 103 122 103 124 109"
            stroke="#45315D"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Right Happy Curved Eye */}
          <path
            d="M152 109C154 103 162 103 164 109"
            stroke="#45315D"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Tiny Pink Nose & Cute Mouth */}
          <ellipse cx="138" cy="115" rx="3.4" ry="2.3" fill="#F472B6" />
          <path
            d="M132 120C134 123.5 137 123.5 138 120.5C139 123.5 142 123.5 144 120"
            stroke="#45315D"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Adventurer Goggles on Forehead */}
          <g>
            {/* Goggle Strap */}
            <path
              d="M93 88C109 80 166 80 183 89"
              stroke="#7A5648"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Left Goggle */}
            <circle cx="118" cy="80" r="14" fill="#E8B87D" stroke="#45315D" strokeWidth="2.8" />
            <circle cx="118" cy="80" r="9.5" fill="#AEE2FF" stroke="#45315D" strokeWidth="2" />
            <path d="M113 76C115 73 120 73 123 75" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            {/* Bridge */}
            <rect x="131" y="77" width="14" height="6" rx="2" fill="#C99255" stroke="#45315D" strokeWidth="2.2" />
            {/* Right Goggle */}
            <circle cx="158" cy="80" r="14" fill="#E8B87D" stroke="#45315D" strokeWidth="2.8" />
            <circle cx="158" cy="80" r="9.5" fill="#AEE2FF" stroke="#45315D" strokeWidth="2" />
            <path d="M153 76C155 73 160 73 163 75" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Left Paw typing */}
          <ellipse
            cx="133"
            cy="189"
            rx="12"
            ry="9"
            transform="rotate(-12 133 189)"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
          />

          {/* Cute Lavender-Plum Laptop in Front of Pip */}
          <g transform="translate(148, 154)">
            {/* Subtle blue screen glow aura */}
            <ellipse cx="48" cy="36" rx="46" ry="30" fill="#8BD0FA" opacity="0.22" />
            {/* Laptop Base */}
            <path
              d="M2 62L36 74L108 64L74 52L2 62Z"
              fill="#977EC4"
              stroke="#45315D"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Laptop Lid (angled toward Pip, showing back with cute bunny badge!) */}
            <path
              d="M36 68L108 58L96 4L24 14L36 68Z"
              fill="#7A61A8"
              stroke="#45315D"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Inner highlight edge */}
            <path
              d="M40 62L101 53L91 10L30 19L40 62Z"
              fill="#8B71BA"
            />
            {/* Glowing Bunny Emblem on Lid */}
            <g transform="translate(56, 26) rotate(-7)">
              <ellipse cx="10" cy="14" rx="7.5" ry="6" fill="#FFF8F5" />
              <ellipse cx="6.5" cy="5.5" rx="2.4" ry="5" fill="#FFF8F5" />
              <ellipse cx="13.5" cy="5.5" rx="2.4" ry="5" fill="#FFF8F5" />
            </g>
          </g>

          {/* Right Paw resting on laptop edge */}
          <ellipse
            cx="169"
            cy="194"
            rx="11.5"
            ry="8.5"
            transform="rotate(8 169 194)"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
          />

          {/* Tiny Floating Sparkles around Pip's laptop */}
          <path
            d="M258 145L260.5 151.5L267 154L260.5 156.5L258 163L255.5 156.5L249 154L255.5 151.5L258 145Z"
            fill="#FFE68A"
            stroke="#B9781D"
            strokeWidth="1.5"
          />
          <circle cx="242" cy="134" r="3.5" fill="#8BD0FA" />
        </svg>
  );
}

export default function PipCompanion({ minimal = false, mobileHero = false }) {
  const { user, profile } = useAuth();
  const [lineIndex, setLineIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [reactKey, setReactKey] = useState(0);
  const [isReacting, setIsReacting] = useState(false);

  const [equippedItems, setEquippedItems] = useState(() =>
    readHomeEquippedItems(user?.uid || null, profile?.backpackEquipped)
  );

  useEffect(() => {
    setEquippedItems(
      readHomeEquippedItems(user?.uid || null, profile?.backpackEquipped)
    );
  }, [user?.uid, profile?.backpackEquipped]);

  const handleCycleTip = () => {
    setShowBubble(true);
    setLineIndex((prev) => (prev + 1) % PIP_LINES.length);
    setReactKey((k) => k + 1);
    setIsReacting(true);
    window.setTimeout(() => setIsReacting(false), 650);
  };

  if (mobileHero) {
    const hasCustomEquipment = Boolean(
      equippedItems?.head ||
        equippedItems?.face ||
        equippedItems?.back ||
        equippedItems?.pet
    );
    const hasPet = equippedItems?.pet === 'bunny-friend';

    return (
      <div className="relative flex items-end select-none">
        {showBubble && (
          <div className="animate-puff-item-pop absolute -top-11 left-2 z-30 w-max max-w-[190px] rounded-2xl border border-[#DED0F4] bg-[#FFFDF9]/95 px-3 py-1.5 text-center shadow-sm backdrop-blur-xs">
            <p className="text-[11px] font-bold leading-snug text-[#45315D]">
              {PIP_LINES[lineIndex]}
            </p>
          </div>
        )}
        <div className="animate-puff-pip-breathe relative">
          <StarSparkleIcon className="animate-puff-twinkle pointer-events-none absolute top-3 -right-3 h-4 w-4 opacity-90" />
          {hasCustomEquipment ? (
            <Character
              equippedItems={equippedItems}
              isReacting={isReacting}
              reactionKey={reactKey}
              onClick={handleCycleTip}
              sizeClass={
                hasPet
                  ? 'h-auto w-[156px] drop-shadow-[0_12px_16px_rgba(69,49,93,0.22)] sm:w-[180px]'
                  : 'h-auto w-[122px] drop-shadow-[0_12px_16px_rgba(69,49,93,0.22)] sm:w-[140px]'
              }
            />
          ) : (
            <button
              type="button"
              onClick={handleCycleTip}
              title="Tap Pip!"
              aria-label="Pip the learning bunny companion"
              className={`cursor-pointer transition-transform duration-200 focus:outline-none ${
                isReacting ? 'animate-puff-pip-hop' : ''
              }`}
            >
              <PipArtwork className="h-auto w-[152px] drop-shadow-[0_12px_16px_rgba(69,49,93,0.22)] sm:w-[172px]" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (minimal) {
    return (
      <div className="relative flex flex-col items-center select-none">
        {showBubble && (
          <div className="mb-1.5 max-w-[195px] rounded-2xl border border-[#DED0F4] bg-[#FFFDF9]/92 px-3 py-1.5 text-center shadow-sm backdrop-blur-xs">
            <p className="text-[11px] font-bold leading-snug text-[#45315D]">
              {PIP_LINES[lineIndex]}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={handleCycleTip}
          title="Tap Pip!"
          aria-label="Pip the learning bunny companion"
          className="cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus:outline-none"
        >
          <PipArtwork className="h-auto w-[175px] drop-shadow-[0_12px_16px_rgba(69,49,93,0.2)] sm:w-[215px] xl:w-[250px]" />
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Refined Companion Speech Bubble */}
      <button
        type="button"
        onClick={handleCycleTip}
        title="Click Pip for a companion tip!"
        className="group relative mb-1.5 max-w-[196px] cursor-pointer rounded-xl border border-[#DED0F4] bg-[#FFFDF9]/92 px-3 py-1.5 text-left shadow-[0_6px_16px_-4px_rgba(78,56,118,0.14)] backdrop-blur-xs transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
      >
        <div className="mb-0.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wide uppercase text-[#7B5EA7]">
            <StarSparkleIcon className="h-3 w-3 opacity-85" />
            Pip
          </span>
          <span className="text-[10px] font-semibold text-[#9682B5] group-hover:text-[#5B3E82]">
            tap me
          </span>
        </div>
        <p className="text-[11px] font-bold leading-snug text-[#45315D]">
          {PIP_LINES[lineIndex]}
        </p>
        {/* Speech tail */}
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 left-9 h-3 w-3 rotate-45 border-r border-b border-[#DED0F4] bg-[#FFFDF9]"
        />
      </button>

      {/* Pip SVG Illustration (matching storybook ink-outline + pastel cel-shaded world) */}
      <button
        type="button"
        onClick={handleCycleTip}
        aria-label="Pip the learning bunny companion"
        className="group relative cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus:outline-none"
      >
        <PipArtwork />
      </button>

      {/* Companion Nameplate */}
      <div className="mt-0.5 inline-flex items-center gap-1.5 rounded-full border-2 border-[#E3D1FA] bg-[#FFF9F3]/92 px-3 py-0.5 text-[11px] font-extrabold text-[#5B3E82] shadow-xs">
        <span className="h-2 w-2 rounded-full bg-[#68D391]" aria-hidden="true" />
        <span>Pip • Learning Companion</span>
      </div>
    </div>
  );
}
