import React from 'react';

/**
 * Collectible visual theme illustrations for the 5 WonderPuff themes.
 * All artwork is 100% original vector illustration.
 */

export function BunnyThemeArt({ className = 'h-28 w-36' }) {
  return (
    <svg
      viewBox="0 0 180 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft pastel rainbow cloud backdrop */}
      <ellipse cx="90" cy="70" rx="68" ry="44" fill="#FFE6F1" />
      <circle cx="42" cy="48" r="14" fill="#FFFDF9" stroke="#F4B3D1" strokeWidth="2.5" />
      <circle cx="56" cy="42" r="16" fill="#FFFDF9" stroke="#F4B3D1" strokeWidth="2.5" />
      <rect x="34" y="46" width="38" height="14" rx="7" fill="#FFFDF9" />
      <circle cx="136" cy="44" r="13" fill="#FFFDF9" stroke="#DCCBFF" strokeWidth="2.5" />
      <circle cx="149" cy="49" r="10" fill="#FFFDF9" stroke="#DCCBFF" strokeWidth="2.5" />
      <rect x="126" y="46" width="32" height="12" rx="6" fill="#FFFDF9" />

      {/* Bunny Ears */}
      <path
        d="M68 58C59 30 62 12 72 11C82 10 86 28 83 56"
        fill="#FFF9F6"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M70 50C64 31 67 19 72 18C77 18 80 30 78 49" fill="#FFC2DC" />
      <path
        d="M97 56C101 28 112 12 121 15C129 18 125 39 111 60"
        fill="#FFF9F6"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M100 50C104 32 111 22 116 23C120 25 117 39 107 54" fill="#FFC2DC" />

      {/* Bunny Face */}
      <ellipse
        cx="90"
        cy="76"
        rx="32"
        ry="27"
        fill="#FFF9F6"
        stroke="#45315D"
        strokeWidth="3"
      />
      <ellipse cx="70" cy="82" rx="5.5" ry="3.5" fill="#FFB3D1" opacity="0.85" />
      <ellipse cx="110" cy="82" rx="5.5" ry="3.5" fill="#FFB3D1" opacity="0.85" />
      <path d="M75 74C77 69 83 69 85 74" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <path d="M95 74C97 69 103 69 105 74" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="90" cy="79" rx="2.8" ry="2" fill="#EC549D" />
      <path
        d="M85.5 84C87 86.8 89 86.8 90 84.5C91 86.8 93 86.8 94.5 84"
        stroke="#45315D"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Cute Flowers & Sparkles */}
      <g transform="translate(30, 86)">
        <circle cx="10" cy="4" r="4" fill="#FFB3D1" />
        <circle cx="16" cy="9" r="4" fill="#FFB3D1" />
        <circle cx="13" cy="15" r="4" fill="#FFB3D1" />
        <circle cx="7" cy="15" r="4" fill="#FFB3D1" />
        <circle cx="4" cy="9" r="4" fill="#FFB3D1" />
        <circle cx="10" cy="10" r="3.2" fill="#FFD66B" />
      </g>
      <g transform="translate(132, 84)">
        <circle cx="10" cy="4" r="3.8" fill="#C4B5FD" />
        <circle cx="15" cy="9" r="3.8" fill="#C4B5FD" />
        <circle cx="13" cy="14" r="3.8" fill="#C4B5FD" />
        <circle cx="7" cy="14" r="3.8" fill="#C4B5FD" />
        <circle cx="5" cy="9" r="3.8" fill="#C4B5FD" />
        <circle cx="10" cy="9.5" r="3" fill="#FFD66B" />
      </g>
      <path
        d="M36 26L38 31L43 33L38 35L36 40L34 35L29 33L34 31L36 26Z"
        fill="#FFD66B"
        stroke="#B9781D"
        strokeWidth="1.4"
      />
      <path
        d="M148 22L150 27L155 29L150 31L148 36L146 31L141 29L146 27L148 22Z"
        fill="#EC549D"
      />
    </svg>
  );
}

export function SuperheroThemeArt({ className = 'h-28 w-36' }) {
  return (
    <svg
      viewBox="0 0 180 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Dynamic Speed Lines & Comic Burst */}
      <line x1="16" y1="30" x2="48" y2="30" stroke="#60A5FA" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="10" y1="42" x2="36" y2="42" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
      <line x1="134" y1="28" x2="166" y2="28" stroke="#60A5FA" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="142" y1="40" x2="170" y2="40" stroke="#E11D48" strokeWidth="3" strokeLinecap="round" />
      <line x1="20" y1="96" x2="46" y2="96" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
      <line x1="136" y1="94" x2="162" y2="94" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />

      {/* Comic Starburst Behind Hero Shield */}
      <path
        d="M90 12L101 30L121 22L116 43L138 48L122 65L138 82L117 88L120 109L100 101L90 118L80 101L60 109L63 88L42 82L58 65L42 48L64 43L59 22L79 30L90 12Z"
        fill="#FACC15"
        stroke="#172554"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Original Hero Cape Curves */}
      <path
        d="M52 54C42 74 38 96 48 112L66 100L52 54Z"
        fill="#E11D48"
        stroke="#172554"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M128 54C138 74 142 96 132 112L114 100L128 54Z"
        fill="#E11D48"
        stroke="#172554"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Original Rounded Hero Emblem Shield */}
      <path
        d="M90 28L120 40V68C120 88 106 102 90 108C74 102 60 88 60 68V40L90 28Z"
        fill="#2563EB"
        stroke="#172554"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M90 36L112 45V67C112 82 101 94 90 99C79 94 68 82 68 67V45L90 36Z"
        fill="#E11D48"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Original Lightning-Star Crest */}
      <path
        d="M93 46L78 69H89L86 89L103 64H91L93 46Z"
        fill="#FACC15"
        stroke="#172554"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Action Stars */}
      <path
        d="M32 62L34.5 67.5L40 70L34.5 72.5L32 78L29.5 72.5L24 70L29.5 67.5L32 62Z"
        fill="#FACC15"
        stroke="#172554"
        strokeWidth="1.6"
      />
      <path
        d="M148 60L150.5 65.5L156 68L150.5 70.5L148 76L145.5 70.5L140 68L145.5 65.5L148 60Z"
        fill="#FACC15"
        stroke="#172554"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function UnicornThemeArt({ className = 'h-28 w-36' }) {
  return (
    <svg
      viewBox="0 0 180 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Pastel Rainbow Arc */}
      <path
        d="M28 96C28 56 56 28 90 28C124 28 152 56 152 96"
        stroke="#FDA4AF"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M37 96C37 61 61 37 90 37C119 37 143 61 143 96"
        stroke="#FDE68A"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M46 96C46 66 66 46 90 46C114 46 134 66 134 96"
        stroke="#A5F3FC"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M54 96C54 71 70 54 90 54C110 54 126 71 126 96"
        stroke="#DDD6FE"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Fluffy Clouds at Rainbow Base */}
      <g>
        <circle cx="34" cy="96" r="14" fill="#FFFDFD" stroke="#D8B4FE" strokeWidth="2.4" />
        <circle cx="50" cy="94" r="12" fill="#FFFDFD" stroke="#D8B4FE" strokeWidth="2.4" />
        <rect x="26" y="94" width="34" height="14" rx="7" fill="#FFFDFD" />
      </g>
      <g>
        <circle cx="130" cy="94" r="12" fill="#FFFDFD" stroke="#D8B4FE" strokeWidth="2.4" />
        <circle cx="146" cy="96" r="14" fill="#FFFDFD" stroke="#D8B4FE" strokeWidth="2.4" />
        <rect x="120" y="94" width="34" height="14" rx="7" fill="#FFFDFD" />
      </g>

      {/* Cute Unicorn Head & Golden Horn */}
      <path
        d="M84 42L90 14L98 42Z"
        fill="#FDE047"
        stroke="#581C87"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M87 30L94 28" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      <path d="M86 37L96 34" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />

      {/* Unicorn Ears */}
      <path d="M72 48L62 34L80 42Z" fill="#FFFDFD" stroke="#581C87" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M108 48L118 34L100 42Z" fill="#FFFDFD" stroke="#581C87" strokeWidth="2.6" strokeLinejoin="round" />

      {/* Pastel Mane */}
      <path
        d="M66 56C60 44 72 36 82 42C88 34 102 36 104 46C114 44 120 56 112 66"
        fill="#F472B6"
        stroke="#581C87"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Unicorn Face */}
      <ellipse cx="90" cy="72" rx="26" ry="23" fill="#FFFDFD" stroke="#581C87" strokeWidth="3" />
      <ellipse cx="90" cy="80" rx="18" ry="11" fill="#FCE7F3" />
      <ellipse cx="73" cy="76" rx="4.5" ry="2.8" fill="#F9A8D4" />
      <ellipse cx="107" cy="76" rx="4.5" ry="2.8" fill="#F9A8D4" />
      <path d="M76 68C78 64 82 64 84 68" stroke="#581C87" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M96 68C98 64 102 64 104 68" stroke="#581C87" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M86 81C88 83.5 92 83.5 94 81" stroke="#581C87" strokeWidth="2.4" strokeLinecap="round" />

      {/* Magical Sparkles */}
      <path
        d="M36 34L38 40L44 42L38 44L36 50L34 44L28 42L34 40L36 34Z"
        fill="#FDE047"
        stroke="#A855F7"
        strokeWidth="1.4"
      />
      <path
        d="M144 32L146 37L151 39L146 41L144 46L142 41L137 39L142 37L144 32Z"
        fill="#F472B6"
      />
      <circle cx="56" cy="24" r="3" fill="#A855F7" />
      <circle cx="126" cy="24" r="3" fill="#38BDF8" />
    </svg>
  );
}

export function SpaceThemeArt({ className = 'h-28 w-36' }) {
  return (
    <svg
      viewBox="0 0 180 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Constellation lines */}
      <path
        d="M22 34L40 24L56 38"
        stroke="#6366F1"
        strokeWidth="1.6"
        strokeDasharray="3 3"
      />
      <circle cx="22" cy="34" r="2.5" fill="#7DD3FC" />
      <circle cx="40" cy="24" r="3" fill="#FDE047" />
      <circle cx="56" cy="38" r="2.2" fill="#C4B5FD" />

      {/* Crescent Moon */}
      <path
        d="M144 20C134 21 128 30 130 40C132 49 141 54 150 51C142 57 130 55 124 46C118 37 121 24 131 19C135 17 140 18 144 20Z"
        fill="#FDE68A"
      />

      {/* Ringed Planet */}
      <g transform="translate(106, 58)">
        <circle cx="32" cy="28" r="20" fill="#8B5CF6" stroke="#C4B5FD" strokeWidth="2.2" />
        <path
          d="M15 24C24 20 40 22 49 27"
          stroke="#A78BFA"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse
          cx="32"
          cy="30"
          rx="32"
          ry="8"
          transform="rotate(-16 32 30)"
          stroke="#38BDF8"
          strokeWidth="3.2"
        />
      </g>

      {/* Cute Rocket Ship */}
      <g transform="translate(56, 28) rotate(-18 28 38)">
        {/* Flame */}
        <path
          d="M22 72L28 90L34 72Z"
          fill="#F97316"
          stroke="#FDE047"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Fins */}
        <path d="M16 54L6 68L18 66Z" fill="#EC4899" stroke="#E0E7FF" strokeWidth="2" strokeLinejoin="round" />
        <path d="M40 54L50 68L38 66Z" fill="#EC4899" stroke="#E0E7FF" strokeWidth="2" strokeLinejoin="round" />
        {/* Body */}
        <path
          d="M28 10C40 22 44 44 40 66H16C12 44 16 22 28 10Z"
          fill="#F8FAFC"
          stroke="#6366F1"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Nose cone */}
        <path
          d="M28 10C34 17 37 24 38 30H18C19 24 22 17 28 10Z"
          fill="#EC4899"
        />
        {/* Window */}
        <circle cx="28" cy="44" r="7.5" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="2.4" />
        <circle cx="26" cy="42" r="2" fill="#FFFFFF" />
      </g>

      {/* Stars */}
      <path
        d="M32 94L34 99L39 101L34 103L32 108L30 103L25 101L30 99L32 94Z"
        fill="#FDE047"
      />
      <circle cx="96" cy="24" r="2.2" fill="#FFFFFF" />
      <circle cx="158" cy="68" r="2" fill="#7DD3FC" />
      <circle cx="88" cy="108" r="2.4" fill="#C4B5FD" />
    </svg>
  );
}

export function OceanThemeArt({ className = 'h-28 w-36' }) {
  return (
    <svg
      viewBox="0 0 180 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Gentle Ocean Waves */}
      <path
        d="M12 88C30 78 48 98 66 88C84 78 102 98 120 88C138 78 156 98 170 88V118H12V88Z"
        fill="#67E8F9"
        opacity="0.65"
      />
      <path
        d="M12 100C30 92 48 108 66 100C84 92 102 108 120 100C138 92 156 108 170 100V122H12V100Z"
        fill="#22D3EE"
        opacity="0.7"
      />

      {/* Swaying Seaweed */}
      <path
        d="M34 114C28 100 38 88 32 72"
        stroke="#0D9488"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M46 114C52 100 42 90 48 78"
        stroke="#14B8A6"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Cute Coral */}
      <path
        d="M142 114V86M142 98C134 94 130 88 132 80M142 94C150 90 154 84 152 76"
        stroke="#FB7185"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Friendly Clown/Aqua Fish */}
      <g transform="translate(58, 44)">
        {/* Tail */}
        <path
          d="M54 24L72 12V36L54 24Z"
          fill="#FB923C"
          stroke="#0C4A6E"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Top Fin */}
        <path
          d="M24 10C28 2 38 2 42 10"
          fill="#FDBA74"
          stroke="#0C4A6E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Body */}
        <ellipse
          cx="32"
          cy="24"
          rx="25"
          ry="17"
          fill="#FF8A65"
          stroke="#0C4A6E"
          strokeWidth="2.8"
        />
        {/* Cute White Stripe */}
        <path d="M35 8C38 18 38 30 35 40" stroke="#FFFDF9" strokeWidth="5.5" strokeLinecap="round" />
        {/* Eye & Smile */}
        <circle cx="19" cy="21" r="4" fill="#FFFFFF" stroke="#0C4A6E" strokeWidth="2" />
        <circle cx="18" cy="21" r="1.8" fill="#0C4A6E" />
        <path d="M13 28C16 31 20 31 22 28" stroke="#0C4A6E" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Rising Aqua Bubbles */}
      <circle cx="48" cy="48" r="6" fill="#E0F7FA" stroke="#0284C7" strokeWidth="2" />
      <circle cx="46" cy="46" r="1.5" fill="#FFFFFF" />
      <circle cx="58" cy="30" r="4" fill="#E0F7FA" stroke="#0284C7" strokeWidth="1.8" />
      <circle cx="136" cy="36" r="6.5" fill="#E0F7FA" stroke="#0284C7" strokeWidth="2" />
      <circle cx="134" cy="34" r="1.6" fill="#FFFFFF" />
      <circle cx="148" cy="22" r="3.8" fill="#E0F7FA" stroke="#0284C7" strokeWidth="1.8" />
    </svg>
  );
}

export function ThemeArtById({ themeId, className }) {
  switch (themeId) {
    case 'hero':
    case 'superhero':
      return <SuperheroThemeArt className={className} />;
    case 'unicorn':
      return <UnicornThemeArt className={className} />;
    case 'space':
      return <SpaceThemeArt className={className} />;
    case 'ocean':
      return <OceanThemeArt className={className} />;
    case 'bunny':
    default:
      return <BunnyThemeArt className={className} />;
  }
}
