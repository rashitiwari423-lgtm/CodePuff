import React from 'react';

export function TinyBunnyIcon({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left & Right Ears */}
      <path
        d="M21 26C17 14 19 6 24 6C28 6 29 14 28 24"
        fill="#FFF8F5"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 22C20.5 14 21.5 9.5 24 9.5C25.8 9.5 26.5 14 26 21"
        fill="#FFC2DC"
      />
      <path
        d="M43 26C47 14 45 6 40 6C36 6 35 14 36 24"
        fill="#FFF8F5"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M41.5 22C43.5 14 42.5 9.5 40 9.5C38.2 9.5 37.5 14 38 21"
        fill="#FFC2DC"
      />
      {/* Puffy Head */}
      <ellipse
        cx="32"
        cy="39"
        rx="21"
        ry="17"
        fill="#FFF8F5"
        stroke="#45315D"
        strokeWidth="3"
      />
      {/* Soft Cheeks */}
      <ellipse cx="19.5" cy="42" rx="4" ry="2.5" fill="#FFB3D1" opacity="0.8" />
      <ellipse cx="44.5" cy="42" rx="4" ry="2.5" fill="#FFB3D1" opacity="0.8" />
      {/* Eyes */}
      <circle cx="24" cy="37" r="2.6" fill="#45315D" />
      <circle cx="23.2" cy="36" r="0.9" fill="#FFFFFF" />
      <circle cx="40" cy="37" r="2.6" fill="#45315D" />
      <circle cx="39.2" cy="36" r="0.9" fill="#FFFFFF" />
      {/* Tiny Smile & Nose */}
      <ellipse cx="32" cy="40.5" rx="2" ry="1.3" fill="#F472B6" />
      <path
        d="M29 43.2C30.2 44.8 31.5 44.8 32 43.5C32.5 44.8 33.8 44.8 35 43.2"
        stroke="#45315D"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CoinIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="13" fill="#FFD452" stroke="#8C581A" strokeWidth="2.2" />
      <circle cx="16" cy="16" r="9.2" fill="#FFE68A" stroke="#D99326" strokeWidth="1.6" />
      <path
        d="M16 10.2L17.6 13.7L21.4 14.2L18.6 16.8L19.3 20.6L16 18.8L12.7 20.6L13.4 16.8L10.6 14.2L14.4 13.7L16 10.2Z"
        fill="#F5A623"
      />
    </svg>
  );
}

export function GemIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.5 6H22.5L28 13.5L16 27L4 13.5L9.5 6Z"
        fill="#8BD0FA"
        stroke="#36629B"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M9.5 6L12.5 13.5L16 27L19.5 13.5L22.5 6" stroke="#4D8CE0" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4 13.5H28" stroke="#4D8CE0" strokeWidth="1.6" />
      <path d="M12.5 13.5L16 6L19.5 13.5" fill="#CFEFFF" opacity="0.85" />
    </svg>
  );
}

export function CrystalIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L27 12.5L23.5 31L18 33L12.5 31L9 12.5L18 3Z"
        fill="#9AD9FF"
        stroke="#3D6BA8"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M18 3V33" stroke="#5AA2E8" strokeWidth="1.5" />
      <path d="M9 12.5L18 16L27 12.5" stroke="#5AA2E8" strokeWidth="1.5" />
      <path d="M18 3L13 12.5L18 16V3Z" fill="#DCF3FF" opacity="0.8" />
    </svg>
  );
}

export function StarSparkleIcon({ className = 'w-5 h-5', fill = '#FFD66B', stroke = '#B9781D' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 3.5L19.4 11.4L28 12.3L21.5 18L23.4 26.5L16 22L8.6 26.5L10.5 18L4 12.3L12.6 11.4L16 3.5Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BlossomFlowerIcon({ className = 'w-6 h-6', petalColor = '#FFB7D5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="8.5" r="5" fill={petalColor} stroke="#5B3E82" strokeWidth="1.8" />
      <circle cx="23.1" cy="13.7" r="5" fill={petalColor} stroke="#5B3E82" strokeWidth="1.8" />
      <circle cx="20.4" cy="22" r="5" fill={petalColor} stroke="#5B3E82" strokeWidth="1.8" />
      <circle cx="11.6" cy="22" r="5" fill={petalColor} stroke="#5B3E82" strokeWidth="1.8" />
      <circle cx="8.9" cy="13.7" r="5" fill={petalColor} stroke="#5B3E82" strokeWidth="1.8" />
      <circle cx="16" cy="16" r="4.2" fill="#FFE68A" stroke="#5B3E82" strokeWidth="1.8" />
    </svg>
  );
}

export function PlayerAvatarIcon({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="#DFF2FF" />
      {/* Bunny-ear headband */}
      <path d="M16 14C14 8 16 5 18.5 5.5C20.5 6 20.5 10 19.5 14" fill="#FFC7E1" stroke="#45315D" strokeWidth="2" />
      <path d="M32 14C34 8 32 5 29.5 5.5C27.5 6 27.5 10 28.5 14" fill="#FFC7E1" stroke="#45315D" strokeWidth="2" />
      {/* Hair back */}
      <circle cx="24" cy="24" r="12.5" fill="#7D584B" stroke="#45315D" strokeWidth="2" />
      {/* Face */}
      <circle cx="24" cy="25.5" r="9.8" fill="#FFE8D9" stroke="#45315D" strokeWidth="1.8" />
      {/* Bangs */}
      <path
        d="M14.5 23C16 17.5 20.5 15.5 24 15.5C27.5 15.5 32 17.5 33.5 23C30.5 20.8 27.5 21.5 24 19.5C20.5 21.5 17.5 20.8 14.5 23Z"
        fill="#7D584B"
        stroke="#45315D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Eyes & cheeks */}
      <circle cx="20.5" cy="26" r="1.6" fill="#45315D" />
      <circle cx="27.5" cy="26" r="1.6" fill="#45315D" />
      <ellipse cx="18" cy="28.5" rx="2" ry="1.1" fill="#FFB3D1" />
      <ellipse cx="30" cy="28.5" rx="2" ry="1.1" fill="#FFB3D1" />
      <path d="M22.2 29.5C23.2 30.8 24.8 30.8 25.8 29.5" stroke="#45315D" strokeWidth="1.6" strokeLinecap="round" />
      {/* Tunic */}
      <path
        d="M13 42C14.5 36.5 18.8 34.5 24 34.5C29.2 34.5 33.5 36.5 35 42"
        fill="#A78BFA"
        stroke="#45315D"
        strokeWidth="2"
      />
    </svg>
  );
}

export function HeartIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 26.8C16 26.8 5 19.6 5 11.7C5 8 7.9 5.2 11.4 5.2C13.6 5.2 15.1 6.3 16 7.8C16.9 6.3 18.4 5.2 20.6 5.2C24.1 5.2 27 8 27 11.7C27 19.6 16 26.8 16 26.8Z"
        fill="#FF7BB4"
        stroke="#9A2D63"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 10.2C10.2 8.7 11.6 8 12.8 8.2"
        stroke="#FFE6F1"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ButterflyIcon({ className = 'w-6 h-6', wingColor = '#FFC7E1' }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M17 15C13 7 4 5 4 12C4 16 10 18 16 17"
        fill={wingColor}
        stroke="#45315D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 15C23 7 32 5 32 12C32 16 26 18 20 17"
        fill={wingColor}
        stroke="#45315D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 17C11 18 7 22 9 25C11 28 16 24 17 19"
        fill="#DCCBFF"
        stroke="#45315D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M20 17C25 18 29 22 27 25C25 28 20 24 19 19"
        fill="#DCCBFF"
        stroke="#45315D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="16.7" y="10" width="2.6" height="12" rx="1.3" fill="#45315D" />
    </svg>
  );
}

export function TinyCloudIcon({ className = 'w-16 h-9' }) {
  return (
    <svg
      viewBox="0 0 80 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 35H63C70 35 75 30 75 24C75 18.5 70.5 14 65 14C64 14 63 14.2 62 14.5C59.5 8 53 3.5 45.5 3.5C36.8 3.5 29.6 9.6 28 17.8C26.5 17 24.8 16.5 23 16.5C15.8 16.5 10 22.3 10 29.5C10 32.7 13.5 35 18 35Z"
        fill="#FFF9F3"
        stroke="#DECBF7"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
