import React from 'react';
import {
  BlossomFlowerIcon,
  CrystalIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';

/**
 * Lightweight fantasy adventure illustration panel for the left side of Login & Sign Up.
 * Displays Pip in a soft pastel meadow with clouds, flowers, stars, tiny crystals, and an XP badge.
 */
export default function AuthScenePanel({
  speechText = "Welcome back, Coder! 💗",
  selectedCharacter = null,
}) {
  const SelectedIcon = selectedCharacter?.Icon;

  return (
    <div className="relative flex h-full flex-col items-center justify-between overflow-hidden rounded-[2rem] border-3 border-[#E6D8FA] bg-[#F5ECFF] px-6 py-6 shadow-[0_14px_34px_-10px_rgba(91,62,130,0.2)] lg:min-h-[480px] lg:py-7">
      {/* Soft Pastel Sky & Hill Backdrop (lightweight vector scenery) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Curved Soft Cream Sky Band */}
        <svg
          viewBox="0 0 420 260"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 h-[62%] w-full"
        >
          <path
            d="M0 0H420V200C340 232 250 185 160 212C90 233 35 218 0 198V0Z"
            fill="#FFF5FA"
          />
        </svg>

        {/* Decorative Clouds */}
        <TinyCloudIcon className="animate-puff-cloud absolute top-14 left-4 w-20 opacity-90" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-16 right-5 w-16 opacity-85" />

        {/* Twinkling Stars */}
        <StarSparkleIcon className="animate-puff-twinkle absolute top-8 left-[46%] h-4 w-4" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-24 left-10 h-5 w-5"
          fill="#CFEFFF"
          stroke="#36629B"
        />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-28 right-12 h-4 w-4"
          fill="#FFC7E1"
          stroke="#B82D6F"
        />

        {/* Soft Pastel Meadow Mound at Bottom */}
        <svg
          viewBox="0 0 420 170"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[150px] w-full"
        >
          <path
            d="M0 78C95 28 215 32 315 68C365 86 396 82 420 72V170H0V78Z"
            fill="#CEEBB4"
          />
          <path
            d="M0 105C110 72 260 76 420 108V170H0V105Z"
            fill="#BAE09E"
          />
        </svg>

        {/* Flowers & Tiny Blue Crystals along Meadow */}
        <CrystalIcon className="absolute bottom-7 left-7 h-7 w-7 opacity-95" />
        <CrystalIcon className="absolute right-8 bottom-9 h-6 w-6 opacity-90" />
        <BlossomFlowerIcon className="absolute bottom-14 left-16 h-6 w-6" />
        <BlossomFlowerIcon
          className="absolute right-16 bottom-6 h-6 w-6"
          petalColor="#DCCBFF"
        />
        <BlossomFlowerIcon
          className="absolute bottom-4 left-[44%] h-5 w-5"
          petalColor="#FFE68A"
        />
      </div>

      {/* Top Row: Optional Starter Character Preview */}
      <div className="relative z-10 flex min-h-[28px] w-full items-center justify-end gap-2">
        {SelectedIcon && (
          <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#F4B3D1] bg-[#FFF9F3] py-0.5 pr-3 pl-1 shadow-xs">
            <SelectedIcon className="h-6 w-6" />
            <span className="font-[var(--font-display)] text-xs font-bold text-[#B82D6F]">
              {selectedCharacter.label}
            </span>
          </div>
        )}
      </div>

      {/* Center: Cute Pip Character + Speech Bubble */}
      <div className="relative z-10 my-4 flex flex-col items-center">
        <div className="relative mb-2 rounded-2xl border-2 border-[#E3D1FA] bg-[#FFF9F3] px-4 py-2 text-center shadow-[0_6px_16px_-4px_rgba(91,62,130,0.16)]">
          <p className="font-[var(--font-display)] text-xs font-bold text-[#45315D] md:text-sm">
            {speechText}
          </p>
          <span
            aria-hidden="true"
            className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#E3D1FA] bg-[#FFF9F3]"
          />
        </div>

        <div className="animate-puff-float-slow">
          <svg
            viewBox="0 0 210 205"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-[178px] drop-shadow-[0_10px_14px_rgba(69,49,93,0.18)] lg:w-[200px]"
            aria-label="Pip welcoming you to Puffland"
          >
            {/* Soft Shadow */}
            <ellipse cx="105" cy="188" rx="58" ry="9" fill="#45315D" opacity="0.18" />

            {/* Ears */}
            <path
              d="M80 72C67 36 72 14 86 13C99 12 105 35 100 68"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path d="M84 63C75 39 78 22 86 21C94 21 97 38 93 62" fill="#FFC2DC" />

            <path
              d="M122 68C129 34 143 14 155 18C166 22 160 48 138 75"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path d="M127 62C133 39 144 25 150 27C156 29 151 47 135 67" fill="#FFC2DC" />

            {/* Chubby Body */}
            <path
              d="M66 148C64 122 82 106 105 106C128 106 146 122 143 148C140 170 126 181 104 181C82 181 68 170 66 148Z"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3.2"
            />
            <ellipse cx="105" cy="154" rx="22" ry="17" fill="#FFF0F6" />

            {/* Feet */}
            <ellipse cx="86" cy="180" rx="14" ry="8" fill="#FFF9F6" stroke="#45315D" strokeWidth="3" />
            <ellipse cx="123" cy="180" rx="14" ry="8" fill="#FFF9F6" stroke="#45315D" strokeWidth="3" />

            {/* Left Paw holding glowing star */}
            <path
              d="M68 134C54 126 48 118 52 109C56 101 66 106 72 117"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M52 91L55 99L63 100L57 105L58.5 113L52 109L45.5 113L47 105L41 100L49 99L52 91Z"
              fill="#FFD66B"
              stroke="#B9781D"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Waving Right Paw */}
            <path
              d="M139 124C153 113 162 103 159 94C156 86 146 90 138 103"
              fill="#FFF9F6"
              stroke="#45315D"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Lavender Scarf + Star */}
            <path
              d="M72 112C88 124 122 124 137 112C139 119 134 129 124 132C106 137 86 136 74 127C69 123 68 116 72 112Z"
              fill="#A78BFA"
              stroke="#45315D"
              strokeWidth="3"
            />
            <path
              d="M105 123L108 129L114 130L109.5 134.5L110.5 141L105 137.5L99.5 141L100.5 134.5L96 130L102 129L105 123Z"
              fill="#FFD66B"
              stroke="#45315D"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Head */}
            <ellipse cx="105" cy="88" rx="38" ry="33" fill="#FFF9F6" stroke="#45315D" strokeWidth="3.2" />
            <ellipse cx="81" cy="95" rx="6.5" ry="4" fill="#FFB3D1" opacity="0.85" />
            <ellipse cx="129" cy="95" rx="6.5" ry="4" fill="#FFB3D1" opacity="0.85" />
            <path d="M85 89C87 83 94 83 96 89" stroke="#45315D" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M114 89C116 83 123 83 125 89" stroke="#45315D" strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="105" cy="94" rx="2.8" ry="2" fill="#F472B6" />
            <path d="M100 98.5C102 101.5 104 101.5 105 99C106 101.5 108 101.5 110 98.5" stroke="#45315D" strokeWidth="2.4" strokeLinecap="round" />

            {/* Explorer Goggles */}
            <path d="M70 72C84 65 126 65 140 73" stroke="#7A5648" strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="89" cy="65" r="11.5" fill="#E8B87D" stroke="#45315D" strokeWidth="2.6" />
            <circle cx="89" cy="65" r="7.5" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.8" />
            <circle cx="121" cy="65" r="11.5" fill="#E8B87D" stroke="#45315D" strokeWidth="2.6" />
            <circle cx="121" cy="65" r="7.5" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.8" />
          </svg>
        </div>
      </div>

      {/* Bottom Companion Label */}
      <div className="relative z-10 inline-flex items-center gap-1.5 rounded-full border-2 border-[#E3D1FA] bg-[#FFF9F3] px-3.5 py-1 text-xs font-extrabold text-[#5B3E82] shadow-xs">
        <span className="h-2 w-2 rounded-full bg-[#68D391]" aria-hidden="true" />
        <span>Pip &bull; Your Learning Companion</span>
      </div>
    </div>
  );
}
