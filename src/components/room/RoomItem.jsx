import React from 'react';
import { BlossomFlowerIcon, CrystalIcon } from '../common/GameIcon';

export function renderItemArtwork(item, { lampLit = true, compact = false } = {}) {
  const sizeMult = compact ? 'h-14 w-auto max-w-[78px]' : null;

  switch (item.id) {
    case 'coding-desk':
      return (
        <svg
          viewBox="0 0 180 110"
          fill="none"
          className={sizeMult || 'h-auto w-32 sm:w-40 lg:w-44'}
        >
          {/* Legs */}
          <rect x="22" y="48" width="11" height="54" rx="4" fill="#D4AC86" stroke="#45315D" strokeWidth="2.5" />
          <rect x="147" y="48" width="11" height="54" rx="4" fill="#D4AC86" stroke="#45315D" strokeWidth="2.5" />
          {/* Cute Drawer */}
          <rect x="108" y="48" width="42" height="22" rx="5" fill="#FFE6F1" stroke="#45315D" strokeWidth="2.3" />
          <circle cx="129" cy="59" r="3" fill="#FFD66B" stroke="#45315D" strokeWidth="1.5" />
          {/* Tabletop */}
          <rect x="10" y="34" width="160" height="16" rx="7" fill="#F2D0AA" stroke="#45315D" strokeWidth="2.6" />
          <rect x="16" y="37" width="148" height="4.5" rx="2.2" fill="#FBE6CC" />
          {/* Mini pastel sprout cup left */}
          <rect x="24" y="19" width="14" height="15" rx="3" fill="#FFE3F0" stroke="#45315D" strokeWidth="2" />
          <path d="M31 19C27 12 24 10 26 7C29 5 31 11 31 19Z" fill="#8CD485" stroke="#45315D" strokeWidth="1.6" />
          <path d="M31 19C35 12 38 10 36 7C33 5 31 11 31 19Z" fill="#B8EEB2" stroke="#45315D" strokeWidth="1.6" />
          {/* Pastel Wonder Laptop in middle */}
          <rect x="64" y="6" width="44" height="27" rx="5" fill="#9B7FD1" stroke="#45315D" strokeWidth="2.3" />
          <rect x="68" y="10" width="36" height="19" rx="2.5" fill="#DFF2FF" />
          <path d="M86 13L88 18L93 19L89 22L90 27L86 24.5L82 27L83 22L79 19L84 18Z" fill="#FFD66B" stroke="#45315D" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M58 33H114L110 36H62L58 33Z" fill="#C4B0F7" stroke="#45315D" strokeWidth="2" />
          {/* Stacked Books right */}
          <rect x="126" y="25" width="28" height="9" rx="2.5" fill="#F49EC4" stroke="#45315D" strokeWidth="1.8" />
          <rect x="129" y="17" width="24" height="8" rx="2.5" fill="#9AD9FF" stroke="#45315D" strokeWidth="1.8" />
        </svg>
      );

    case 'pink-coding-chair':
    case 'cozy-chair':
    case 'gamer-chair':
    case 'reading-chair': {
      const seat =
        item.id === 'gamer-chair'
          ? '#A78BFA'
          : item.id === 'cozy-chair'
            ? '#9AD9FF'
            : item.id === 'reading-chair'
              ? '#F3B678'
              : '#FFA8CF';
      return (
        <svg viewBox="0 0 80 96" fill="none" className={sizeMult || 'h-auto w-13 sm:w-16'}>
          <rect x="20" y="14" width="40" height="36" rx="14" fill={seat} stroke="#45315D" strokeWidth="2.6" />
          {item.id === 'pink-coding-chair' && (
            <path d="M40 23L43 29L49 30L44.5 34L45.5 40L40 37L34.5 40L35.5 34L31 30L37 29Z" fill="#FFD66B" />
          )}
          <rect x="16" y="46" width="48" height="14" rx="7" fill={seat} stroke="#45315D" strokeWidth="2.6" />
          <line x1="40" y1="60" x2="40" y2="82" stroke="#45315D" strokeWidth="4" />
          <path d="M22 84H58" stroke="#45315D" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    }

    case 'window-curtain':
      return (
        <svg viewBox="0 0 210 150" fill="none" className={sizeMult || 'h-auto w-44 sm:w-56 lg:w-64'}>
          {/* Curtain Rod */}
          <rect x="8" y="8" width="194" height="7" rx="3.5" fill="#D4AC86" stroke="#45315D" strokeWidth="2.2" />
          <circle cx="8" cy="11.5" r="5" fill="#FFD66B" stroke="#45315D" strokeWidth="2" />
          <circle cx="202" cy="11.5" r="5" fill="#FFD66B" stroke="#45315D" strokeWidth="2" />
          {/* Left Curtain */}
          <path d="M18 15H54C46 54 44 96 52 138H18C14 96 14 54 18 15Z" fill="#FFE699" stroke="#45315D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 22C24 62 24 100 28 134" stroke="#F6C85F" strokeWidth="2" strokeLinecap="round" />
          {/* Star tieback Left */}
          <path d="M46 72L49 77L54 78L50 81L51 86L46 83L41 86L42 81L38 78L43 77Z" fill="#FFD66B" stroke="#45315D" strokeWidth="1.6" />
          {/* Right Curtain */}
          <path d="M156 15H192C196 54 196 96 192 138H158C166 96 164 54 156 15Z" fill="#FFE699" stroke="#45315D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M184 22C186 62 186 100 182 134" stroke="#F6C85F" strokeWidth="2" strokeLinecap="round" />
          {/* Star tieback Right */}
          <path d="M164 72L167 77L172 78L168 81L169 86L164 83L159 86L160 81L156 78L161 77Z" fill="#FFD66B" stroke="#45315D" strokeWidth="1.6" />
        </svg>
      );

    case 'laptop':
      return (
        <svg viewBox="0 0 76 56" fill="none" className={sizeMult || 'h-auto w-13 sm:w-16'}>
          <rect x="10" y="6" width="56" height="36" rx="6" fill="#7D62AB" stroke="#45315D" strokeWidth="2.6" />
          <rect x="15" y="11" width="46" height="26" rx="3" fill="#DFF2FF" />
          <path d="M38 15L41 21L47 22L42.5 26L43.5 32L38 29L32.5 32L33.5 26L29 22L35 21Z" fill="#FFD66B" stroke="#45315D" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M4 42H72L66 50H10L4 42Z" fill="#B59DF0" stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );

    case 'dual-monitor':
      return (
        <svg viewBox="0 0 110 58" fill="none" className={sizeMult || 'h-auto w-22 sm:w-26'}>
          <rect x="6" y="6" width="46" height="32" rx="5" fill="#6F579C" stroke="#45315D" strokeWidth="2.4" />
          <rect x="10" y="10" width="38" height="24" rx="2.5" fill="#DFF2FF" />
          <rect x="58" y="6" width="46" height="32" rx="5" fill="#6F579C" stroke="#45315D" strokeWidth="2.4" />
          <rect x="62" y="10" width="38" height="24" rx="2.5" fill="#FFE8F2" />
          <path d="M29 38V46M81 38V46M18 48H92" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'small-bookshelf':
      return (
        <svg viewBox="0 0 112 152" fill="none" className={sizeMult || 'h-auto w-20 sm:w-25 lg:w-28'}>
          {/* Trailing sprout on top */}
          <path d="M56 16C48 6 41 6 43 13C45 17 52 18 56 16Z" fill="#8CD485" stroke="#45315D" strokeWidth="1.8" />
          <path d="M56 16C64 6 71 6 69 13C67 17 60 18 56 16Z" fill="#B8EEB2" stroke="#45315D" strokeWidth="1.8" />
          <rect x="10" y="18" width="92" height="124" rx="10" fill="#ECC39B" stroke="#45315D" strokeWidth="2.8" />
          <rect x="18" y="28" width="76" height="32" rx="4" fill="#C99972" />
          <rect x="18" y="68" width="76" height="32" rx="4" fill="#C99972" />
          <rect x="18" y="108" width="76" height="24" rx="4" fill="#C99972" />
          <rect x="22" y="32" width="12" height="28" rx="2" fill="#FF98C3" stroke="#45315D" strokeWidth="1.8" />
          <rect x="35" y="35" width="11" height="25" rx="2" fill="#9AD9FF" stroke="#45315D" strokeWidth="1.8" />
          <rect x="47" y="31" width="12" height="29" rx="2" fill="#B59DF0" stroke="#45315D" strokeWidth="1.8" />
          <rect x="24" y="74" width="12" height="26" rx="2" fill="#FFE68A" stroke="#45315D" strokeWidth="1.8" />
          <rect x="37" y="72" width="12" height="28" rx="2" fill="#A6E3B7" stroke="#45315D" strokeWidth="1.8" />
          {/* Cute Bunny Plushie on middle shelf */}
          <circle cx="74" cy="88" r="8" fill="#FFF9F6" stroke="#45315D" strokeWidth="1.7" />
          <ellipse cx="70" cy="79" rx="2.5" ry="5" fill="#FFF9F6" stroke="#45315D" strokeWidth="1.5" />
          <ellipse cx="78" cy="79" rx="2.5" ry="5" fill="#FFF9F6" stroke="#45315D" strokeWidth="1.5" />
          {/* Storage Bins on bottom shelf */}
          <rect x="22" y="112" width="31" height="18" rx="4" fill="#FFE68A" stroke="#45315D" strokeWidth="1.8" />
          <rect x="57" y="112" width="31" height="18" rx="4" fill="#FFE6F1" stroke="#45315D" strokeWidth="1.8" />
        </svg>
      );

    case 'cozy-sofa':
      return (
        <svg viewBox="0 0 130 78" fill="none" className={sizeMult || 'h-auto w-26 sm:w-32'}>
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
        <svg viewBox="0 0 88 64" fill="none" className={sizeMult || 'h-auto w-18 sm:w-22'}>
          <path d="M12 46C10 26 24 14 44 14C64 14 78 26 76 46C74 56 62 60 44 60C26 60 14 56 12 46Z" fill="#C4AEF7" stroke="#45315D" strokeWidth="2.6" />
          <path d="M44 26L47 32L53 33L48 37L49 43L44 40L39 43L40 37L35 33L41 32L44 26Z" fill="#FFD66B" stroke="#8C581A" strokeWidth="1.5" />
        </svg>
      );

    case 'small-bed':
      return (
        <svg viewBox="0 0 132 76" fill="none" className={sizeMult || 'h-auto w-26 sm:w-32'}>
          <rect x="10" y="16" width="12" height="50" rx="5" fill="#D4AC86" stroke="#45315D" strokeWidth="2.4" />
          <rect x="22" y="34" width="96" height="24" rx="8" fill="#B59DF0" stroke="#45315D" strokeWidth="2.6" />
          <rect x="24" y="22" width="26" height="14" rx="6" fill="#FFF9F3" stroke="#45315D" strokeWidth="2.2" />
          <rect x="114" y="26" width="10" height="40" rx="4" fill="#D4AC86" stroke="#45315D" strokeWidth="2.4" />
        </svg>
      );

    case 'wooden-bench':
      return (
        <svg viewBox="0 0 100 54" fill="none" className={sizeMult || 'h-auto w-20 sm:w-24'}>
          <rect x="10" y="18" width="80" height="14" rx="5" fill="#E9BE94" stroke="#45315D" strokeWidth="2.4" />
          <rect x="18" y="32" width="10" height="18" rx="3" fill="#C89B74" stroke="#45315D" strokeWidth="2.2" />
          <rect x="72" y="32" width="10" height="18" rx="3" fill="#C89B74" stroke="#45315D" strokeWidth="2.2" />
        </svg>
      );

    case 'star-lamp':
    case 'golden-coding-lamp': {
      const gold = item.id === 'golden-coding-lamp';
      return (
        <svg viewBox="0 0 72 94" fill="none" className={sizeMult || 'h-auto w-12 sm:w-15'}>
          {lampLit && (
            <ellipse
              cx="36"
              cy="28"
              rx="32"
              ry="24"
              fill="#FFE98A"
              className="animate-puff-glow"
              opacity="0.72"
            />
          )}
          <path
            d="M36 6L43 19L57 21L47 31L49 45L36 38L23 45L25 31L15 21L29 19L36 6Z"
            fill={lampLit ? (gold ? '#FFD147' : '#FFE066') : '#E5DAFA'}
            stroke="#45315D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="26" r="1.8" fill="#45315D" />
          <circle cx="40" cy="26" r="1.8" fill="#45315D" />
          <path d="M33 30C35 32 37 32 39 30" stroke="#45315D" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="33" y="40" width="6" height="40" rx="3" fill={gold ? '#F5B841' : '#A78BFA'} stroke="#45315D" strokeWidth="2.2" />
          <ellipse cx="36" cy="82" rx="17" ry="6" fill={gold ? '#FFD66B' : '#CBB4F8'} stroke="#45315D" strokeWidth="2.4" />
        </svg>
      );
    }

    case 'moon-lamp':
      return (
        <svg viewBox="0 0 64 78" fill="none" className={sizeMult || 'h-auto w-12 sm:w-14'}>
          {lampLit && <ellipse cx="32" cy="30" rx="24" ry="20" fill="#FFE99A" opacity="0.55" />}
          <path d="M36 14C26 14 19 22 19 32C19 42 27 49 37 49C42 49 46 47 49 44C41 44 34 38 34 30C34 23 38 17 44 15C41.5 14.3 38.8 14 36 14Z" fill="#FFE27A" stroke="#8C581A" strokeWidth="2.2" />
          <rect x="22" y="52" width="20" height="8" rx="4" fill="#C9B0F5" stroke="#45315D" strokeWidth="2" />
        </svg>
      );

    case 'magic-star':
      return (
        <svg viewBox="0 0 140 52" fill="none" className={sizeMult || 'h-auto w-26 sm:w-32'}>
          <path d="M8 10 Q70 34 132 10" stroke="#A78BFA" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {[
            { cx: 34, cy: 19, r: 9 },
            { cx: 70, cy: 23, r: 10 },
            { cx: 106, cy: 19, r: 9 },
          ].map((s, idx) => (
            <g key={idx}>
              <circle cx={s.cx} cy={s.cy} r={s.r + 4} fill="#FFE98A" opacity="0.45" />
              <path
                d={`M${s.cx} ${s.cy - s.r} L${s.cx + 3} ${s.cy - 3} L${s.cx + s.r} ${s.cy - 2} L${s.cx + 4} ${s.cy + 2} L${s.cx + 5} ${s.cy + s.r} L${s.cx} ${s.cy + 5} L${s.cx - 5} ${s.cy + s.r} L${s.cx - 4} ${s.cy + 2} L${s.cx - s.r} ${s.cy - 2} L${s.cx - 3} ${s.cy - 3} Z`}
                fill="#FFD66B"
                stroke="#45315D"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </g>
          ))}
        </svg>
      );

    case 'legendary-coding-chair':
      return (
        <svg viewBox="0 0 88 100" fill="none" className={sizeMult || 'h-auto w-15 sm:w-18'}>
          <path d="M29 14L34 4L44 11L54 4L59 14H29Z" fill="#FFD66B" stroke="#8C581A" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="20" y="16" width="48" height="38" rx="14" fill="#EC549D" stroke="#45315D" strokeWidth="2.6" />
          <rect x="16" y="48" width="56" height="14" rx="7" fill="#F472B6" stroke="#45315D" strokeWidth="2.6" />
          <line x1="44" y1="62" x2="44" y2="84" stroke="#8C581A" strokeWidth="4" />
          <path d="M24 86H64" stroke="#8C581A" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'cute-rug':
      return (
        <svg viewBox="0 0 240 62" fill="none" className={sizeMult || 'h-auto w-48 sm:w-58 lg:w-64'}>
          <ellipse cx="120" cy="31" rx="112" ry="25" fill="#FFB8D6" stroke="#D98BB1" strokeWidth="2.6" />
          <ellipse cx="120" cy="31" rx="84" ry="17" fill="#FFF2F8" stroke="#E9B8D0" strokeWidth="1.8" />
          <ellipse cx="120" cy="31" rx="52" ry="10" fill="#FFE7F3" />
        </svg>
      );

    case 'rainbow-rug':
      return (
        <svg viewBox="0 0 240 64" fill="none" className={sizeMult || 'h-auto w-48 sm:w-58 lg:w-64'}>
          <ellipse cx="120" cy="32" rx="112" ry="25" fill="#FFB8D6" stroke="#B86B94" strokeWidth="2.4" />
          <ellipse cx="120" cy="32" rx="88" ry="19" fill="#FFE68A" />
          <ellipse cx="120" cy="32" rx="64" ry="13" fill="#B8E8BE" />
          <ellipse cx="120" cy="32" rx="40" ry="7.5" fill="#BEE7FF" />
        </svg>
      );

    case 'tiny-plant':
    case 'cute-plant':
      return (
        <svg
          viewBox="0 0 56 64"
          fill="none"
          className={`${sizeMult || 'h-auto w-10 sm:w-12'} animate-puff-plant-sway`}
        >
          <path d="M28 32C18 26 13 17 20 11C25 7 29 18 28 32Z" fill="#8CD485" stroke="#45315D" strokeWidth="2.2" />
          <path d="M28 32C38 24 43 15 36 10C31 7 27 18 28 32Z" fill="#B8EEB2" stroke="#45315D" strokeWidth="2.2" />
          {item.id === 'cute-plant' && <circle cx="28" cy="14" r="4" fill="#FFB8D6" stroke="#45315D" strokeWidth="1.6" />}
          <path d="M15 34H41L37 56H19L15 34Z" fill={item.id === 'cute-plant' ? '#CFEFFF' : '#F6B8D0'} stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="12" y="30" width="32" height="7" rx="3.5" fill={item.id === 'cute-plant' ? '#9AD9FF' : '#FF9EC4'} stroke="#45315D" strokeWidth="2.2" />
        </svg>
      );

    case 'flower-pot':
      return (
        <div className={`animate-puff-plant-sway flex flex-col items-center ${compact ? 'scale-90' : ''}`}>
          <div className="-mb-1.5 flex items-end gap-0.5">
            <BlossomFlowerIcon className="h-6 w-6" />
            <BlossomFlowerIcon className="h-7 w-7 -translate-y-1" petalColor="#E2D3FA" />
          </div>
          <div className="h-7 w-8 rounded-b-lg border-2 border-[#45315D] bg-[#F5C59A]" />
        </div>
      );

    case 'sakura-bonsai':
      return (
        <svg viewBox="0 0 68 68" fill="none" className={`${sizeMult || 'h-auto w-13 sm:w-15'} animate-puff-plant-sway`}>
          <path d="M32 46V30M32 36L22 28M32 34L42 26" stroke="#7E564D" strokeWidth="4" strokeLinecap="round" />
          <circle cx="24" cy="24" r="10" fill="#FFB8D6" stroke="#45315D" strokeWidth="2" />
          <circle cx="42" cy="22" r="10" fill="#FFC9E0" stroke="#45315D" strokeWidth="2" />
          <circle cx="33" cy="17" r="10" fill="#FFD8EA" stroke="#45315D" strokeWidth="2" />
          <rect x="18" y="45" width="32" height="13" rx="4" fill="#C9B0F5" stroke="#45315D" strokeWidth="2.2" />
        </svg>
      );

    case 'crystal-jar':
      return <CrystalIcon className={compact ? 'h-10 w-10' : 'h-10 w-10 drop-shadow-xs'} />;

    case 'coding-poster':
      return (
        <svg viewBox="0 0 76 62" fill="none" className={sizeMult || 'h-auto w-15 sm:w-17'}>
          <rect x="4" y="4" width="68" height="54" rx="10" fill="#FFF9F3" stroke="#B79BE8" strokeWidth="2.6" />
          <rect x="11" y="11" width="54" height="40" rx="6" fill="#E9F5FF" />
          <path d="M20 42 A18 18 0 0 1 56 42" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M25 42 A13 13 0 0 1 51 42" stroke="#FFD66B" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M30 42 A8 8 0 0 1 46 42" stroke="#8BD0FA" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="24" cy="20" r="4" fill="#FFFFFF" />
          <circle cx="29" cy="20" r="3" fill="#FFFFFF" />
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
  justPlaced = false,
  lampLit = true,
  onInteract,
}) {
  return (
    <button
      type="button"
      onClick={() => onInteract(item)}
      title={isPreview ? `${item.name} (Previewing)` : item.name}
      aria-label={`${isPreview ? 'Previewing ' : 'Interact with '}${item.name}`}
      style={positionStyle}
      className={`group absolute cursor-pointer transition-all duration-200 hover:scale-[1.04] focus:outline-none ${
        justPlaced ? 'animate-puff-item-pop' : ''
      } ${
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
      {justPlaced && (
        <span
          aria-hidden="true"
          className="animate-puff-sparkle-pop pointer-events-none absolute -top-3 right-0 z-40 text-base"
        >
          ✨
        </span>
      )}
      {renderItemArtwork(item, { lampLit })}
    </button>
  );
}
