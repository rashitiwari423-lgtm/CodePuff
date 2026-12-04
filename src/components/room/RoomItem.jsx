import React from 'react';
import { BlossomFlowerIcon, CrystalIcon } from '../common/GameIcon';

function renderItemArtwork(item) {
  switch (item.id) {
    case 'coding-desk':
      return (
        <svg viewBox="0 0 180 96" fill="none" className="h-auto w-36 sm:w-44">
          <rect x="20" y="34" width="12" height="54" rx="4" fill="#D4AC86" stroke="#45315D" strokeWidth="2.6" />
          <rect x="148" y="34" width="12" height="54" rx="4" fill="#D4AC86" stroke="#45315D" strokeWidth="2.6" />
          <rect x="108" y="34" width="44" height="24" rx="5" fill="#FFE6F1" stroke="#45315D" strokeWidth="2.4" />
          <circle cx="130" cy="46" r="3" fill="#FFD66B" stroke="#45315D" strokeWidth="1.6" />
          <rect x="8" y="18" width="164" height="18" rx="8" fill="#F2D0AA" stroke="#45315D" strokeWidth="2.8" />
          <rect x="14" y="21" width="152" height="5" rx="2.5" fill="#FBE6CC" />
        </svg>
      );

    case 'pink-coding-chair':
    case 'cozy-chair':
    case 'gamer-chair':
    case 'reading-chair': {
      const seat = item.id === 'gamer-chair' ? '#A78BFA' : item.id === 'cozy-chair' ? '#9AD9FF' : item.id === 'reading-chair' ? '#F3B678' : '#FFA8CF';
      return (
        <svg viewBox="0 0 80 96" fill="none" className="h-auto w-14 sm:w-16">
          <rect x="20" y="14" width="40" height="36" rx="14" fill={seat} stroke="#45315D" strokeWidth="2.6" />
          <rect x="16" y="46" width="48" height="14" rx="7" fill={seat} stroke="#45315D" strokeWidth="2.6" />
          <line x1="40" y1="60" x2="40" y2="82" stroke="#45315D" strokeWidth="4" />
          <path d="M22 84H58" stroke="#45315D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'laptop':
      return (
        <svg viewBox="0 0 76 56" fill="none" className="h-auto w-14 sm:w-16">
          <rect x="10" y="6" width="56" height="36" rx="6" fill="#7D62AB" stroke="#45315D" strokeWidth="2.6" />
          <rect x="15" y="11" width="46" height="26" rx="3" fill="#DFF2FF" />
          <text x="38" y="28" textAnchor="middle" fill="#36629B" fontSize="12" fontWeight="800" fontFamily="Fredoka, sans-serif">
            &lt;/&gt;
          </text>
          <path d="M4 42H72L66 50H10L4 42Z" fill="#B59DF0" stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );

    case 'dual-monitor':
      return (
        <svg viewBox="0 0 110 58" fill="none" className="h-auto w-22 sm:w-26">
          <rect x="6" y="6" width="46" height="32" rx="5" fill="#6F579C" stroke="#45315D" strokeWidth="2.4" />
          <rect x="10" y="10" width="38" height="24" rx="2.5" fill="#DFF2FF" />
          <rect x="58" y="6" width="46" height="32" rx="5" fill="#6F579C" stroke="#45315D" strokeWidth="2.4" />
          <rect x="62" y="10" width="38" height="24" rx="2.5" fill="#FFE8F2" />
          <path d="M29 38V46M81 38V46M18 48H92" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'small-bookshelf':
      return (
        <svg viewBox="0 0 112 146" fill="none" className="h-auto w-22 sm:w-26">
          <rect x="10" y="12" width="92" height="124" rx="10" fill="#ECC39B" stroke="#45315D" strokeWidth="2.8" />
          <rect x="18" y="22" width="76" height="32" rx="4" fill="#C99972" />
          <rect x="18" y="62" width="76" height="32" rx="4" fill="#C99972" />
          <rect x="18" y="102" width="76" height="24" rx="4" fill="#C99972" />
          <rect x="22" y="26" width="12" height="28" rx="2" fill="#FF98C3" stroke="#45315D" strokeWidth="1.8" />
          <rect x="35" y="29" width="11" height="25" rx="2" fill="#9AD9FF" stroke="#45315D" strokeWidth="1.8" />
          <rect x="47" y="25" width="12" height="29" rx="2" fill="#B59DF0" stroke="#45315D" strokeWidth="1.8" />
          <rect x="24" y="68" width="12" height="26" rx="2" fill="#FFE68A" stroke="#45315D" strokeWidth="1.8" />
          <rect x="37" y="66" width="12" height="28" rx="2" fill="#A6E3B7" stroke="#45315D" strokeWidth="1.8" />
          <circle cx="75" cy="83" r="7" fill="#FF98C3" stroke="#45315D" strokeWidth="1.8" />
          <rect x="52" y="106" width="36" height="18" rx="4" fill="#FFE6F1" stroke="#45315D" strokeWidth="1.8" />
        </svg>
      );

    case 'cozy-sofa':
      return (
        <svg viewBox="0 0 130 78" fill="none" className="h-auto w-28 sm:w-32">
          <rect x="18" y="14" width="94" height="38" rx="14" fill="#FFB8D6" stroke="#45315D" strokeWidth="2.6" />
          <rect x="10" y="34" width="110" height="28" rx="10" fill="#FFA2C9" stroke="#45315D" strokeWidth="2.6" />
          <rect x="6" y="28" width="18" height="34" rx="8" fill="#FF8EC0" stroke="#45315D" strokeWidth="2.4" />
          <rect x="106" y="28" width="18" height="34" rx="8" fill="#FF8EC0" stroke="#45315D" strokeWidth="2.4" />
          <rect x="22" y="62" width="10" height="10" rx="3" fill="#B68B6B" stroke="#45315D" strokeWidth="2" />
          <rect x="98" y="62" width="10" height="10" rx="3" fill="#B68B6B" stroke="#45315D" strokeWidth="2" />
        </svg>
      );

    case 'cozy-bean-bag':
      return (
        <svg viewBox="0 0 88 64" fill="none" className="h-auto w-18 sm:w-22">
          <path d="M12 46C10 26 24 14 44 14C64 14 78 26 76 46C74 56 62 60 44 60C26 60 14 56 12 46Z" fill="#C4AEF7" stroke="#45315D" strokeWidth="2.6" />
          <path d="M44 26L47 32L53 33L48 37L49 43L44 40L39 43L40 37L35 33L41 32L44 26Z" fill="#FFD66B" stroke="#8C581A" strokeWidth="1.5" />
        </svg>
      );

    case 'small-bed':
      return (
        <svg viewBox="0 0 132 76" fill="none" className="h-auto w-28 sm:w-32">
          <rect x="10" y="16" width="12" height="50" rx="5" fill="#D4AC86" stroke="#45315D" strokeWidth="2.4" />
          <rect x="22" y="34" width="96" height="24" rx="8" fill="#B59DF0" stroke="#45315D" strokeWidth="2.6" />
          <rect x="24" y="22" width="26" height="14" rx="6" fill="#FFF9F3" stroke="#45315D" strokeWidth="2.2" />
          <rect x="114" y="26" width="10" height="40" rx="4" fill="#D4AC86" stroke="#45315D" strokeWidth="2.4" />
        </svg>
      );

    case 'wooden-bench':
      return (
        <svg viewBox="0 0 100 54" fill="none" className="h-auto w-20 sm:w-24">
          <rect x="10" y="18" width="80" height="14" rx="5" fill="#E9BE94" stroke="#45315D" strokeWidth="2.4" />
          <rect x="18" y="32" width="10" height="18" rx="3" fill="#C89B74" stroke="#45315D" strokeWidth="2.2" />
          <rect x="72" y="32" width="10" height="18" rx="3" fill="#C89B74" stroke="#45315D" strokeWidth="2.2" />
        </svg>
      );

    case 'star-lamp':
    case 'golden-coding-lamp': {
      const gold = item.id === 'golden-coding-lamp';
      return (
        <svg viewBox="0 0 58 94" fill="none" className="h-auto w-11 sm:w-13">
          <ellipse cx="29" cy="24" rx="22" ry="18" fill="#FFE68A" opacity="0.4" />
          <path d="M29 4L35 16L48 18L38 27L41 40L29 33L17 40L20 27L10 18L23 16L29 4Z" fill={gold ? '#FFD147' : '#FFD66B'} stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="26" y="36" width="6" height="44" rx="3" fill={gold ? '#F5B841' : '#A78BFA'} stroke="#45315D" strokeWidth="2.2" />
          <ellipse cx="29" cy="82" rx="16" ry="6" fill={gold ? '#FFD66B' : '#CBB4F8'} stroke="#45315D" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'moon-lamp':
      return (
        <svg viewBox="0 0 64 78" fill="none" className="h-auto w-12 sm:w-14">
          <ellipse cx="32" cy="30" rx="22" ry="20" fill="#FFE99A" opacity="0.35" />
          <path d="M36 14C26 14 19 22 19 32C19 42 27 49 37 49C42 49 46 47 49 44C41 44 34 38 34 30C34 23 38 17 44 15C41.5 14.3 38.8 14 36 14Z" fill="#FFE27A" stroke="#8C581A" strokeWidth="2.2" />
          <rect x="22" y="52" width="20" height="8" rx="4" fill="#C9B0F5" stroke="#45315D" strokeWidth="2" />
        </svg>
      );

    case 'legendary-coding-chair':
      return (
        <svg viewBox="0 0 88 100" fill="none" className="h-auto w-16 sm:w-18">
          <path d="M29 14L34 4L44 11L54 4L59 14H29Z" fill="#FFD66B" stroke="#8C581A" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="20" y="16" width="48" height="38" rx="14" fill="#EC549D" stroke="#45315D" strokeWidth="2.6" />
          <rect x="16" y="48" width="56" height="14" rx="7" fill="#F472B6" stroke="#45315D" strokeWidth="2.6" />
          <line x1="44" y1="62" x2="44" y2="84" stroke="#8C581A" strokeWidth="4" />
          <path d="M24 86H64" stroke="#8C581A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'cute-rug':
      return (
        <svg viewBox="0 0 240 62" fill="none" className="h-auto w-48 sm:w-58">
          <ellipse cx="120" cy="31" rx="112" ry="25" fill="#FFD6E8" stroke="#D98BB1" strokeWidth="2.6" />
          <ellipse cx="120" cy="31" rx="84" ry="17" fill="#FFF2F8" stroke="#E9B8D0" strokeWidth="1.8" />
          <ellipse cx="120" cy="31" rx="52" ry="10" fill="#E8DCFF" />
        </svg>
      );

    case 'rainbow-rug':
      return (
        <svg viewBox="0 0 240 64" fill="none" className="h-auto w-48 sm:w-58">
          <ellipse cx="120" cy="32" rx="112" ry="25" fill="#FFB8D6" stroke="#B86B94" strokeWidth="2.4" />
          <ellipse cx="120" cy="32" rx="88" ry="19" fill="#FFE68A" />
          <ellipse cx="120" cy="32" rx="64" ry="13" fill="#B8E8BE" />
          <ellipse cx="120" cy="32" rx="40" ry="7.5" fill="#BEE7FF" />
        </svg>
      );

    case 'tiny-plant':
    case 'cute-plant':
      return (
        <svg viewBox="0 0 56 64" fill="none" className="h-auto w-10 sm:w-12">
          <path d="M28 32C18 26 13 17 20 11C25 7 29 18 28 32Z" fill="#8CD485" stroke="#45315D" strokeWidth="2.2" />
          <path d="M28 32C38 24 43 15 36 10C31 7 27 18 28 32Z" fill="#B8EEB2" stroke="#45315D" strokeWidth="2.2" />
          {item.id === 'cute-plant' && <circle cx="28" cy="14" r="4" fill="#FFB8D6" stroke="#45315D" strokeWidth="1.6" />}
          <path d="M15 34H41L37 56H19L15 34Z" fill={item.id === 'cute-plant' ? '#CFEFFF' : '#F6B8D0'} stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="12" y="30" width="32" height="7" rx="3.5" fill={item.id === 'cute-plant' ? '#9AD9FF' : '#FF9EC4'} stroke="#45315D" strokeWidth="2.2" />
        </svg>
      );

    case 'flower-pot':
      return (
        <div className="flex flex-col items-center">
          <BlossomFlowerIcon className="-mb-1.5 h-7 w-7" />
          <div className="h-6 w-7 rounded-b-lg border-2 border-[#45315D] bg-[#F5C59A]" />
        </div>
      );

    case 'sakura-bonsai':
      return (
        <svg viewBox="0 0 68 68" fill="none" className="h-auto w-13 sm:w-15">
          <path d="M32 46V30M32 36L22 28M32 34L42 26" stroke="#7E564D" strokeWidth="4" strokeLinecap="round" />
          <circle cx="24" cy="24" r="10" fill="#FFB8D6" stroke="#45315D" strokeWidth="2" />
          <circle cx="42" cy="22" r="10" fill="#FFC9E0" stroke="#45315D" strokeWidth="2" />
          <circle cx="33" cy="17" r="10" fill="#FFD8EA" stroke="#45315D" strokeWidth="2" />
          <rect x="18" y="45" width="32" height="13" rx="4" fill="#C9B0F5" stroke="#45315D" strokeWidth="2.2" />
        </svg>
      );

    case 'crystal-jar':
      return <CrystalIcon className="h-10 w-10 drop-shadow-xs" />;

    case 'coding-poster':
      return (
        <svg viewBox="0 0 76 62" fill="none" className="h-auto w-15 sm:w-17">
          <rect x="4" y="4" width="68" height="54" rx="10" fill="#FFF9F3" stroke="#9B7FD1" strokeWidth="2.6" />
          <rect x="11" y="11" width="54" height="40" rx="6" fill="#FFE6F1" />
          <text x="38" y="31" textAnchor="middle" fill="#B82D6F" fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
            &lt;code/&gt;
          </text>
          <path d="M20 41H56" stroke="#F49EC4" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#DFCEFA] bg-[#FFFDF9]/95 text-2xl shadow-sm">
          {item.icon}
        </div>
      );
  }
}

export default function RoomItem({
  item,
  positionStyle,
  isPreview = false,
  onInteract,
}) {
  return (
    <button
      type="button"
      onClick={() => onInteract(item)}
      title={isPreview ? `${item.name} (Previewing)` : item.name}
      aria-label={`${isPreview ? 'Previewing ' : 'Interact with '}${item.name}`}
      style={positionStyle}
      className={`group absolute cursor-pointer transition-all duration-200 hover:scale-[1.05] focus:outline-none ${
        isPreview
          ? 'rounded-2xl ring-2 ring-[#EC549D]/75 ring-offset-2 ring-offset-transparent'
          : ''
      }`}
    >
      {isPreview && (
        <span className="pointer-events-none absolute -top-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[#EC549D] px-1.5 py-0.5 text-[9px] font-extrabold whitespace-nowrap text-white shadow-xs">
          👀 Preview
        </span>
      )}
      {renderItemArtwork(item)}
    </button>
  );
}
