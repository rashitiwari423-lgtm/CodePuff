import React from 'react';

/**
 * Customized Pip inside Pip's Wonder Room:
 * Automatically reflects Backpack equippedItems ({ head, face, back, pet })
 * with gentle idle animation and happy hop/sparkle reaction when tapped.
 */
export default function Character({
  equippedItems = {},
  isReacting = false,
  reactionKey = 0,
  onClick,
  sizeClass,
}) {
  const headItem = equippedItems?.head || null;
  const faceItem = equippedItems?.face || null;
  const backItem = equippedItems?.back || null;
  const petItem = equippedItems?.pet || null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Interact with Pip"
      className="group relative flex cursor-pointer items-end focus:outline-none"
    >
      {/* Subtle Sparkle Reaction Burst when tapped */}
      {isReacting && (
        <div
          key={`room-react-${reactionKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 inset-x-0 z-30 flex justify-center gap-6"
        >
          <span className="animate-puff-sparkle-pop text-base">✨</span>
          <span className="animate-puff-sparkle-pop text-base">💗</span>
          <span className="animate-puff-sparkle-pop text-sm">⭐</span>
        </div>
      )}

      {/* Room Pip + Optional Bunny Friend SVG */}
      <svg
        viewBox={petItem === 'bunny-friend' ? '0 0 235 205' : '0 0 180 205'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={
          sizeClass
            ? sizeClass
            : petItem === 'bunny-friend'
              ? 'h-auto w-[155px] drop-shadow-[0_6px_12px_rgba(69,49,93,0.16)] sm:w-[192px] lg:w-[210px]'
              : 'h-auto w-[124px] drop-shadow-[0_6px_12px_rgba(69,49,93,0.16)] sm:w-[148px] lg:w-[162px]'
        }
      >
        {/* Floor Contact Shadows */}
        <ellipse cx="92" cy="193" rx="44" ry="8" fill="#45315D" opacity="0.2" />
        {petItem === 'bunny-friend' && (
          <ellipse cx="182" cy="194" rx="22" ry="6" fill="#45315D" opacity="0.18" />
        )}

        {/* Animated Pip Character */}
        <g
          key={isReacting ? `hop-${reactionKey}` : 'idle'}
          className={isReacting ? 'animate-puff-pip-hop' : 'animate-puff-float-slow'}
          style={{ transformOrigin: '92px 188px' }}
        >
          {/* BACK SLOT: Rainbow Backpack */}
          {backItem === 'rainbow-backpack' && (
            <g>
              <path
                d="M36 116 C36 108 52 108 52 116"
                stroke="#45315D"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
              <rect
                x="23"
                y="115"
                width="41"
                height="48"
                rx="13"
                transform="rotate(-8 43 139)"
                fill="#FF98C3"
                stroke="#45315D"
                strokeWidth="2.8"
              />
              <path
                d="M25 131 L61 126"
                stroke="#FFD66B"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <path
                d="M26 137 L62 132"
                stroke="#8BD0FA"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <rect
                x="29"
                y="143"
                width="26"
                height="15"
                rx="6"
                transform="rotate(-8 42 150)"
                fill="#FFFDF9"
                stroke="#45315D"
                strokeWidth="2"
              />
            </g>
          )}

          {/* Fluffy Bunny Tail */}
          <circle
            cx="52"
            cy="168"
            r="10"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.6"
          />

          {/* Bunny Ears */}
          <path
            d="M68 56 C56 24 60 6 73 5 C85 4 89 24 85 54"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path d="M71 49 C63 26 66 13 73 12 C79 11 82 25 79 48" fill="#FFC2DC" />

          <path
            d="M99 54 C102 24 110 4 122 6 C133 8 131 30 115 58"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path d="M104 48 C107 25 113 12 119 14 C125 15 123 30 112 51" fill="#FFC2DC" />

          {/* Chubby Body */}
          <path
            d="M58 156 C55 130 70 116 92 116 C114 116 129 130 126 156 C124 176 112 186 92 186 C72 186 60 176 58 156 Z"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
          />
          <ellipse cx="92" cy="162" rx="21" ry="17" fill="#FFF0F6" />

          {/* Standing Feet */}
          <ellipse cx="74" cy="186" rx="13" ry="8" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.6" />
          <ellipse cx="74" cy="187" rx="5" ry="3" fill="#FFC7E1" />
          <ellipse cx="110" cy="186" rx="13" ry="8" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.6" />
          <ellipse cx="110" cy="187" rx="5" ry="3" fill="#FFC7E1" />

          {/* Paws */}
          <ellipse
            cx="57"
            cy="148"
            rx="10"
            ry="7.5"
            transform="rotate(-22 57 148)"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.5"
          />
          <ellipse
            cx="127"
            cy="146"
            rx="10"
            ry="7.5"
            transform="rotate(22 127 146)"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.5"
          />

          {/* Cozy Adventure Scarf + Star Pin */}
          <path
            d="M62 121 C76 131 108 131 122 121 C124 127 119 135 109 137 C95 140 78 139 66 134 C60 131 59 124 62 121 Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {backItem === 'rainbow-backpack' && (
            <path
              d="M65 125 C61 138 61 151 64 163"
              stroke="#7C5CD6"
              strokeWidth="6"
              strokeLinecap="round"
            />
          )}
          <path
            d="M92 129 L94.5 134 L100 135 L96 139 L97 144.5 L92 141.5 L87 144.5 L88 139 L84 135 L89.5 134 Z"
            fill="#FFD66B"
            stroke="#45315D"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Head */}
          <ellipse
            cx="92"
            cy="88"
            rx="40"
            ry="33"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
          />
          <ellipse cx="66" cy="96" rx="7" ry="4.2" fill="#FFB3D1" opacity="0.82" />
          <ellipse cx="118" cy="96" rx="7" ry="4.2" fill="#FFB3D1" opacity="0.82" />

          {/* Eyes */}
          <g className="animate-puff-eye-blink">
            <circle cx="76" cy="86" r="4.2" fill="#45315D" />
            <circle cx="74.5" cy="84.5" r="1.5" fill="#FFFFFF" />
            <circle cx="108" cy="86" r="4.2" fill="#45315D" />
            <circle cx="106.5" cy="84.5" r="1.5" fill="#FFFFFF" />
          </g>

          {/* Nose & Smile */}
          <ellipse cx="92" cy="94" rx="3" ry="2" fill="#F472B6" />
          <path
            d="M87 98 C89 101 91.5 101 92 99 C92.5 101 95 101 97 98"
            stroke="#45315D"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* HEAD SLOT: Star Explorer Cap */}
          {headItem === 'star-explorer-cap' && (
            <g>
              <path
                d="M57 67 C59 41 125 41 127 67 Z"
                fill="#A78BFA"
                stroke="#45315D"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M51 66 C71 59 114 59 135 67 C137 68.5 137 71.5 133 73 C111 77 73 77 52 72 C49 70.5 49 67.5 51 66 Z"
                fill="#F472B6"
                stroke="#45315D"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M92 45 L94.5 51 L101 52 L96.5 56.5 L97.5 62.5 L92 59.5 L86.5 62.5 L87.5 56.5 L83 52 L89.5 51 Z"
                fill="#FFD66B"
                stroke="#45315D"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* HEAD SLOT: Flower Crown */}
          {headItem === 'flower-crown' && (
            <g>
              <path
                d="M56 64 C72 54 112 54 128 64"
                stroke="#68D391"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              {[
                { cx: 67, cy: 61, fill: '#FF98C3' },
                { cx: 92, cy: 55, fill: '#FFD66B' },
                { cx: 117, cy: 61, fill: '#B9A0F5' },
              ].map((flower, idx) => (
                <g key={idx}>
                  <circle
                    cx={flower.cx}
                    cy={flower.cy}
                    r="8.5"
                    fill={flower.fill}
                    stroke="#45315D"
                    strokeWidth="2.1"
                  />
                  <circle cx={flower.cx} cy={flower.cy} r="3" fill="#FFFDF9" />
                </g>
              ))}
            </g>
          )}

          {/* FACE SLOT: Magic Glasses */}
          {faceItem === 'magic-glasses' && (
            <g>
              <path d="M53 81 L63 85" stroke="#EC549D" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M131 81 L121 85" stroke="#EC549D" strokeWidth="2.5" strokeLinecap="round" />
              <circle
                cx="76"
                cy="86"
                r="13.5"
                fill="#BCE6FF"
                fillOpacity="0.48"
                stroke="#45315D"
                strokeWidth="2.6"
              />
              <circle
                cx="108"
                cy="86"
                r="13.5"
                fill="#BCE6FF"
                fillOpacity="0.48"
                stroke="#45315D"
                strokeWidth="2.6"
              />
              <path d="M89.5 86 C91 84.5 93 84.5 94.5 86" stroke="#45315D" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M68 80 C70 77 74 76 76 78" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              <path d="M100 80 C102 77 106 76 108 78" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* PET SLOT: Bunny Friend beside Pip */}
        {petItem === 'bunny-friend' && (
          <g className="animate-puff-float" style={{ animationDelay: '0.25s' }}>
            <ellipse cx="174" cy="144" rx="4.8" ry="11" transform="rotate(-7 174 144)" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.2" />
            <ellipse cx="190" cy="144" rx="4.8" ry="11" transform="rotate(7 190 144)" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.2" />
            <ellipse cx="174" cy="145" rx="2.3" ry="6.5" transform="rotate(-7 174 145)" fill="#FFC2DC" />
            <ellipse cx="190" cy="145" rx="2.3" ry="6.5" transform="rotate(7 190 145)" fill="#FFC2DC" />
            <ellipse cx="182" cy="181" rx="13.5" ry="12.5" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.4" />
            <circle cx="182" cy="173" r="3" fill="#FF98C3" stroke="#45315D" strokeWidth="1.5" />
            <circle cx="182" cy="160" r="14" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.4" />
            <circle cx="177" cy="158" r="1.9" fill="#45315D" />
            <circle cx="187" cy="158" r="1.9" fill="#45315D" />
            <ellipse cx="173" cy="163" rx="2.8" ry="1.6" fill="#FFB3D1" />
            <ellipse cx="191" cy="163" rx="2.8" ry="1.6" fill="#FFB3D1" />
            <ellipse cx="182" cy="161.5" rx="1.6" ry="1.2" fill="#F472B6" />
            <path d="M179 164.5 C180.5 167 183.5 167 185 164.5" stroke="#45315D" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </button>
  );
}
