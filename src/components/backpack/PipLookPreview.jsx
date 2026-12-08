import React from 'react';
import { Sparkles, X } from 'lucide-react';
import {
  BlossomFlowerIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';
import { BACKPACK_ITEMS } from '../../data/backpackItems';

const ITEM_MAP = Object.fromEntries(BACKPACK_ITEMS.map((item) => [item.id, item]));

function PipPreviewSceneSvg({ equippedItems, isReacting, reactionKey }) {
  const headItem = equippedItems?.head || null;
  const faceItem = equippedItems?.face || null;
  const backItem = equippedItems?.back || null;
  const petItem = equippedItems?.pet || null;

  return (
    <div
      data-theme-isolated="true"
      className="relative mx-auto w-full max-w-[330px] overflow-hidden rounded-[1.5rem] border border-[#E7D8FA] bg-gradient-to-b from-[#FCECF8] via-[#F7ECFF] to-[#E6F7DC] shadow-[inset_0_2px_10px_rgba(255,255,255,0.85)]"
    >
      {/* Subtle Pastel Sky Accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft blossom cluster top-left */}
        <svg viewBox="0 0 110 75" className="absolute -top-1 -left-2 h-16 w-24 opacity-85">
          <circle cx="18" cy="18" r="20" fill="#FBCFE8" />
          <circle cx="42" cy="14" r="16" fill="#F9A8D4" opacity="0.8" />
          <circle cx="24" cy="36" r="14" fill="#FDE2EF" />
          <circle cx="62" cy="10" r="12" fill="#FBCFE8" opacity="0.7" />
        </svg>
        <TinyCloudIcon className="animate-puff-cloud absolute top-4 right-3 w-16 opacity-80" />
        <StarSparkleIcon className="animate-puff-twinkle absolute top-14 left-5 h-4 w-4 opacity-80" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-24 right-6 h-4 w-4 opacity-75"
          fill="#DCEEFF"
          stroke="#5B7DB8"
        />
        <BlossomFlowerIcon className="absolute bottom-8 left-3 h-6 w-6 opacity-85" />
        <BlossomFlowerIcon
          className="absolute right-4 bottom-6 h-5 w-5 opacity-80"
          petalColor="#E2D3FA"
        />
      </div>

      {/* Happy Reaction Sparkle & Heart Burst */}
      {isReacting && (
        <div
          key={reactionKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
        >
          <span className="animate-puff-sparkle-pop absolute top-12 left-10 text-xl">
            ✨
          </span>
          <span className="animate-puff-sparkle-pop absolute top-9 right-12 text-xl">
            💗
          </span>
          <span className="animate-puff-sparkle-pop absolute top-28 left-7 text-lg">
            ⭐
          </span>
          <span className="animate-puff-sparkle-pop absolute top-24 right-8 text-lg">
            ✨
          </span>
        </div>
      )}

      <svg
        viewBox="0 0 320 315"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Pip character preview"
        className="relative z-10 h-auto w-full select-none"
      >
        <defs>
          <radialGradient id="pipSoftGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7DF" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#FFE1F2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFE1F2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground Meadow Platform */}
        <path
          d="M0 248 Q160 226 320 248 L320 315 L0 315 Z"
          fill="#CDEFA9"
        />
        <ellipse cx="160" cy="272" rx="132" ry="20" fill="#B9E48E" opacity="0.65" />

        {/* Soft Magical Glow Behind Pip */}
        <circle cx="145" cy="175" r="102" fill="url(#pipSoftGlow)" />

        {/* Ground Contact Shadow under Pip */}
        <ellipse cx="145" cy="272" rx="60" ry="10.5" fill="#45315D" opacity="0.16" />

        {/* Pet Shadow when active */}
        {petItem === 'bunny-friend' && (
          <ellipse cx="250" cy="274" rx="30" ry="7.5" fill="#45315D" opacity="0.15" />
        )}

        {/* Pip Character Group (Idle float or happy hop on equip) */}
        <g
          key={isReacting ? `hop-${reactionKey}` : 'idle'}
          className={isReacting ? 'animate-puff-pip-hop' : 'animate-puff-float-slow'}
          style={{ transformOrigin: '145px 265px' }}
        >
          {/* BACK SLOT: Rainbow Backpack (behind Pip's torso) */}
          {backItem === 'rainbow-backpack' && (
            <g>
              {/* Backpack top loop */}
              <path
                d="M72 174 C72 164 94 164 94 174"
                stroke="#45315D"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
              {/* Main pink bag peeking behind Pip */}
              <rect
                x="56"
                y="174"
                width="54"
                height="62"
                rx="18"
                transform="rotate(-8 83 205)"
                fill="#FF98C3"
                stroke="#45315D"
                strokeWidth="3.2"
              />
              {/* Rainbow stripes */}
              <path
                d="M59 194 L106 188"
                stroke="#FFD66B"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <path
                d="M60 202 L107 196"
                stroke="#8BD0FA"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              {/* Cream pocket */}
              <rect
                x="63"
                y="210"
                width="34"
                height="20"
                rx="8"
                transform="rotate(-8 80 220)"
                fill="#FFFDF9"
                stroke="#45315D"
                strokeWidth="2.4"
              />
              <circle cx="79" cy="220" r="3" fill="#EC549D" />
            </g>
          )}

          {/* Pip's Fluffy Bunny Tail */}
          <circle
            cx="93"
            cy="242"
            r="13"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />

          {/* Pip's Tall Bunny Ears */}
          <g>
            {/* Left Ear */}
            <path
              d="M114 96 C98 52 103 26 120 24 C136 22 142 51 136 93"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M117 87 C107 55 111 36 120 35 C129 34 133 53 128 85"
              fill="#FFC2DC"
            />
            {/* Right Ear */}
            <path
              d="M154 93 C158 51 168 22 184 25 C199 28 196 58 175 98"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M161 86 C165 54 173 35 181 37 C189 39 187 58 171 88"
              fill="#FFC2DC"
            />
          </g>

          {/* Pip's Chubby Full Body */}
          <path
            d="M100 224 C96 190 116 172 145 172 C174 172 194 190 190 224 C187 251 171 264 145 264 C119 264 103 251 100 224 Z"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3.4"
          />
          {/* Soft Cream-Pink Belly */}
          <ellipse cx="145" cy="232" rx="28" ry="23" fill="#FFF0F6" />

          {/* Standing Left Foot */}
          <ellipse
            cx="121"
            cy="264"
            rx="17"
            ry="10.5"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3.2"
          />
          <ellipse cx="121" cy="265" rx="7" ry="4" fill="#FFC7E1" />

          {/* Standing Right Foot */}
          <ellipse
            cx="169"
            cy="264"
            rx="17"
            ry="10.5"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3.2"
          />
          <ellipse cx="169" cy="265" rx="7" ry="4" fill="#FFC7E1" />

          {/* Left Arm/Paw */}
          <ellipse
            cx="99"
            cy="214"
            rx="13"
            ry="10"
            transform="rotate(-24 99 214)"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />
          {/* Right Arm/Paw (cheerful wave) */}
          <ellipse
            cx="191"
            cy="211"
            rx="13"
            ry="10"
            transform="rotate(24 191 211)"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />

          {/* Purple Adventure Collar / Scarf with Gold Star Badge */}
          <path
            d="M106 179 C124 192 166 192 184 179 C187 187 180 197 167 200 C149 204 126 203 111 196 C103 192 102 183 106 179 Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Backpack Front Strap when Rainbow Backpack equipped */}
          {backItem === 'rainbow-backpack' && (
            <path
              d="M109 184 C104 202 103 220 107 236"
              stroke="#7C5CD6"
              strokeWidth="8"
              strokeLinecap="round"
            />
          )}
          <path
            d="M145 190 L148 197 L156 198 L150 203 L152 211 L145 207 L138 211 L140 203 L134 198 L142 197 Z"
            fill="#FFD66B"
            stroke="#45315D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Pip's Round Head */}
          <ellipse
            cx="145"
            cy="137"
            rx="53"
            ry="44"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3.4"
          />
          {/* Soft Lavender Chin Shading */}
          <path
            d="M99 148 C104 166 122 178 145 178 C168 178 186 166 191 148 C179 162 162 169 145 169 C128 169 111 162 99 148 Z"
            fill="#EFE4FA"
            opacity="0.7"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="110" cy="147" rx="9" ry="5.5" fill="#FFB3D1" opacity="0.82" />
          <ellipse cx="180" cy="147" rx="9" ry="5.5" fill="#FFB3D1" opacity="0.82" />

          {/* Happy Eyes */}
          <circle cx="124" cy="134" r="5.5" fill="#45315D" />
          <circle cx="122" cy="132" r="2" fill="#FFFFFF" />
          <circle cx="166" cy="134" r="5.5" fill="#45315D" />
          <circle cx="164" cy="132" r="2" fill="#FFFFFF" />

          {/* Tiny Pink Nose & Smile */}
          <ellipse cx="145" cy="144" rx="3.8" ry="2.6" fill="#F472B6" />
          <path
            d="M138 150 C140.5 154 144 154 145 151 C146 154 149.5 154 152 150"
            stroke="#45315D"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* HEAD SLOT: Star Explorer Cap */}
          {headItem === 'star-explorer-cap' && (
            <g>
              <path
                d="M99 108 C101 73 189 73 191 108 Z"
                fill="#A78BFA"
                stroke="#45315D"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Visor Brim */}
              <path
                d="M91 107 C118 98 174 98 202 108 C205 110 205 114 200 116 C171 122 120 122 92 115 C88 113 88 109 91 107 Z"
                fill="#F472B6"
                stroke="#45315D"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Star Badge on Cap */}
              <path
                d="M145 79 L148 87 L157 88 L151 94 L152 102 L145 98 L138 102 L139 94 L133 88 L142 87 Z"
                fill="#FFD66B"
                stroke="#45315D"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* HEAD SLOT: Flower Crown */}
          {headItem === 'flower-crown' && (
            <g>
              <path
                d="M97 105 C118 92 172 92 193 105"
                stroke="#68D391"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Tiny leaves */}
              <ellipse cx="108" cy="100" rx="6" ry="3.5" transform="rotate(-25 108 100)" fill="#48BB78" />
              <ellipse cx="182" cy="100" rx="6" ry="3.5" transform="rotate(25 182 100)" fill="#48BB78" />
              {[
                { cx: 112, cy: 100, fill: '#FF98C3' },
                { cx: 145, cy: 93, fill: '#FFD66B' },
                { cx: 178, cy: 100, fill: '#B9A0F5' },
              ].map((flower, idx) => (
                <g key={idx}>
                  <circle
                    cx={flower.cx}
                    cy={flower.cy}
                    r="11"
                    fill={flower.fill}
                    stroke="#45315D"
                    strokeWidth="2.5"
                  />
                  <circle cx={flower.cx} cy={flower.cy} r="4" fill="#FFFDF9" />
                </g>
              ))}
            </g>
          )}

          {/* FACE SLOT: Magic Glasses */}
          {faceItem === 'magic-glasses' && (
            <g>
              {/* Temple Arms */}
              <path
                d="M93 128 L106 133"
                stroke="#EC549D"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M197 128 L184 133"
                stroke="#EC549D"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Left Lens */}
              <circle
                cx="124"
                cy="134"
                r="18"
                fill="#BCE6FF"
                fillOpacity="0.48"
                stroke="#45315D"
                strokeWidth="3.2"
              />
              {/* Right Lens */}
              <circle
                cx="166"
                cy="134"
                r="18"
                fill="#BCE6FF"
                fillOpacity="0.48"
                stroke="#45315D"
                strokeWidth="3.2"
              />
              {/* Bridge */}
              <path
                d="M142 134 C144 132 146 132 148 134"
                stroke="#45315D"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Lens Specular Shines */}
              <path
                d="M114 126 C116 122 121 121 124 123"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M156 126 C158 122 163 121 166 123"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>

        {/* PET SLOT: Mini Bunny Friend beside Pip */}
        {petItem === 'bunny-friend' && (
          <g className="animate-puff-float" style={{ animationDelay: '0.2s' }}>
            {/* Ears */}
            <ellipse
              cx="239"
              cy="208"
              rx="6"
              ry="14"
              transform="rotate(-8 239 208)"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.6"
            />
            <ellipse
              cx="259"
              cy="208"
              rx="6"
              ry="14"
              transform="rotate(8 259 208)"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.6"
            />
            <ellipse
              cx="239"
              cy="209"
              rx="3"
              ry="8"
              transform="rotate(-8 239 209)"
              fill="#FFC2DC"
            />
            <ellipse
              cx="259"
              cy="209"
              rx="3"
              ry="8"
              transform="rotate(8 259 209)"
              fill="#FFC2DC"
            />
            {/* Body */}
            <ellipse
              cx="249"
              cy="256"
              rx="17"
              ry="16"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.8"
            />
            {/* Pink Neck Bow */}
            <circle cx="249" cy="246" r="4" fill="#FF98C3" stroke="#45315D" strokeWidth="1.8" />
            {/* Head */}
            <circle
              cx="249"
              cy="229"
              r="18"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="2.8"
            />
            <circle cx="243" cy="227" r="2.3" fill="#45315D" />
            <circle cx="255" cy="227" r="2.3" fill="#45315D" />
            <ellipse cx="238" cy="233" rx="3.5" ry="2" fill="#FFB3D1" />
            <ellipse cx="260" cy="233" rx="3.5" ry="2" fill="#FFB3D1" />
            <ellipse cx="249" cy="231" rx="2" ry="1.5" fill="#F472B6" />
            <path
              d="M245 235 C247 238 251 238 253 235"
              stroke="#45315D"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function PipLookPreview({
  equippedItems,
  previewItem = null,
  isReacting = false,
  reactionKey = 0,
  onUnequipSlot,
}) {
  const activeChips = ['head', 'face', 'back', 'pet']
    .map((slot) => {
      const id = equippedItems?.[slot];
      return id && ITEM_MAP[id] ? { slot, item: ITEM_MAP[id] } : null;
    })
    .filter(Boolean);

  return (
    <aside className="rounded-[2rem] border-2 border-[#DFCEFA] bg-[#FFFDF9]/96 p-4 shadow-[0_14px_30px_-10px_rgba(78,56,118,0.16)] lg:sticky lg:top-6">
      {/* Ribbon Header: "Pip's Look ✨" */}
      <div className="mb-3 flex flex-col items-center gap-1.5">
        <div className="relative inline-flex items-center justify-center rounded-full border-2 border-[#CBB5F7] bg-gradient-to-r from-[#9F82F6] via-[#B494FA] to-[#9F82F6] px-6 py-1.5 shadow-[0_6px_14px_-4px_rgba(124,92,214,0.35)]">
          <h2 className="font-[var(--font-display)] text-lg font-bold tracking-wide text-white drop-shadow-xs">
            Pip&apos;s Look ✨
          </h2>
        </div>

        {previewItem && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-3 py-0.5 text-[11px] font-extrabold text-[#B82D6F]">
            <Sparkles className="h-3 w-3" />
            <span>Trying on {previewItem.name}</span>
          </span>
        )}
      </div>

      {/* Full-body Pip Character Preview Scene */}
      <PipPreviewSceneSvg
        equippedItems={equippedItems}
        isReacting={isReacting}
        reactionKey={reactionKey}
      />

      {/* Equipped Summary Section under Pip */}
      <div className="mt-3.5 rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] px-3.5 py-3 text-center">
        <h3 className="font-[var(--font-display)] text-sm font-bold text-[#45315D]">
          Pip&apos;s Look
        </h3>

        {activeChips.length > 0 ? (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
            {activeChips.map(({ slot, item }) => (
              <span
                key={slot}
                className="inline-flex items-center gap-1 rounded-full border border-[#DFCEFA] bg-[#FFFDF9] px-2.5 py-1 text-xs font-bold text-[#5B3E82] shadow-2xs"
              >
                <span aria-hidden="true">{item.chipIcon}</span>
                <span>{item.name}</span>
                {onUnequipSlot && !previewItem && (
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => onUnequipSlot(slot, item)}
                    className="ml-0.5 inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-[#8B73AF] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-1.5 text-xs font-semibold text-[#725B96]">
            Choose an item to dress up Pip! ✨
          </p>
        )}
      </div>
    </aside>
  );
}
