import React from 'react';

export function LogicGardenArt({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 280 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Floating Rock Underside */}
      <path
        d="M34 134C38 164 78 196 142 199C206 196 244 162 248 134L222 126H58L34 134Z"
        fill="#C9AD9E"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M84 146C92 174 118 192 142 196C155 182 162 162 160 144"
        fill="#B8988A"
      />
      <path d="M188 144C186 164 176 179 162 191" stroke="#45315D" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />

      {/* Lush Grassy Island Top */}
      <ellipse
        cx="141"
        cy="128"
        rx="112"
        ry="32"
        fill="#B8E09B"
        stroke="#45315D"
        strokeWidth="3"
      />
      <ellipse cx="141" cy="123" rx="98" ry="23" fill="#CEF0B4" />

      {/* Back Bushes */}
      <circle cx="72" cy="108" r="21" fill="#A6D988" stroke="#45315D" strokeWidth="2.6" />
      <circle cx="94" cy="100" r="18" fill="#B8E59A" stroke="#45315D" strokeWidth="2.6" />
      <circle cx="204" cy="106" r="22" fill="#A6D988" stroke="#45315D" strokeWidth="2.6" />
      <circle cx="182" cy="99" r="17" fill="#B8E59A" stroke="#45315D" strokeWidth="2.6" />

      {/* Flag Pole with </> */}
      <line x1="176" y1="30" x2="176" y2="96" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M176 32H224L214 44L224 56H176V32Z"
        fill="#F472B6"
        stroke="#45315D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <text
        x="198"
        y="48"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="12"
        fontWeight="800"
        fontFamily="Fredoka, sans-serif"
      >
        &lt;/&gt;
      </text>

      {/* Cute Pink Mushroom Cottage */}
      {/* Cottage Base */}
      <path
        d="M98 92H172V128C172 132 168 135 164 135H106C102 135 98 132 98 128V92Z"
        fill="#FFF6E8"
        stroke="#45315D"
        strokeWidth="3"
      />
      {/* Glowing Arched Door */}
      <path
        d="M124 135V112C124 104.8 129.4 99 136 99C142.6 99 148 104.8 148 112V135H124Z"
        fill="#FFD478"
        stroke="#45315D"
        strokeWidth="2.6"
      />
      <circle cx="142" cy="119" r="2.2" fill="#8C581A" />
      {/* Cute Window */}
      <circle cx="111" cy="112" r="5.5" fill="#BEE7FF" stroke="#45315D" strokeWidth="2.2" />
      <circle cx="160" cy="112" r="5.5" fill="#BEE7FF" stroke="#45315D" strokeWidth="2.2" />

      {/* Mushroom Roof */}
      <path
        d="M84 96C84 66 107 49 135 49C163 49 186 66 186 96C186 101 180 103 174 102C150 97 120 97 96 102C90 103 84 101 84 96Z"
        fill="#FF98C3"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Cream Mushroom Spots */}
      <ellipse cx="114" cy="70" rx="8" ry="6" fill="#FFF7EE" opacity="0.92" />
      <ellipse cx="154" cy="73" rx="7" ry="5.5" fill="#FFF7EE" opacity="0.92" />
      <circle cx="135" cy="59" r="4.5" fill="#FFF7EE" opacity="0.92" />

      {/* Stepping Stones */}
      <ellipse cx="136" cy="144" rx="11" ry="4.5" fill="#EFE2D3" stroke="#45315D" strokeWidth="2" />
      <ellipse cx="144" cy="153" rx="9" ry="3.8" fill="#EFE2D3" stroke="#45315D" strokeWidth="2" />

      {/* Flowers & Tiny Sparkles */}
      <g>
        <circle cx="62" cy="128" r="5" fill="#FFB7D5" stroke="#45315D" strokeWidth="1.8" />
        <circle cx="62" cy="128" r="2" fill="#FFE68A" />
        <circle cx="75" cy="134" r="4.5" fill="#DCCBFF" stroke="#45315D" strokeWidth="1.8" />
        <circle cx="212" cy="128" r="5" fill="#FFB7D5" stroke="#45315D" strokeWidth="1.8" />
        <circle cx="212" cy="128" r="2" fill="#FFE68A" />
        <circle cx="198" cy="136" r="4.5" fill="#FFE68A" stroke="#45315D" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

export function LoopLakeArt({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Floating Rock Base */}
      <path
        d="M36 126C42 158 84 190 144 193C204 190 242 156 246 126L218 118H62L36 126Z"
        fill="#B5A4C4"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M182 138C180 158 172 175 158 186" stroke="#45315D" strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />

      {/* Grassy Rim */}
      <ellipse cx="141" cy="120" rx="110" ry="31" fill="#A9DB98" stroke="#45315D" strokeWidth="3" />

      {/* Magical Blue Lake */}
      <ellipse cx="141" cy="119" rx="88" ry="22" fill="#8CD7FF" stroke="#45315D" strokeWidth="2.5" />
      <ellipse cx="137" cy="117" rx="70" ry="15" fill="#BEEBFF" opacity="0.7" />

      {/* Sparkling Waterfall spilling off the left front edge */}
      <path
        d="M66 128C58 145 57 168 60 189H89C87 169 88 147 92 132L66 128Z"
        fill="#8CD7FF"
        stroke="#45315D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M74 134C71 151 70 170 72 187" stroke="#E5F7FF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M83 136C80 151 80 168 82 184" stroke="#E5F7FF" strokeWidth="2" strokeLinecap="round" />
      {/* Mist Puff */}
      <ellipse cx="74" cy="190" rx="22" ry="6.5" fill="#EBF8FF" opacity="0.92" />

      {/* Loop Flag */}
      <line x1="194" y1="30" x2="194" y2="104" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M194 32H238L229 44L238 56H194V32Z"
        fill="#EC549D"
        stroke="#45315D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <text
        x="213"
        y="49"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="14"
        fontWeight="800"
      >
        ↻
      </text>

      {/* Glowing Loop Portal Arch */}
      <path
        d="M110 107C110 79 124 62 142 62C160 62 174 79 174 107"
        stroke="#5D74B3"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M110 107C110 79 124 62 142 62C160 62 174 79 174 107"
        stroke="#DFF4FF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="142" cy="87" r="15" fill="#70C7FF" opacity="0.35" />
      <circle cx="142" cy="87" r="10" fill="#BCE8FF" stroke="#4D8CE0" strokeWidth="2" />
      <text x="142" y="92" textAnchor="middle" fill="#36629B" fontSize="13" fontWeight="800">
        ↻
      </text>

      {/* Lily Pads & Pink Lotus */}
      <ellipse cx="98" cy="118" rx="14" ry="6" fill="#8CD485" stroke="#45315D" strokeWidth="2" />
      <circle cx="98" cy="114" r="5" fill="#FFB3D1" stroke="#45315D" strokeWidth="1.8" />
      <ellipse cx="192" cy="122" rx="15" ry="6" fill="#8CD485" stroke="#45315D" strokeWidth="2" />
      <circle cx="192" cy="117" r="5.5" fill="#FFB3D1" stroke="#45315D" strokeWidth="1.8" />

      {/* Tiny Blue Crystals */}
      <path d="M52 110L57 94L63 110L57 115L52 110Z" fill="#9AD9FF" stroke="#3D6BA8" strokeWidth="2" />
      <path d="M220 112L225 97L230 112L225 116L220 112Z" fill="#9AD9FF" stroke="#3D6BA8" strokeWidth="2" />
    </svg>
  );
}

export function FunctionForestArt({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 280 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Floating Rock Base */}
      <path
        d="M38 134C46 164 84 194 142 197C200 194 238 164 244 134L216 125H64L38 134Z"
        fill="#A491BC"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Grassy Rim */}
      <ellipse cx="141" cy="129" rx="108" ry="30" fill="#97CE9E" stroke="#45315D" strokeWidth="3" />

      {/* Small Side Pine Trees */}
      <path d="M58 118L74 82L90 118H58Z" fill="#8CC59A" stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M196 118L212 84L228 118H196Z" fill="#8CC59A" stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />

      {/* Flag f() */}
      <line x1="184" y1="22" x2="184" y2="82" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M184 24H228L219 36L228 48H184V24Z"
        fill="#EC549D"
        stroke="#45315D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <text
        x="204"
        y="41"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="12"
        fontWeight="800"
        fontFamily="Fredoka, sans-serif"
      >
        f()
      </text>

      {/* Enchanted Tree Trunk */}
      <path
        d="M114 132C118 112 118 92 112 78H166C160 94 160 112 166 132C152 137 128 137 114 132Z"
        fill="#9C736B"
        stroke="#45315D"
        strokeWidth="3"
      />
      {/* Glowing Treehouse Door */}
      <path
        d="M129 134V112C129 105 133.5 100 139.5 100C145.5 100 150 105 150 112V134H129Z"
        fill="#FFD478"
        stroke="#45315D"
        strokeWidth="2.5"
      />

      {/* Purple Magical Canopy */}
      <circle cx="105" cy="68" r="28" fill="#B593EE" stroke="#45315D" strokeWidth="2.8" />
      <circle cx="174" cy="68" r="27" fill="#B593EE" stroke="#45315D" strokeWidth="2.8" />
      <circle cx="140" cy="52" r="34" fill="#CBAEFF" stroke="#45315D" strokeWidth="2.8" />
      <ellipse cx="140" cy="46" rx="22" ry="12" fill="#E1D2FF" opacity="0.7" />

      {/* Hanging Warm Lanterns */}
      <line x1="94" y1="88" x2="94" y2="100" stroke="#45315D" strokeWidth="2" />
      <circle cx="94" cy="103" r="5" fill="#FFE28A" stroke="#45315D" strokeWidth="2" />
      <line x1="184" y1="88" x2="184" y2="100" stroke="#45315D" strokeWidth="2" />
      <circle cx="184" cy="103" r="5" fill="#FFE28A" stroke="#45315D" strokeWidth="2" />

      {/* Tiny Crystals */}
      <path d="M52 128L57 113L62 128L57 132L52 128Z" fill="#9AD9FF" stroke="#3D6BA8" strokeWidth="2" />
      <path d="M214 128L219 113L224 128L219 132L214 128Z" fill="#FF98C3" stroke="#9A2D63" strokeWidth="2" />
    </svg>
  );
}

export function AlgorithmCastleArt({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Waterfall from underside */}
      <path
        d="M84 156C81 172 82 186 84 196H105C104 184 104 170 107 156H84Z"
        fill="#8CD7FF"
        stroke="#45315D"
        strokeWidth="2.4"
      />
      <path d="M93 162V193" stroke="#E5F7FF" strokeWidth="3" strokeLinecap="round" />

      {/* Floating Rock */}
      <path
        d="M34 124C40 156 82 186 142 190C202 186 242 156 248 124L220 116H60L34 124Z"
        fill="#B6A0CC"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Grassy Platform */}
      <ellipse cx="141" cy="119" rx="112" ry="30" fill="#B6E0A6" stroke="#45315D" strokeWidth="3" />

      {/* Purple Graph Flag */}
      <line x1="186" y1="22" x2="186" y2="74" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M186 24H230L221 36L230 48H186V24Z"
        fill="#9462E5"
        stroke="#45315D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="201" cy="36" r="2.5" fill="#FFFFFF" />
      <circle cx="212" cy="31" r="2.2" fill="#FFFFFF" />
      <circle cx="212" cy="41" r="2.2" fill="#FFFFFF" />
      <path d="M201 36L212 31M201 36L212 41" stroke="#FFFFFF" strokeWidth="1.6" />

      {/* Castle Left Tower */}
      <rect x="82" y="64" width="28" height="58" fill="#F9ECFA" stroke="#45315D" strokeWidth="2.8" />
      <path d="M78 66L96 34L114 66H78Z" fill="#9A78E0" stroke="#45315D" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Castle Right Tower */}
      <rect x="170" y="64" width="28" height="58" fill="#F9ECFA" stroke="#45315D" strokeWidth="2.8" />
      <path d="M166 66L184 34L202 66H166Z" fill="#9A78E0" stroke="#45315D" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Main Keep */}
      <rect x="108" y="72" width="64" height="52" fill="#FFF7EE" stroke="#45315D" strokeWidth="2.8" />
      {/* Center Tall Spire */}
      <rect x="126" y="46" width="28" height="30" fill="#F9ECFA" stroke="#45315D" strokeWidth="2.8" />
      <path d="M122 48L140 16L158 48H122Z" fill="#B593EE" stroke="#45315D" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Castle Gate */}
      <path
        d="M128 124V100C128 93.4 133.4 88 140 88C146.6 88 152 93.4 152 100V124H128Z"
        fill="#A485C9"
        stroke="#45315D"
        strokeWidth="2.6"
      />
      <circle cx="96" cy="84" r="4" fill="#FFD478" stroke="#45315D" strokeWidth="2" />
      <circle cx="184" cy="84" r="4" fill="#FFD478" stroke="#45315D" strokeWidth="2" />
    </svg>
  );
}

export function BugBossArt({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 280 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Darker Purple Floating Island Base */}
      <path
        d="M36 132C44 162 84 192 142 195C200 192 238 162 246 132L218 122H62L36 132Z"
        fill="#7E61A8"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Arena Floor */}
      <ellipse cx="141" cy="124" rx="108" ry="30" fill="#684B91" stroke="#45315D" strokeWidth="3" />
      <ellipse cx="141" cy="123" rx="80" ry="20" fill="#8061AC" stroke="#45315D" strokeWidth="2" />

      {/* Glowing Purple & Pink Crystals */}
      <path d="M56 120L64 88L74 118L65 125L56 120Z" fill="#D58CFF" stroke="#45315D" strokeWidth="2.4" />
      <path d="M72 124L79 102L86 122L79 128L72 124Z" fill="#FF98C3" stroke="#45315D" strokeWidth="2.2" />
      <path d="M206 120L215 90L224 120L215 126L206 120Z" fill="#D58CFF" stroke="#45315D" strokeWidth="2.4" />

      {/* Bug Crest Flag */}
      <line x1="186" y1="30" x2="186" y2="108" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M186 32H228L219 44L228 56H186V32Z"
        fill="#7A52C7"
        stroke="#45315D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="205" cy="44" r="5" fill="#FFFFFF" />
      <circle cx="203.5" cy="43" r="1" fill="#45315D" />
      <circle cx="206.5" cy="43" r="1" fill="#45315D" />

      {/* Cute NOT-Scary Chubby Bug Boss */}
      <g transform="translate(94, 52)">
        {/* Cute wings */}
        <ellipse cx="15" cy="42" rx="14" ry="9" transform="rotate(-22 15 42)" fill="#D2B6FF" stroke="#45315D" strokeWidth="2.5" />
        <ellipse cx="75" cy="42" rx="14" ry="9" transform="rotate(22 75 42)" fill="#D2B6FF" stroke="#45315D" strokeWidth="2.5" />
        {/* Round Chubby Bug Body */}
        <ellipse cx="45" cy="48" rx="31" ry="26" fill="#4B316B" stroke="#311E49" strokeWidth="3" />
        {/* Tiny Ears / Horns */}
        <path d="M24 28L18 15L32 23" fill="#4B316B" stroke="#311E49" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M66 28L72 15L58 23" fill="#4B316B" stroke="#311E49" strokeWidth="2.6" strokeLinejoin="round" />
        {/* Tiny Gold Crown */}
        <path
          d="M33 24L36 12L45 19L54 12L57 24H33Z"
          fill="#FFD66B"
          stroke="#45315D"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Cute Glowing Eyes & Smile */}
        <ellipse cx="33" cy="48" rx="4.5" ry="5" fill="#FFE68A" />
        <ellipse cx="57" cy="48" rx="4.5" ry="5" fill="#FFE68A" />
        <circle cx="34" cy="47" r="1.6" fill="#FFFFFF" />
        <circle cx="58" cy="47" r="1.6" fill="#FFFFFF" />
        <ellipse cx="25" cy="54" rx="4" ry="2.2" fill="#FF8EC0" opacity="0.85" />
        <ellipse cx="65" cy="54" rx="4" ry="2.2" fill="#FF8EC0" opacity="0.85" />
        <path d="M40 55C43 58 47 58 50 55" stroke="#FFC7E1" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function MagicCodeLabArt({ className = 'w-full h-auto' }) {
  return (
    <svg
      viewBox="0 0 280 215"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Floating Rock Base */}
      <path
        d="M38 134C46 164 84 194 142 197C200 194 238 164 244 134L216 125H64L38 134Z"
        fill="#A491BC"
        stroke="#45315D"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Grassy Aqua-Lavender Platform */}
      <ellipse cx="141" cy="128" rx="108" ry="30" fill="#B5E5E0" stroke="#45315D" strokeWidth="3" />
      <ellipse cx="141" cy="123" rx="92" ry="21" fill="#D2F3EF" />

      {/* Coding Flag */}
      <line x1="194" y1="30" x2="194" y2="108" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M194 32H236L227 44L236 56H194V32Z"
        fill="#52B2F5"
        stroke="#45315D"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <text
        x="213"
        y="48"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="800"
        fontFamily="Fredoka, sans-serif"
      >
        {'</>'}
      </text>

      {/* Cute Giant Magic Coding Laptop */}
      <rect x="86" y="48" width="96" height="66" rx="12" fill="#7A61A8" stroke="#45315D" strokeWidth="3" />
      <rect x="94" y="56" width="80" height="50" rx="7" fill="#2E2147" />
      <text
        x="134"
        y="86"
        textAnchor="middle"
        fill="#FFD66B"
        fontSize="20"
        fontWeight="800"
        fontFamily="monospace"
      >
        {'{✨}'}
      </text>
      <path
        d="M72 114H196L184 128H84L72 114Z"
        fill="#B9A0F5"
        stroke="#45315D"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Glowing Sky Crystals */}
      <path d="M56 122L62 98L69 122L62 127L56 122Z" fill="#8BD0FA" stroke="#36629B" strokeWidth="2" />
      <path d="M214 122L220 100L226 122L220 127L214 122Z" fill="#FF98C3" stroke="#9A2D63" strokeWidth="2" />
    </svg>
  );
}

export function WorldArtById({ worldId, className = 'w-full h-auto' }) {
  switch (worldId) {
    case 'logic-garden':
      return <LogicGardenArt className={className} />;
    case 'loop-lake':
      return <LoopLakeArt className={className} />;
    case 'function-forest':
      return <FunctionForestArt className={className} />;
    case 'algorithm-castle':
      return <AlgorithmCastleArt className={className} />;
    case 'bug-boss-arena':
      return <BugBossArt className={className} />;
    case 'magic-code-lab':
      return <MagicCodeLabArt className={className} />;
    default:
      return <LogicGardenArt className={className} />;
  }
}
