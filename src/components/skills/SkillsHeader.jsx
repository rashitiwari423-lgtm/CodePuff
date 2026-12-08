import React from 'react';
import pufflandSky from '../../assets/puffland-sky.jpg';
import { StarSparkleIcon } from '../common/GameIcon';
import { useTheme } from '../../context/ThemeContext';
import ThemeBackdrop from '../themes/ThemeBackdrop';

function PipWithLaptop() {
  return (
    <div className="shrink-0 select-none">
      <svg
        viewBox="0 0 185 155"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-[96px] drop-shadow-[0_6px_10px_rgba(69,49,93,0.16)] md:w-[116px]"
        aria-label="Pip holding a small laptop"
      >
        <ellipse cx="90" cy="142" rx="54" ry="7" fill="#45315D" opacity="0.14" />
        <path d="M54 54C44 27 48 11 58 10C68 9 72 26 69 52" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M56.5 47C50 28 52 17 58 16C64 16 66 28 64 46" fill="#FFC2DC" />
        <path d="M84 52C90 25 101 10 110 14C118 17 113 38 97 58" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M88 47C93 29 101 19 106 21C110 23 106 37 95 52" fill="#FFC2DC" />
        <path d="M42 114C40 92 54 80 73 80C92 80 105 92 103 114C101 131 89 139 72 139C55 139 44 131 42 114Z" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />
        <path d="M46 85C59 95 86 95 98 85C100 91 96 99 88 102C73 106 57 105 47 97C43 94 43 88 46 85Z" fill="#A78BFA" stroke="#45315D" strokeWidth="2.6" />
        <circle cx="72" cy="98" r="4" fill="#FFD66B" stroke="#45315D" strokeWidth="1.8" />
        <ellipse cx="73" cy="67" rx="30" ry="26" fill="#FFF9F6" stroke="#45315D" strokeWidth="2.8" />
        <ellipse cx="53" cy="72" rx="5.2" ry="3.2" fill="#FFB3D1" opacity="0.85" />
        <ellipse cx="93" cy="72" rx="5.2" ry="3.2" fill="#FFB3D1" opacity="0.85" />
        <path d="M57 67C59 62 64 62 66 67" stroke="#45315D" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M80 67C82 62 87 62 89 67" stroke="#45315D" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="73" cy="71" rx="2.2" ry="1.5" fill="#F472B6" />
        <path d="M69 75C70.5 77.5 72 77.5 73 75.5C74 77.5 75.5 77.5 77 75" stroke="#45315D" strokeWidth="2" strokeLinecap="round" />
        <path d="M45 54C57 48 89 48 101 55" stroke="#7A5648" strokeWidth="4.2" strokeLinecap="round" />
        <circle cx="60" cy="49" r="9" fill="#E8B87D" stroke="#45315D" strokeWidth="2.2" />
        <circle cx="60" cy="49" r="5.8" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.5" />
        <circle cx="86" cy="49" r="9" fill="#E8B87D" stroke="#45315D" strokeWidth="2.2" />
        <circle cx="86" cy="49" r="5.8" fill="#AEE2FF" stroke="#45315D" strokeWidth="1.5" />
        <g transform="translate(88, 92)">
          <path d="M2 40L24 48L76 41L54 33L2 40Z" fill="#977EC4" stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M24 44L76 37L68 2L16 9L24 44Z" fill="#7A61A8" stroke="#45315D" strokeWidth="2.4" strokeLinejoin="round" />
          <text x="45" y="29" textAnchor="middle" fill="#FFF9F3" fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif" transform="rotate(-8 45 29)">
            &lt;/&gt;
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function SkillsHeader() {
  const { themeId } = useTheme();
  return (
    <section className="relative overflow-hidden border-b border-[#E5DAFA] bg-[#F7ECFC]">
      {themeId === 'bunny' ? (
        <>
          <img
            src={pufflandSky}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-45 select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFFDF9]/55 via-[#FFFDF9]/40 to-[#FFFDF9]/55"
          />
        </>
      ) : (
        <ThemeBackdrop variant="page" />
      )}

      <div className="relative z-10 mx-auto flex max-w-[1320px] flex-col items-center justify-center gap-3 px-4 py-3.5 sm:flex-row sm:gap-5 md:py-4">
        <PipWithLaptop />

        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E7C992] bg-[#FFF8DF]/95 px-6 py-1.5 shadow-[0_6px_18px_-6px_rgba(91,62,130,0.2)]">
            <StarSparkleIcon className="h-4 w-4" />
            <h1 className="font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#45315D] md:text-[1.75rem]">
              ✨ Skills
            </h1>
            <StarSparkleIcon className="h-4 w-4" fill="#FFC7E1" stroke="#B82D6F" />
          </div>

          <p className="mt-2 rounded-full border border-[#E5DAFA] bg-[#FFFDF9]/88 px-4 py-1 text-xs font-bold text-[#5B3E82] shadow-2xs md:text-sm">
            Grow your coding powers and unlock new abilities!
          </p>
        </div>
      </div>
    </section>
  );
}
