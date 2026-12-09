import React from 'react';

/**
 * Back-slot SVG gear rendered BEHIND the character torso in BuddyCharacter (viewBox 0 0 200 225).
 */
export function BuddyBackEquipmentLayer({ backId }) {
  if (!backId) return null;

  if (backId === 'hero-cape') {
    return (
      <g>
        <path
          d="M60 128 L24 198 Q100 182 176 198 L140 128 Z"
          fill="#EF4444"
          stroke="#B91C1C"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M52 146 L34 190 Q100 176 166 190 L148 146 Z" fill="#DC2626" opacity="0.4" />
        <path d="M72 132 Q100 144 128 132" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>
    );
  }

  if (backId === 'wings') {
    return (
      <g>
        {/* Left & Right Pastel Sky-Cloud Wings */}
        <path
          d="M66 138 C32 104 8 118 16 146 C14 162 28 172 44 168 C46 180 62 182 70 166 Z"
          fill="#F0F9FF"
          stroke="#93C5FD"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M60 144 C38 124 26 132 30 150" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path
          d="M134 138 C168 104 192 118 184 146 C186 162 172 172 156 168 C154 180 138 182 130 166 Z"
          fill="#F0F9FF"
          stroke="#93C5FD"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M140 144 C162 124 174 132 170 150" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    );
  }

  if (backId === 'rainbow-backpack' || backId === 'pip-backpack') {
    const isRainbow = backId === 'rainbow-backpack';
    return (
      <g>
        <rect
          x="36"
          y="124"
          width="36"
          height="46"
          rx="12"
          transform="rotate(-10 54 147)"
          fill={isRainbow ? '#F472B6' : '#A78BFA'}
          stroke="#45315D"
          strokeWidth="2.5"
        />
        <path
          d="M39 140 L70 135"
          stroke={isRainbow ? '#FACC15' : '#F472B6'}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M40 147 L71 142"
          stroke={isRainbow ? '#38BDF8' : '#FDE047'}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <rect
          x="130"
          y="126"
          width="28"
          height="40"
          rx="10"
          transform="rotate(10 144 146)"
          fill={isRainbow ? '#C084FC' : '#7C3AED'}
          stroke="#45315D"
          strokeWidth="2.4"
        />
      </g>
    );
  }

  return null;
}

/**
 * Outfit layer drawn cleanly over the torso (x: 64..136, y: 126..186).
 */
function BuddyOutfitLayer({ outfitId, hasBackStraps }) {
  if (!outfitId && !hasBackStraps) return null;

  return (
    <g>
      {outfitId === 'hero-suit' && (
        <g>
          <rect x="64" y="128" width="72" height="58" rx="22" fill="#2563EB" stroke="#1E40AF" strokeWidth="2.5" />
          <path d="M66 164 H134" stroke="#F59E0B" strokeWidth="5.5" />
          <rect x="93" y="159" width="14" height="10" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          <polygon
            points="100,136 103,143 111,143 105,148 107,155 100,151 93,155 95,148 89,143 97,143"
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth="1.4"
          />
        </g>
      )}

      {outfitId === 'space-suit' && (
        <g>
          <rect x="64" y="128" width="72" height="58" rx="22" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.6" />
          <rect x="74" y="128" width="52" height="8" rx="4" fill="#6366F1" />
          <rect x="82" y="142" width="36" height="24" rx="7" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="93" cy="154" r="5" fill="#38BDF8" />
          <circle cx="107" cy="151" r="3" fill="#F472B6" />
          <circle cx="107" cy="159" r="3" fill="#FACC15" />
        </g>
      )}

      {outfitId === 'pink-princess-dress' && (
        <g>
          <path
            d="M68 128 L132 128 L146 184 Q100 194 54 184 Z"
            fill="#F472B6"
            stroke="#DB2777"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M64 152 Q100 162 136 152" stroke="#FDE047" strokeWidth="4" fill="none" />
          <circle cx="100" cy="142" r="6" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.8" />
        </g>
      )}

      {outfitId === 'bunny-hoodie' && (
        <g>
          <rect x="63" y="127" width="74" height="60" rx="24" fill="#FBCFE8" stroke="#EC4899" strokeWidth="2.5" />
          <path d="M80 154 H120 V174 C120 180 80 180 80 174 Z" fill="#F472B6" opacity="0.65" />
          <line x1="94" y1="130" x2="94" y2="146" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="106" y1="130" x2="106" y2="146" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {outfitId === 'unicorn-dress' && (
        <g>
          <path
            d="M68 128 L132 128 L142 184 Q100 192 58 184 Z"
            fill="#E9D5FF"
            stroke="#9333EA"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M64 166 Q100 175 136 166" stroke="#F472B6" strokeWidth="4.5" fill="none" />
          <path d="M61 174 Q100 183 139 174" stroke="#38BDF8" strokeWidth="4" fill="none" />
          <polygon
            points="100,136 102.5,142 109,143 104,147 105.5,153 100,150 94.5,153 96,147 91,143 97.5,142"
            fill="#FACC15"
          />
        </g>
      )}

      {outfitId === 'dino-hoodie' && (
        <g>
          <rect x="63" y="127" width="74" height="60" rx="24" fill="#6EE7B7" stroke="#059669" strokeWidth="2.5" />
          <ellipse cx="100" cy="158" rx="20" ry="18" fill="#FEF3C7" />
          <path d="M88 152 H112 M86 162 H114" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {/* Backpack straps across shoulders when wearing backpack */}
      {hasBackStraps && (
        <g>
          <path d="M74 128 L72 174" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
          <path d="M126 128 L128 174" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
        </g>
      )}
    </g>
  );
}

/**
 * Head slot gear rendered cleanly at crown/ears area (y: 16..96).
 */
function BuddyHeadEquipmentLayer({ headId }) {
  if (!headId) return null;

  if (headId === 'star-explorer-cap') {
    return (
      <g>
        <path d="M62 60 C66 32 134 32 138 60 Z" fill="#A78BFA" stroke="#4C1D95" strokeWidth="2.5" strokeLinejoin="round" />
        <path
          d="M54 58 C78 51 122 51 146 60 C148 62 147 65 142 66 C116 70 84 70 57 65 C52 64 52 60 54 58 Z"
          fill="#EC4899"
          stroke="#4C1D95"
          strokeWidth="2.2"
        />
        <polygon points="100,38 103,44 109,45 104.5,49 105.5,55 100,52 94.5,55 95.5,49 91,45 97,44" fill="#FACC15" />
      </g>
    );
  }

  if (headId === 'bunny-cap') {
    return (
      <g>
        <path d="M62 60 Q100 44 138 60" stroke="#EC4899" strokeWidth="6" strokeLinecap="round" fill="none" />
        <rect x="68" y="14" width="18" height="40" rx="9" transform="rotate(-12 77 34)" fill="#FFF5F9" stroke="#F472B6" strokeWidth="2.5" />
        <rect x="72" y="20" width="10" height="26" rx="5" transform="rotate(-12 77 34)" fill="#F9A8D4" />
        <rect x="114" y="14" width="18" height="40" rx="9" transform="rotate(12 123 34)" fill="#FFF5F9" stroke="#F472B6" strokeWidth="2.5" />
        <rect x="118" y="20" width="10" height="26" rx="5" transform="rotate(12 123 34)" fill="#F9A8D4" />
      </g>
    );
  }

  if (headId === 'star-headset') {
    return (
      <g>
        {/* Cosmic Headband + Glowing Purple Ear-Cups with Gold Stars */}
        <path d="M54 84 C52 38 148 38 146 84" stroke="#7C3AED" strokeWidth="7" strokeLinecap="round" fill="none" />
        <rect x="44" y="72" width="17" height="32" rx="8.5" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="2.2" />
        <rect x="139" y="72" width="17" height="32" rx="8.5" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="2.2" />
        <polygon points="52.5,82 54.2,86 58.2,86.5 55.2,89.2 56,93 52.5,91 49,93 49.8,89.2 46.8,86.5 50.8,86" fill="#FACC15" />
        <polygon points="147.5,82 149.2,86 153.2,86.5 150.2,89.2 151,93 147.5,91 144,93 144.8,89.2 141.8,86.5 145.8,86" fill="#FACC15" />
      </g>
    );
  }

  if (headId === 'flower-crown') {
    return (
      <g>
        <path d="M62 56 Q100 44 138 56" stroke="#4ADE80" strokeWidth="5.5" strokeLinecap="round" fill="none" />
        {[
          { cx: 72, cy: 52, fill: '#F472B6' },
          { cx: 100, cy: 46, fill: '#FACC15' },
          { cx: 128, cy: 52, fill: '#C084FC' },
        ].map((f) => (
          <g key={f.cx}>
            <circle cx={f.cx} cy={f.cy} r="9" fill={f.fill} stroke="#FFFFFF" strokeWidth="2" />
            <circle cx={f.cx} cy={f.cy} r="3.2" fill="#FFFBEB" />
          </g>
        ))}
      </g>
    );
  }

  if (headId === 'royal-crown') {
    return (
      <g>
        <polygon
          points="74,52 80,24 92,40 100,18 108,40 120,24 126,52"
          fill="#FACC15"
          stroke="#B45309"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="100" cy="40" r="4" fill="#EC4899" />
        <circle cx="84" cy="44" r="3" fill="#38BDF8" />
        <circle cx="116" cy="44" r="3" fill="#38BDF8" />
      </g>
    );
  }

  if (headId === 'unicorn-horn') {
    return (
      <g>
        <polygon points="100,12 89,52 111,52" fill="#FACC15" stroke="#D97706" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="94" y1="30" x2="106" y2="26" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="91" y1="42" x2="109" y2="38" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="86" cy="52" r="7" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.5" />
        <circle cx="114" cy="52" r="7" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1.5" />
      </g>
    );
  }

  return null;
}

/**
 * Face slot gear aligned cleanly to the active buddy's eyeY.
 */
function BuddyFaceEquipmentLayer({ faceId, eyeY = 88 }) {
  if (!faceId) return null;

  if (faceId === 'cool-glasses') {
    return (
      <g>
        <rect x="64" y={eyeY - 11} width="31" height="20" rx="5" fill="#0F172A" stroke="#020617" strokeWidth="2.2" />
        <rect x="105" y={eyeY - 11} width="31" height="20" rx="5" fill="#0F172A" stroke="#020617" strokeWidth="2.2" />
        <rect x="95" y={eyeY - 6} width="10" height="5" fill="#0F172A" />
        {/* Crisp pixel shine stripes */}
        <line x1="70" y1={eyeY - 6} x2="77" y2={eyeY + 3} stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="111" y1={eyeY - 6} x2="118" y2={eyeY + 3} stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    );
  }

  if (faceId === 'magic-glasses') {
    return (
      <g>
        <circle cx="82" cy={eyeY} r="14" fill="#BAE6FD" fillOpacity="0.45" stroke="#45315D" strokeWidth="2.8" />
        <circle cx="118" cy={eyeY} r="14" fill="#BAE6FD" fillOpacity="0.45" stroke="#45315D" strokeWidth="2.8" />
        <path d={`M96 ${eyeY - 1} Q100 ${eyeY - 5} 104 ${eyeY - 1}`} stroke="#EC4899" strokeWidth="2.8" fill="none" />
        <circle cx="77" cy={eyeY - 6} r="2.6" fill="#FFFFFF" opacity="0.85" />
        <circle cx="113" cy={eyeY - 6} r="2.6" fill="#FFFFFF" opacity="0.85" />
      </g>
    );
  }

  if (faceId === 'cute-glasses') {
    return (
      <g>
        <circle cx="82" cy={eyeY} r="13.5" fill="#FCE7F3" fillOpacity="0.42" stroke="#EC4899" strokeWidth="3" />
        <circle cx="118" cy={eyeY} r="13.5" fill="#FCE7F3" fillOpacity="0.42" stroke="#EC4899" strokeWidth="3" />
        <line x1="95.5" y1={eyeY} x2="104.5" y2={eyeY} stroke="#EC4899" strokeWidth="3" />
        <circle cx="67" cy={eyeY - 8} r="3" fill="#FACC15" />
        <circle cx="133" cy={eyeY - 8} r="3" fill="#FACC15" />
      </g>
    );
  }

  if (faceId === 'space-glasses') {
    return (
      <g>
        <rect x="64" y={eyeY - 11} width="72" height="22" rx="11" fill="#06B6D4" fillOpacity="0.55" stroke="#1E3A8A" strokeWidth="2.8" />
        <path d={`M72 ${eyeY - 5} H110`} stroke="#E0F2FE" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
      </g>
    );
  }

  return null;
}

/**
 * Accessory, Pet & Special Effect overlays rendered cleanly without clipping.
 */
function BuddyExtraEquipmentLayer({ accessoryId, petId, effectId }) {
  return (
    <g>
      {accessoryId === 'magic-wand' && (
        <g transform="translate(148 122) rotate(18)">
          <rect x="0" y="14" width="5" height="34" rx="2.5" fill="#EC4899" stroke="#9D174D" strokeWidth="1.5" />
          <polygon
            points="2.5,-2 5.5,5 13,5.5 7,10 9,17 2.5,13 -4,17 -2,10 -8,5.5 -0.5,5"
            fill="#FACC15"
            stroke="#D97706"
            strokeWidth="1.6"
          />
        </g>
      )}

      {accessoryId === 'golden-star' && (
        <g>
          <polygon
            points="118,136 121,142 128,143 123,147 124.5,154 118,150.5 111.5,154 113,147 108,143 115,142"
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth="1.8"
          />
        </g>
      )}

      {petId === 'bunny-friend' && (
        <g transform="translate(152 158)">
          <ellipse cx="18" cy="48" rx="14" ry="4" fill="#1E1B4B" opacity="0.16" />
          <rect x="8" y="4" width="7" height="16" rx="3.5" fill="#FFFFFF" stroke="#E5D5F2" strokeWidth="1.6" />
          <rect x="21" y="4" width="7" height="16" rx="3.5" fill="#FFFFFF" stroke="#E5D5F2" strokeWidth="1.6" />
          <ellipse cx="18" cy="24" rx="14" ry="12" fill="#FFFFFF" stroke="#E5D5F2" strokeWidth="1.8" />
          <ellipse cx="18" cy="39" rx="11" ry="9" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.6" />
          <circle cx="13" cy="23" r="2" fill="#231D3F" />
          <circle cx="23" cy="23" r="2" fill="#231D3F" />
          <circle cx="18" cy="26" r="1.6" fill="#F472B6" />
        </g>
      )}

      {effectId === 'rainbow-aura' && (
        <g>
          <path d="M22 104 L25 111 L32 114 L25 117 L22 124 L19 117 L12 114 L19 111 Z" fill="#FACC15" />
          <path d="M178 96 L181 103 L188 106 L181 109 L178 116 L175 109 L168 106 L175 103 Z" fill="#38BDF8" />
          <circle cx="32" cy="144" r="4" fill="#F472B6" opacity="0.85" />
          <circle cx="168" cy="146" r="4.5" fill="#A855F7" opacity="0.85" />
        </g>
      )}

      {effectId === 'confetti-sparkle' && (
        <g>
          <circle cx="26" cy="48" r="4" fill="#EC4899" />
          <rect x="168" y="42" width="7" height="7" rx="2" transform="rotate(20 168 42)" fill="#FACC15" />
          <circle cx="174" cy="128" r="3.8" fill="#22C55E" />
          <rect x="24" y="132" width="6" height="6" rx="2" transform="rotate(-18 24 132)" fill="#38BDF8" />
          <path d="M158 76 L160 81 L165 83 L160 85 L158 90 L156 85 L151 83 L156 81 Z" fill="#A855F7" />
        </g>
      )}
    </g>
  );
}

/**
 * Combined front equipment stack for BuddyCharacter (viewBox 0 0 200 225).
 */
export function BuddyFrontEquipmentLayer({ equipped = {}, eyeY = 88 }) {
  return (
    <g>
      <BuddyOutfitLayer
        outfitId={equipped?.outfit}
        hasBackStraps={equipped?.back === 'rainbow-backpack' || equipped?.back === 'pip-backpack'}
      />
      <BuddyHeadEquipmentLayer headId={equipped?.head} />
      <BuddyFaceEquipmentLayer faceId={equipped?.face} eyeY={eyeY} />
      <BuddyExtraEquipmentLayer
        accessoryId={equipped?.accessory}
        petId={equipped?.pet}
        effectId={equipped?.effect}
      />
    </g>
  );
}

/**
 * Scaled equipment overlays for BuddyPortrait (viewBox 0 0 140 140).
 */
export function PortraitEquipmentLayer({ equipped = {}, eyeY = 74 }) {
  const headId = equipped?.head;
  const faceId = equipped?.face;
  const outfitId = equipped?.outfit;

  return (
    <g>
      {/* Outfit collar tint on portrait shoulders */}
      {outfitId && (
        <path
          d="M22 140 C26 112 114 112 118 140 Z"
          fill={
            outfitId === 'hero-suit'
              ? '#2563EB'
              : outfitId === 'space-suit'
                ? '#F8FAFC'
                : outfitId === 'unicorn-dress'
                  ? '#E9D5FF'
                  : outfitId === 'dino-hoodie'
                    ? '#6EE7B7'
                    : '#F472B6'
          }
          stroke={outfitId === 'space-suit' ? '#94A3B8' : 'none'}
          strokeWidth="2"
        />
      )}

      {/* Portrait Head gear */}
      {headId === 'star-explorer-cap' && (
        <g>
          <path d="M36 46 C40 22 100 22 104 46 Z" fill="#A78BFA" stroke="#4C1D95" strokeWidth="2" />
          <path d="M30 46 Q70 38 110 47 Q70 53 30 46 Z" fill="#EC4899" stroke="#4C1D95" strokeWidth="1.8" />
          <circle cx="70" cy="36" r="4" fill="#FACC15" />
        </g>
      )}
      {headId === 'bunny-cap' && (
        <g>
          <path d="M36 48 Q70 34 104 48" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" fill="none" />
          <rect x="40" y="10" width="14" height="32" rx="7" fill="#FFF5F9" stroke="#F472B6" strokeWidth="2" />
          <rect x="86" y="10" width="14" height="32" rx="7" fill="#FFF5F9" stroke="#F472B6" strokeWidth="2" />
        </g>
      )}
      {headId === 'star-headset' && (
        <g>
          <path d="M30 74 C28 32 112 32 110 74" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" fill="none" />
          <rect x="22" y="62" width="14" height="26" rx="7" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="2" />
          <rect x="104" y="62" width="14" height="26" rx="7" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="2" />
          <circle cx="29" cy="75" r="3" fill="#FACC15" />
          <circle cx="111" cy="75" r="3" fill="#FACC15" />
        </g>
      )}
      {headId === 'flower-crown' && (
        <g>
          <path d="M36 46 Q70 34 104 46" stroke="#4ADE80" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="46" cy="43" r="6.5" fill="#F472B6" />
          <circle cx="70" cy="37" r="7" fill="#FACC15" />
          <circle cx="94" cy="43" r="6.5" fill="#C084FC" />
        </g>
      )}
      {headId === 'royal-crown' && (
        <polygon points="48,42 54,18 63,32 70,12 77,32 86,18 92,42" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
      )}
      {headId === 'unicorn-horn' && (
        <polygon points="70,8 61,40 79,40" fill="#FACC15" stroke="#D97706" strokeWidth="1.8" />
      )}

      {/* Portrait Face glasses */}
      {faceId === 'cool-glasses' && (
        <g>
          <rect x="40" y={eyeY - 10} width="26" height="17" rx="4" fill="#0F172A" />
          <rect x="74" y={eyeY - 10} width="26" height="17" rx="4" fill="#0F172A" />
          <rect x="66" y={eyeY - 6} width="8" height="4" fill="#0F172A" />
          <line x1="45" y1={eyeY - 5} x2="51" y2={eyeY + 3} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="79" y1={eyeY - 5} x2="85" y2={eyeY + 3} stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {(faceId === 'magic-glasses' || faceId === 'cute-glasses') && (
        <g>
          <circle
            cx="52"
            cy={eyeY}
            r="11.5"
            fill={faceId === 'magic-glasses' ? '#BAE6FD' : '#FCE7F3'}
            fillOpacity="0.45"
            stroke={faceId === 'magic-glasses' ? '#45315D' : '#EC4899'}
            strokeWidth="2.4"
          />
          <circle
            cx="88"
            cy={eyeY}
            r="11.5"
            fill={faceId === 'magic-glasses' ? '#BAE6FD' : '#FCE7F3'}
            fillOpacity="0.45"
            stroke={faceId === 'magic-glasses' ? '#45315D' : '#EC4899'}
            strokeWidth="2.4"
          />
          <line x1="63.5" y1={eyeY} x2="76.5" y2={eyeY} stroke={faceId === 'magic-glasses' ? '#EC4899' : '#EC4899'} strokeWidth="2.4" />
        </g>
      )}
      {faceId === 'space-glasses' && (
        <rect x="40" y={eyeY - 10} width="60" height="18" rx="9" fill="#06B6D4" fillOpacity="0.55" stroke="#1E3A8A" strokeWidth="2.2" />
      )}
    </g>
  );
}
