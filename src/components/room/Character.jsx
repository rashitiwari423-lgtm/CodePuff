import React from 'react';
import {
  BunnyCharacterIcon,
  CatCharacterIcon,
  FoxCharacterIcon,
  PandaCharacterIcon,
} from '../auth/StarterCharacterIcons';

const CHARACTER_LABELS = {
  bunny: 'Pip',
  cat: 'Mochi',
  fox: 'Maple',
  panda: 'Boba',
};

function CharacterHead({ characterId }) {
  switch (characterId) {
    case 'cat':
      return <CatCharacterIcon className="h-22 w-22 sm:h-24 sm:w-24" />;
    case 'fox':
      return <FoxCharacterIcon className="h-22 w-22 sm:h-24 sm:w-24" />;
    case 'panda':
      return <PandaCharacterIcon className="h-22 w-22 sm:h-24 sm:w-24" />;
    default:
      return <BunnyCharacterIcon className="h-22 w-22 sm:h-24 sm:w-24" />;
  }
}

/**
 * Grounded Room Companion: stands naturally on the room floor with
 * feet touching a soft ground shadow (no floating animation).
 */
export default function Character({ characterId = 'bunny', onClick }) {
  const charName = CHARACTER_LABELS[characterId] || 'Pip';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Interact with ${charName}`}
      className="group relative flex cursor-pointer flex-col items-center transition-transform duration-150 hover:scale-[1.03] focus:outline-none"
    >
      <div className="relative flex flex-col items-center">
        {/* Character Head Portrait */}
        <div className="relative z-10 -mb-5 drop-shadow-[0_3px_5px_rgba(69,49,93,0.14)]">
          <CharacterHead characterId={characterId} />
        </div>

        {/* Grounded Cozy Body + Feet touching Floor Contact Shadow */}
        <svg
          viewBox="0 0 92 66"
          fill="none"
          className="h-16 w-22 sm:h-[68px] sm:w-24"
          aria-hidden="true"
        >
          {/* Soft floor shadow directly underneath feet */}
          <ellipse cx="46" cy="60" rx="30" ry="5.5" fill="#45315D" opacity="0.22" />
          {/* Body */}
          <path
            d="M23 26C23 13 33 6 46 6C59 6 69 13 69 26L66 49C64 54 57 56 46 56C35 56 28 54 26 49L23 26Z"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
          />
          {/* Cozy Scarf + Star Badge */}
          <path
            d="M24 12C34 20 58 20 68 12C69 17 65 23 58 25C49 28 39 27 30 23C25 21 22 16 24 12Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="2.4"
          />
          <circle cx="46" cy="22" r="3.6" fill="#FFD66B" stroke="#45315D" strokeWidth="1.6" />
          {/* Feet resting flush on ground shadow */}
          <ellipse cx="35" cy="56" rx="9.5" ry="5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.5" />
          <ellipse cx="57" cy="56" rx="9.5" ry="5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.5" />
        </svg>
      </div>

      <span className="-mt-0.5 rounded-full border border-[#DFD1F5] bg-[#FFFDF9]/95 px-2.5 py-0.5 font-[var(--font-display)] text-[11px] font-bold text-[#5B3E82] shadow-xs">
        {charName}
      </span>
    </button>
  );
}
