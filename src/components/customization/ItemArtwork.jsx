import React from 'react';
import BackpackArtwork from '../backpack/BackpackArtwork';
import { ROOM_ITEMS_CATALOG } from '../../data/roomItemsData';
import { renderItemArtwork as renderRoomItemArtwork } from '../room/RoomItem';

const ROOM_ITEM_MAP = Object.fromEntries(ROOM_ITEMS_CATALOG.map((item) => [item.id, item]));

const LEGACY_BACKPACK_ART_IDS = new Set([
  'star-explorer-cap',
  'rainbow-backpack',
  'magic-glasses',
  'bunny-friend',
  'flower-crown',
  'golden-star',
  'moon-lamp',
  'mystery-box',
]);

/**
 * Shared SVG artwork renderer for all Shop, Backpack & Room items.
 */
export default function ItemArtwork({ item, locked = false, className = 'h-16 w-16' }) {
  const id = item?.id;
  if (!id) return null;

  if (LEGACY_BACKPACK_ART_IDS.has(id)) {
    return <BackpackArtwork itemId={id} locked={locked} className={className} />;
  }

  const roomMeta = ROOM_ITEM_MAP[id];
  if (roomMeta) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        {renderRoomItemArtwork(roomMeta, { compact: true, lampLit: true })}
      </div>
    );
  }

  if (id === 'hero-cape') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M24 18 L10 66 Q40 58 70 66 L56 18 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M28 24 L18 60 Q40 54 62 60 L52 24 Z" fill="#DC2626" opacity="0.45" />
        <path d="M24 18 Q40 28 56 18" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'wings') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M36 42 C20 18 6 26 12 44 C10 54 20 60 32 54 Z" fill="#E0F2FE" stroke="#60A5FA" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M44 42 C60 18 74 26 68 44 C70 54 60 60 48 54 Z" fill="#E0F2FE" stroke="#60A5FA" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="40" cy="46" r="5" fill="#FACC15" />
      </svg>
    );
  }

  if (id === 'pip-backpack') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M28 22 C28 13 52 13 52 22" stroke="#5B21B6" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="20" y="22" width="40" height="46" rx="14" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2.6" />
        <rect x="26" y="42" width="28" height="16" rx="7" fill="#F472B6" stroke="#5B21B6" strokeWidth="2" />
        <circle cx="40" cy="33" r="4.5" fill="#FACC15" />
      </svg>
    );
  }

  if (id === 'bunny-cap') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M16 56 Q40 40 64 56" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" />
        <rect x="20" y="14" width="14" height="34" rx="7" transform="rotate(-10 27 31)" fill="#FFF5F9" stroke="#F472B6" strokeWidth="2.5" />
        <rect x="24" y="20" width="6" height="22" rx="3" transform="rotate(-10 27 31)" fill="#F9A8D4" />
        <rect x="46" y="14" width="14" height="34" rx="7" transform="rotate(10 53 31)" fill="#FFF5F9" stroke="#F472B6" strokeWidth="2.5" />
        <rect x="50" y="20" width="6" height="22" rx="3" transform="rotate(10 53 31)" fill="#F9A8D4" />
      </svg>
    );
  }

  if (id === 'star-headset') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <path d="M18 46 C18 16 62 16 62 46" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
        <rect x="10" y="38" width="14" height="26" rx="7" fill="#6D28D9" stroke="#DDD6FE" strokeWidth="2" />
        <rect x="56" y="38" width="14" height="26" rx="7" fill="#6D28D9" stroke="#DDD6FE" strokeWidth="2" />
        <polygon points="17,46 18.5,49.5 22,50 19.5,52.5 20,56 17,54 14,56 14.5,52.5 12,50 15.5,49.5" fill="#FACC15" />
        <polygon points="63,46 64.5,49.5 68,50 65.5,52.5 66,56 63,54 60,56 60.5,52.5 58,50 61.5,49.5" fill="#FACC15" />
      </svg>
    );
  }

  if (id === 'unicorn-horn') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <polygon points="40,10 29,50 51,50" fill="#FACC15" stroke="#D97706" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="34" y1="28" x2="46" y2="24" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="31" y1="39" x2="49" y2="35" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="54" r="9" fill="#F472B6" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="40" cy="56" r="9" fill="#FACC15" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="56" cy="54" r="9" fill="#C084FC" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
    );
  }

  if (id === 'royal-crown') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <polygon points="16,58 20,26 32,42 40,20 48,42 60,26 64,58" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="40" cy="44" r="4.5" fill="#EC4899" />
        <circle cx="26" cy="48" r="3.5" fill="#38BDF8" />
        <circle cx="54" cy="48" r="3.5" fill="#38BDF8" />
      </svg>
    );
  }

  if (id === 'cool-glasses') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect x="8" y="28" width="28" height="22" rx="5" fill="#0F172A" />
        <rect x="44" y="28" width="28" height="22" rx="5" fill="#0F172A" />
        <rect x="36" y="34" width="8" height="5" fill="#0F172A" />
        <line x1="14" y1="33" x2="21" y2="43" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="50" y1="33" x2="57" y2="43" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'cute-glasses' || id === 'space-glasses') {
    const isSpace = id === 'space-glasses';
    return isSpace ? (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect x="10" y="28" width="60" height="24" rx="12" fill="#06B6D4" fillOpacity="0.7" stroke="#1E3A8A" strokeWidth="3" />
        <path d="M18 35 H52" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ) : (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <circle cx="25" cy="40" r="14" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
        <circle cx="55" cy="40" r="14" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
        <line x1="39" y1="40" x2="41" y2="40" stroke="#EC4899" strokeWidth="3" />
        <circle cx="15" cy="29" r="3" fill="#FACC15" />
        <circle cx="65" cy="29" r="3" fill="#FACC15" />
      </svg>
    );
  }

  if (id === 'space-suit') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <rect x="18" y="16" width="44" height="50" rx="14" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.8" />
        <rect x="26" y="16" width="28" height="7" rx="3.5" fill="#6366F1" />
        <rect x="27" y="30" width="26" height="18" rx="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="35" cy="39" r="4" fill="#38BDF8" />
        <circle cx="46" cy="39" r="3" fill="#F472B6" />
      </svg>
    );
  }

  if (id === 'hero-suit' || id === 'bunny-hoodie' || id === 'dino-hoodie' || id === 'pink-princess-dress' || id === 'unicorn-dress') {
    const colorMap = {
      'hero-suit': { fill: '#2563EB', stroke: '#1E40AF', badge: '#FACC15' },
      'bunny-hoodie': { fill: '#FBCFE8', stroke: '#EC4899', badge: '#F472B6' },
      'dino-hoodie': { fill: '#6EE7B7', stroke: '#059669', badge: '#FEF3C7' },
      'pink-princess-dress': { fill: '#F472B6', stroke: '#DB2777', badge: '#FDE047' },
      'unicorn-dress': { fill: '#E9D5FF', stroke: '#9333EA', badge: '#FACC15' },
    }[id];
    const isDress = id.includes('dress');
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        {isDress ? (
          <path d="M24 18 L56 18 L64 64 Q40 70 16 64 Z" fill={colorMap.fill} stroke={colorMap.stroke} strokeWidth="2.6" strokeLinejoin="round" />
        ) : (
          <rect x="18" y="18" width="44" height="48" rx="14" fill={colorMap.fill} stroke={colorMap.stroke} strokeWidth="2.6" />
        )}
        <circle cx="40" cy="40" r="8" fill={colorMap.badge} />
      </svg>
    );
  }

  if (id === 'magic-wand') {
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <line x1="20" y1="62" x2="48" y2="34" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" />
        <polygon points="54,14 57,23 67,24 59,30 61,40 54,34 46,40 48,30 40,24 50,23" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
      </svg>
    );
  }

  // Fallback colorful sparkle/effect icon
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <polygon points="40,14 45,29 61,31 49,42 52,58 40,50 28,58 31,42 19,31 35,29" fill="#FACC15" stroke="#D97706" strokeWidth="2.2" />
      <circle cx="20" cy="22" r="4" fill="#F472B6" />
      <circle cx="62" cy="54" r="4.5" fill="#38BDF8" />
    </svg>
  );
}
