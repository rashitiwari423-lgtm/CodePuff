import React from 'react';

export default function PipExplorer({ selectedWorld }) {
  const worldName = selectedWorld?.name || 'Math Valley';
  const worldEmoji = selectedWorld?.emoji || '🌸';

  return (
    <div className="pointer-events-none relative flex flex-col items-center select-none">
      {/* Speech Bubble */}
      <div className="relative mb-1.5 rounded-2xl border-2 border-[#E3D1FA] bg-[#FFFDF9]/96 px-3.5 py-2 shadow-[0_6px_18px_-4px_rgba(91,62,130,0.2)]">
        <p className="font-[var(--font-display)] text-xs font-bold whitespace-nowrap text-[#45315D] md:text-[13px]">
          Let&apos;s explore {worldName}! {worldEmoji}
        </p>
        <span
          aria-hidden="true"
          className="absolute -bottom-2 left-8 h-3.5 w-3.5 rotate-45 border-r-2 border-b-2 border-[#E3D1FA] bg-[#FFFDF9]"
        />
      </div>

      {/* Pip Explorer SVG with backpack & cheerful wave */}
      <div className="animate-puff-float-slow">
        <svg
          viewBox="0 0 180 185"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-[124px] drop-shadow-[0_10px_14px_rgba(69,49,93,0.2)] xl:w-[146px]"
          aria-label={`Pip your learning companion beside ${worldName}`}
        >
          {/* Soft Ground Shadow */}
          <ellipse cx="94" cy="172" rx="48" ry="8" fill="#45315D" opacity="0.2" />

          {/* Adventure Backpack & Bedroll behind Pip */}
          <g transform="translate(22, 82)">
            <rect
              x="8"
              y="18"
              width="38"
              height="48"
              rx="12"
              fill="#8D6EE6"
              stroke="#45315D"
              strokeWidth="2.8"
            />
            {/* Rolled Cream-Gold Sleeping Mat */}
            <rect
              x="2"
              y="6"
              width="46"
              height="16"
              rx="8"
              fill="#E5B982"
              stroke="#45315D"
              strokeWidth="2.6"
            />
            <circle cx="10" cy="14" r="3" fill="#B5844C" />
          </g>

          {/* Ears */}
          <path
            d="M72 64C60 32 64 12 77 11C89 10 94 31 90 61"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M75 56C67 34 70 19 77 18C84 18 87 33 84 55" fill="#FFC2DC" />

          <path
            d="M110 61C116 30 129 12 139 16C149 20 144 43 125 68"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M114 56C120 35 129 22 135 24C140 26 136 42 122 61" fill="#FFC2DC" />

          {/* Chubby Body */}
          <path
            d="M58 136C56 112 72 98 94 98C116 98 132 112 129 136C127 156 114 166 93 166C72 166 60 156 58 136Z"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="3"
          />
          {/* Feet */}
          <ellipse cx="77" cy="164" rx="13" ry="7" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />
          <ellipse cx="111" cy="164" rx="13" ry="7" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />

          {/* Waving Right Arm */}
          <path
            d="M124 114C137 104 146 95 144 86C142 79 132 82 124 94"
            fill="#FFF9F6"
            stroke="#45315D"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Lavender Scarf + Star Pin */}
          <path
            d="M64 104C78 114 110 114 123 103C125 110 120 119 111 122C95 126 76 125 65 117C61 114 60 107 64 104Z"
            fill="#A78BFA"
            stroke="#45315D"
            strokeWidth="2.8"
          />
          <path
            d="M94 114L96.5 119L102 120L98 124L99 129.5L94 126.5L89 129.5L90 124L86 120L91.5 119L94 114Z"
            fill="#FFD66B"
            stroke="#45315D"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Round Head */}
          <ellipse cx="94" cy="80" rx="35" ry="30" fill="#FFF9F6" stroke="#45315D" strokeWidth="3" />
          {/* Happy Eyes & Cheeks */}
          <ellipse cx="72" cy="86" rx="6" ry="3.8" fill="#FFB3D1" opacity="0.85" />
          <ellipse cx="116" cy="86" rx="6" ry="3.8" fill="#FFB3D1" opacity="0.85" />
          <path d="M76 81C78 76 84 76 86 81" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
          <path d="M102 81C104 76 110 76 112 81" stroke="#45315D" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="94" cy="85" rx="2.6" ry="1.8" fill="#F472B6" />
          <path d="M89.5 89C91 91.8 93 91.8 94 89.5C95 91.8 97 91.8 98.5 89" stroke="#45315D" strokeWidth="2.2" strokeLinecap="round" />

          {/* Explorer Goggles */}
          <path d="M62 66C74 60 114 60 126 67" stroke="#7A5648" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="80" cy="60" r="10.5" fill="#E8B87D" stroke="#45315D" strokeWidth="2.4" />
          <circle cx="80" cy="60" r="7" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.8" />
          <circle cx="109" cy="60" r="10.5" fill="#E8B87D" stroke="#45315D" strokeWidth="2.4" />
          <circle cx="109" cy="60" r="7" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.8" />
        </svg>
      </div>

      {/* Nameplate */}
      <div className="-mt-1 inline-flex items-center gap-1.5 rounded-full border-2 border-[#E3D1FA] bg-[#FFF9F3]/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#5B3E82] shadow-xs">
        <span className="h-2 w-2 rounded-full bg-[#68D391]" aria-hidden="true" />
        <span>Pip &bull; Your Learning Companion</span>
      </div>
    </div>
  );
}
