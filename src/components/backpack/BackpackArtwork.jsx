import React from 'react';

export default function BackpackArtwork({ itemId, locked = false, className = 'h-20 w-20' }) {
  if (locked) {
    return (
      <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
        <rect
          x="18"
          y="34"
          width="54"
          height="40"
          rx="12"
          fill="#E9DDFB"
          stroke="#8E79AD"
          strokeWidth="3"
        />
        <path
          d="M30 34V24C30 15.7 36.7 9 45 9C53.3 9 60 15.7 60 24V34"
          fill="none"
          stroke="#8E79AD"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="45" cy="52" r="5" fill="#8E79AD" />
        <rect x="43" y="55" width="4" height="8" rx="2" fill="#8E79AD" />
      </svg>
    );
  }

  switch (itemId) {
    case 'star-explorer-cap':
      return (
        <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
          <path
            d="M18 52C18 32 31 20 46 20C61 20 72 32 72 52H18Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="3"
          />
          <path
            d="M14 52H78C80 52 82 55 78 58C68 62 28 62 14 57C11 55 11 52 14 52Z"
            fill="#F472B6"
            stroke="#45315D"
            strokeWidth="3"
          />
          <path
            d="M46 27L49 34L56 35L51 40L52 47L46 43L40 47L41 40L36 35L43 34L46 27Z"
            fill="#FFD66B"
            stroke="#45315D"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rainbow-backpack':
      return (
        <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
          <path
            d="M34 22C34 15 56 15 56 22"
            fill="none"
            stroke="#45315D"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect
            x="22"
            y="22"
            width="46"
            height="52"
            rx="16"
            fill="#FF98C3"
            stroke="#45315D"
            strokeWidth="3"
          />
          <path d="M24 38H66" stroke="#FFD66B" strokeWidth="7" />
          <path d="M24 45H66" stroke="#8BD0FA" strokeWidth="7" />
          <rect
            x="30"
            y="50"
            width="30"
            height="18"
            rx="7"
            fill="#FFFDF9"
            stroke="#45315D"
            strokeWidth="2.5"
          />
          <circle cx="45" cy="59" r="3" fill="#EC549D" />
        </svg>
      );
    case 'magic-glasses':
      return (
        <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
          <circle cx="29" cy="48" r="15" fill="#DFF2FF" stroke="#45315D" strokeWidth="3.2" />
          <circle cx="61" cy="48" r="15" fill="#DFF2FF" stroke="#45315D" strokeWidth="3.2" />
          <path d="M44 48H46" stroke="#45315D" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M14 44L8 38" stroke="#EC549D" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M76 44L82 38" stroke="#EC549D" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="43" r="3" fill="#FFFFFF" />
          <circle cx="56" cy="43" r="3" fill="#FFFFFF" />
        </svg>
      );
    case 'bunny-friend':
      return (
        <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
          <ellipse cx="34" cy="24" rx="7" ry="16" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />
          <ellipse cx="56" cy="24" rx="7" ry="16" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />
          <ellipse cx="34" cy="25" rx="3.5" ry="10" fill="#FFC2DC" />
          <ellipse cx="56" cy="25" rx="3.5" ry="10" fill="#FFC2DC" />
          <circle cx="45" cy="54" r="22" fill="#FFF9F6" stroke="#45315D" strokeWidth="3" />
          <circle cx="38" cy="51" r="2.6" fill="#45315D" />
          <circle cx="52" cy="51" r="2.6" fill="#45315D" />
          <ellipse cx="32" cy="57" rx="4" ry="2.2" fill="#FFB3D1" />
          <ellipse cx="58" cy="57" rx="4" ry="2.2" fill="#FFB3D1" />
          <ellipse cx="45" cy="56" rx="2.2" ry="1.6" fill="#F472B6" />
          <path d="M41 60C43 63 47 63 49 60" stroke="#45315D" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'flower-crown':
      return (
        <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
          <ellipse cx="45" cy="52" rx="28" ry="11" fill="none" stroke="#68D391" strokeWidth="6" />
          {[
            { cx: 24, cy: 48, fill: '#FF98C3' },
            { cx: 45, cy: 41, fill: '#FFD66B' },
            { cx: 66, cy: 48, fill: '#B9A0F5' },
          ].map((f, idx) => (
            <g key={idx}>
              <circle cx={f.cx} cy={f.cy} r="9" fill={f.fill} stroke="#45315D" strokeWidth="2.4" />
              <circle cx={f.cx} cy={f.cy} r="3.2" fill="#FFFDF9" />
            </g>
          ))}
        </svg>
      );
    case 'golden-star':
      return (
        <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
          <path
            d="M45 13L54 32L75 35L59 50L63 71L45 61L27 71L31 50L15 35L36 32L45 13Z"
            fill="#FFD66B"
            stroke="#B9781D"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="43" r="2.2" fill="#45315D" />
          <circle cx="50" cy="43" r="2.2" fill="#45315D" />
          <path d="M41 49C43 52 47 52 49 49" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'moon-lamp':
    default:
      return (
        <svg viewBox="0 0 90 90" className={className} aria-hidden="true">
          <path
            d="M52 18C35 20 24 34 26 51C28 65 40 74 55 72C44 68 38 56 40 43C42 31 47 23 52 18Z"
            fill="#FFE68A"
            stroke="#B9781D"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="59" cy="34" r="3" fill="#FFD66B" />
          <circle cx="66" cy="48" r="2.2" fill="#FFD66B" />
        </svg>
      );
  }
}
