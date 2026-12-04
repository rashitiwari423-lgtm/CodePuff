import React from 'react';

export function BunnyCharacterIcon({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="34" r="24" fill="#FFF3F8" />
      <path d="M21 26C17 13 19 6 24 6C28 6 29 14 28 24" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M22.5 22C20.5 14 21.5 9.5 24 9.5C25.8 9.5 26.5 14 26 21" fill="#FFC2DC" />
      <path d="M43 26C47 13 45 6 40 6C36 6 35 14 36 24" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M41.5 22C43.5 14 42.5 9.5 40 9.5C38.2 9.5 37.5 14 38 21" fill="#FFC2DC" />
      <ellipse cx="32" cy="39" rx="19" ry="15.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.6" />
      <ellipse cx="20.5" cy="42" rx="3.5" ry="2.2" fill="#FFB3D1" />
      <ellipse cx="43.5" cy="42" rx="3.5" ry="2.2" fill="#FFB3D1" />
      <circle cx="24.5" cy="37" r="2.4" fill="#45315D" />
      <circle cx="23.8" cy="36" r="0.8" fill="#FFFFFF" />
      <circle cx="39.5" cy="37" r="2.4" fill="#45315D" />
      <circle cx="38.8" cy="36" r="0.8" fill="#FFFFFF" />
      <ellipse cx="32" cy="40.5" rx="1.8" ry="1.2" fill="#F472B6" />
      <path d="M29.2 43.2C30.4 44.6 31.6 44.6 32 43.4C32.4 44.6 33.6 44.6 34.8 43.2" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CatCharacterIcon({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="34" r="24" fill="#F3ECFF" />
      {/* Pointed Cat Ears */}
      <path d="M16 28L18 11L30 21" fill="#FFE7C7" stroke="#45315D" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M19 24L20 14.5L27 21" fill="#FFB8D4" />
      <path d="M48 28L46 11L34 21" fill="#FFE7C7" stroke="#45315D" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M45 24L44 14.5L37 21" fill="#FFB8D4" />
      {/* Round Cat Head */}
      <ellipse cx="32" cy="37" rx="19" ry="16" fill="#FFE7C7" stroke="#45315D" strokeWidth="2.6" />
      {/* Forehead Stripes */}
      <path d="M29 22V27M32 21V28M35 22V27" stroke="#D49A6A" strokeWidth="2" strokeLinecap="round" />
      {/* Cheeks & Whiskers */}
      <ellipse cx="20" cy="40" rx="3.4" ry="2.1" fill="#FFB3D1" />
      <ellipse cx="44" cy="40" rx="3.4" ry="2.1" fill="#FFB3D1" />
      <path d="M11 37H17M12 41H17M47 37H53M47 41H52" stroke="#45315D" strokeWidth="1.8" strokeLinecap="round" />
      {/* Eyes & Smile */}
      <circle cx="24.5" cy="35.5" r="2.4" fill="#45315D" />
      <circle cx="23.8" cy="34.5" r="0.8" fill="#FFFFFF" />
      <circle cx="39.5" cy="35.5" r="2.4" fill="#45315D" />
      <circle cx="38.8" cy="34.5" r="0.8" fill="#FFFFFF" />
      <path d="M30.5 39L32 40.5L33.5 39" fill="#F472B6" />
      <path d="M29 42C30.2 43.4 31.5 43.4 32 42.1C32.5 43.4 33.8 43.4 35 42" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function FoxCharacterIcon({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="34" r="24" fill="#FFF4EA" />
      {/* Fox Ears */}
      <path d="M14 30L16 10L29 21" fill="#FF9F7A" stroke="#45315D" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M17.5 25L18.5 14.5L26 21" fill="#FFF6EC" />
      <path d="M50 30L48 10L35 21" fill="#FF9F7A" stroke="#45315D" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M46.5 25L45.5 14.5L38 21" fill="#FFF6EC" />
      {/* Fox Face */}
      <path
        d="M13 36C13 26 21 21 32 21C43 21 51 26 51 36C51 45.5 42 52 32 52C22 52 13 45.5 13 36Z"
        fill="#FF9F7A"
        stroke="#45315D"
        strokeWidth="2.6"
      />
      {/* Cream Cheek Patches */}
      <path
        d="M14 38C18 35 24 38 32 51C22 51 15 46 14 38Z"
        fill="#FFF8F0"
      />
      <path
        d="M50 38C46 35 40 38 32 51C42 51 49 46 50 38Z"
        fill="#FFF8F0"
      />
      {/* Eyes, Blush & Nose */}
      <circle cx="24.5" cy="35" r="2.4" fill="#45315D" />
      <circle cx="23.8" cy="34" r="0.8" fill="#FFFFFF" />
      <circle cx="39.5" cy="35" r="2.4" fill="#45315D" />
      <circle cx="38.8" cy="34" r="0.8" fill="#FFFFFF" />
      <ellipse cx="20.5" cy="40" rx="3.2" ry="2" fill="#FFB3D1" />
      <ellipse cx="43.5" cy="40" rx="3.2" ry="2" fill="#FFB3D1" />
      <ellipse cx="32" cy="41.5" rx="2.3" ry="1.6" fill="#45315D" />
      <path d="M29.5 44.2C30.8 45.5 33.2 45.5 34.5 44.2" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PandaCharacterIcon({ className = 'w-12 h-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="34" r="24" fill="#E9F6FF" />
      {/* Round Panda Ears */}
      <circle cx="18" cy="20" r="7.5" fill="#4E3B66" stroke="#332248" strokeWidth="2.4" />
      <circle cx="46" cy="20" r="7.5" fill="#4E3B66" stroke="#332248" strokeWidth="2.4" />
      {/* Panda Head */}
      <ellipse cx="32" cy="37" rx="19.5" ry="16.5" fill="#FFFDFB" stroke="#45315D" strokeWidth="2.6" />
      {/* Eye Patches */}
      <ellipse cx="24" cy="35.5" rx="5.5" ry="6.2" transform="rotate(-14 24 35.5)" fill="#4E3B66" />
      <ellipse cx="40" cy="35.5" rx="5.5" ry="6.2" transform="rotate(14 40 35.5)" fill="#4E3B66" />
      {/* Sparkly Eyes */}
      <circle cx="24.5" cy="35" r="2" fill="#FFFFFF" />
      <circle cx="24.8" cy="35.2" r="0.9" fill="#45315D" />
      <circle cx="39.5" cy="35" r="2" fill="#FFFFFF" />
      <circle cx="39.2" cy="35.2" r="0.9" fill="#45315D" />
      {/* Cheeks & Smile */}
      <ellipse cx="19" cy="42" rx="3.4" ry="2" fill="#FFB3D1" />
      <ellipse cx="45" cy="42" rx="3.4" ry="2" fill="#FFB3D1" />
      <ellipse cx="32" cy="40.2" rx="2.2" ry="1.5" fill="#45315D" />
      <path d="M29.2 43.2C30.4 44.6 31.6 44.6 32 43.4C32.4 44.6 33.6 44.6 34.8 43.2" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export const STARTER_CHARACTERS = [
  { id: 'bunny', label: 'Bunny', emoji: '🐰', Icon: BunnyCharacterIcon },
  { id: 'cat', label: 'Cat', emoji: '🐱', Icon: CatCharacterIcon },
  { id: 'fox', label: 'Fox', emoji: '🦊', Icon: FoxCharacterIcon },
  { id: 'panda', label: 'Panda', emoji: '🐼', Icon: PandaCharacterIcon },
];
