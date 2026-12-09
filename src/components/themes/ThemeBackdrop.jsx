import React from 'react';
import fantasyBackdrop from '../../assets/fantasy-backdrop.jpg';
import pufflandSky from '../../assets/puffland-sky.jpg';
import {
  BlossomFlowerIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';
import { useTheme } from '../../context/ThemeContext';

/**
 * Reusable global backdrop layer driven by the active theme.
 * For "bunny", renders the exact original WonderPuff backdrops unaltered.
 * For other themes, renders lightweight atmospheric gradients & themed motifs.
 */
export default function ThemeBackdrop({
  variant = 'page', // 'home' | 'map' | 'world' | 'loading' | 'page'
  overrideThemeId = null,
}) {
  const { themeId: contextThemeId } = useTheme();
  const activeId = overrideThemeId || contextThemeId || 'bunny';

  // 1. BUNNY THEME: Preserve existing WonderPuff visual identity completely
  if (activeId === 'bunny') {
    if (variant === 'home') {
      return (
        <>
          <img
            src={fantasyBackdrop}
            alt="Puffland pastel fantasy world with cherry blossoms, floating castle island, waterfall, and meadow"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[90%_30%] select-none lg:object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF9FC]/24 via-transparent to-[#F7ECFC]/35 lg:from-[#FFF9FC]/28 lg:via-transparent lg:to-[#45315D]/10"
          />
        </>
      );
    }

    if (variant === 'loading') {
      return (
        <>
          <img
            src={fantasyBackdrop}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F9EEFE]/42 via-[#FFF9F6]/28 to-[#F8F0FE]/38"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[min(92vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF9FA]/62 blur-3xl"
          />
        </>
      );
    }

    if (variant === 'map') {
      return (
        <>
          <img
            src={pufflandSky}
            alt="WonderPuff pastel sky, cherry blossoms, and distant lavender hills"
            className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#F5EAFC]/38 via-transparent to-[#F6E9FA]/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 hidden overflow-hidden sm:block"
          >
            <TinyCloudIcon className="animate-puff-cloud absolute top-[12%] left-[20%] w-20 opacity-80" />
            <TinyCloudIcon className="animate-puff-cloud absolute top-[14%] right-[24%] w-16 opacity-75" />
            <StarSparkleIcon className="animate-puff-twinkle absolute top-[16%] left-[37%] h-4 w-4 opacity-85" />
            <StarSparkleIcon
              className="animate-puff-twinkle absolute top-[19%] right-[34%] h-5 w-5 opacity-80"
              fill="#CFEFFF"
              stroke="#36629B"
            />
          </div>
        </>
      );
    }

    if (variant === 'world') {
      return (
        <>
          <img
            src={pufflandSky}
            alt=""
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-45 select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 hidden overflow-hidden sm:block"
          >
            <TinyCloudIcon className="animate-puff-cloud absolute top-[11%] left-[18%] w-20 opacity-75" />
            <TinyCloudIcon className="animate-puff-cloud absolute top-[14%] right-[22%] w-16 opacity-70" />
            <StarSparkleIcon className="animate-puff-twinkle absolute top-[18%] left-[38%] h-4 w-4 opacity-80" />
          </div>
        </>
      );
    }

    // Bunny 'page' ambient accents
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <TinyCloudIcon className="animate-puff-cloud absolute top-8 left-[6%] w-20 opacity-45" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-14 right-[8%] w-16 opacity-40" />
        <StarSparkleIcon className="animate-puff-twinkle absolute top-36 left-[4%] h-4 w-4 opacity-55" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-64 right-[5%] h-4 w-4 opacity-45"
          fill="#DCEEFF"
          stroke="#5B7DB8"
        />
        <BlossomFlowerIcon className="absolute bottom-14 left-[5%] h-6 w-6 opacity-45" />
        <BlossomFlowerIcon
          className="absolute right-[6%] bottom-16 h-5 w-5 opacity-40"
          petalColor="#E2D3FA"
        />
      </div>
    );
  }

  // 2. NON-BUNNY THEMES (Superhero, Unicorn, Space, Ocean)
  const isFixed = variant === 'map' || variant === 'world';
  const positionClass = isFixed ? 'fixed inset-0' : 'absolute inset-0';

  if (activeId === 'space') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none ${positionClass} overflow-hidden select-none`}
        style={{
          background:
            variant === 'page'
              ? 'transparent'
              : 'linear-gradient(180deg, #070B1E 0%, #12183B 55%, #1F194C 100%)',
        }}
      >
        {/* Soft Nebula Glows */}
        <div className="absolute -top-20 -left-16 h-80 w-80 rounded-full bg-[#6D28D9]/25 blur-3xl" />
        <div className="absolute top-[22%] right-[-4rem] h-80 w-80 rounded-full bg-[#0284C7]/20 blur-3xl" />
        <div className="absolute bottom-[-3rem] left-[32%] h-72 w-72 rounded-full bg-[#EC4899]/14 blur-3xl" />

        {/* Constellation & Starfield SVG */}
        <svg
          viewBox="0 0 1200 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-85"
        >
          {/* Dotted Constellations */}
          <path
            d="M110 130L170 95L235 145L290 110"
            stroke="#818CF8"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.55"
          />
          <path
            d="M910 120L980 155L1055 112L1110 165"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.55"
          />
          {/* Twinkling Stars */}
          <circle cx="110" cy="130" r="3" fill="#7DD3FC" />
          <circle cx="170" cy="95" r="3.5" fill="#FDE047" />
          <circle cx="235" cy="145" r="2.5" fill="#FFFFFF" />
          <circle cx="290" cy="110" r="3" fill="#C4B5FD" />
          <circle cx="460" cy="82" r="2.5" fill="#FFFFFF" />
          <circle cx="620" cy="60" r="2" fill="#7DD3FC" />
          <circle cx="755" cy="95" r="3" fill="#FDE68A" />
          <circle cx="910" cy="120" r="3" fill="#FFFFFF" />
          <circle cx="980" cy="155" r="3.5" fill="#38BDF8" />
          <circle cx="1055" cy="112" r="2.5" fill="#FDE047" />
          <circle cx="145" cy="540" r="2.5" fill="#FFFFFF" />
          <circle cx="310" cy="610" r="3" fill="#7DD3FC" />
          <circle cx="885" cy="590" r="3" fill="#C4B5FD" />
          <circle cx="1070" cy="510" r="2.5" fill="#FDE68A" />
        </svg>

        {/* Crescent Moon & Ringed Planet */}
        <svg
          viewBox="0 0 110 110"
          fill="none"
          className="animate-puff-float-slow absolute top-[10%] right-[7%] h-16 w-16 opacity-85 sm:h-22 sm:w-22"
        >
          <path
            d="M68 20C50 22 39 39 43 57C47 75 64 85 81 78C66 90 43 85 33 68C23 51 29 27 47 18C54 15 62 16 68 20Z"
            fill="#FDE68A"
          />
        </svg>

        <svg
          viewBox="0 0 130 95"
          fill="none"
          className="animate-puff-float absolute top-[18%] left-[5%] hidden h-20 w-28 opacity-80 sm:block"
        >
          <circle cx="65" cy="48" r="24" fill="#7C3AED" stroke="#C4B5FD" strokeWidth="2.5" />
          <ellipse
            cx="65"
            cy="49"
            rx="42"
            ry="11"
            transform="rotate(-14 65 49)"
            stroke="#38BDF8"
            strokeWidth="3.5"
          />
        </svg>

        {/* Tiny Floating Rocket */}
        <svg
          viewBox="0 0 80 80"
          fill="none"
          className="animate-theme-rocket absolute right-[10%] bottom-[14%] hidden h-14 w-14 opacity-80 md:block"
        >
          <path d="M35 55L40 70L45 55Z" fill="#F97316" />
          <path d="M40 12C49 22 52 39 49 54H31C28 39 31 22 40 12Z" fill="#F8FAFC" stroke="#818CF8" strokeWidth="2.5" />
          <path d="M40 12C45 18 47 23 48 28H32C33 23 35 18 40 12Z" fill="#EC4899" />
          <circle cx="40" cy="38" r="5" fill="#38BDF8" />
        </svg>
      </div>
    );
  }

  if (activeId === 'ocean') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none ${positionClass} overflow-hidden select-none`}
        style={{
          background:
            variant === 'page'
              ? 'transparent'
              : 'linear-gradient(180deg, #E0F7FA 0%, #CCFBF1 52%, #BAE6FD 100%)',
        }}
      >
        <div className="absolute -top-16 left-[15%] h-72 w-72 rounded-full bg-[#22D3EE]/20 blur-3xl" />
        <div className="absolute top-[30%] right-[8%] h-72 w-72 rounded-full bg-[#2DD4BF]/20 blur-3xl" />

        {/* Rising Aqua Bubbles */}
        <div className="animate-theme-bubble absolute top-[18%] left-[8%] h-8 w-8 rounded-full border-2 border-[#0284C7]/45 bg-[#E0F7FA]/75" />
        <div className="animate-theme-bubble absolute top-[32%] left-[14%] h-4 w-4 rounded-full border-2 border-[#0891B2]/45 bg-white/70" />
        <div className="animate-theme-bubble absolute top-[16%] right-[10%] h-9 w-9 rounded-full border-2 border-[#0284C7]/45 bg-[#E0F7FA]/75" />
        <div className="animate-theme-bubble absolute top-[44%] right-[7%] h-5 w-5 rounded-full border-2 border-[#14B8A6]/50 bg-white/70" />

        {/* Coral & Seaweed Floor Silhouettes for Full-Scene Variants */}
        {variant !== 'page' && (
          <svg
            viewBox="0 0 1200 180"
            fill="none"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-32 w-full opacity-70 sm:h-40"
          >
            <path
              d="M0 95C160 55 310 130 480 92C650 54 810 128 980 90C1080 68 1140 80 1200 92V180H0V95Z"
              fill="#67E8F9"
              opacity="0.45"
            />
            <path
              d="M0 125C200 98 380 150 590 120C800 90 990 148 1200 118V180H0V125Z"
              fill="#22D3EE"
              opacity="0.45"
            />
            <path d="M75 180C62 145 86 115 72 80" stroke="#0D9488" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
            <path d="M102 180C114 148 94 126 108 98" stroke="#14B8A6" strokeWidth="8" strokeLinecap="round" opacity="0.55" />
            <path d="M1110 180V115M1110 140C1092 132 1086 120 1090 105M1110 132C1128 124 1136 112 1132 98" stroke="#FB7185" strokeWidth="9" strokeLinecap="round" opacity="0.6" />
          </svg>
        )}

        {/* Cute Swimming Little Fish */}
        <svg
          viewBox="0 0 70 46"
          fill="none"
          className="animate-puff-float-slow absolute bottom-[18%] left-[5%] hidden h-10 w-14 opacity-75 sm:block"
        >
          <path d="M46 23L62 12V34L46 23Z" fill="#FB923C" stroke="#0C4A6E" strokeWidth="2.2" />
          <ellipse cx="28" cy="23" rx="20" ry="13" fill="#FF8A65" stroke="#0C4A6E" strokeWidth="2.4" />
          <circle cx="18" cy="21" r="2.8" fill="#FFFFFF" />
          <circle cx="17.5" cy="21" r="1.3" fill="#0C4A6E" />
        </svg>
      </div>
    );
  }

  if (activeId === 'unicorn') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none ${positionClass} overflow-hidden select-none`}
        style={{
          background:
            variant === 'page'
              ? 'transparent'
              : 'linear-gradient(180deg, #FCE7F3 0%, #F3E8FF 52%, #E0F2FE 100%)',
        }}
      >
        <div className="absolute -top-12 left-[10%] h-72 w-72 rounded-full bg-[#F9A8D4]/25 blur-3xl" />
        <div className="absolute top-[18%] right-[8%] h-72 w-72 rounded-full bg-[#C084FC]/22 blur-3xl" />

        {/* Pastel Rainbow Arch */}
        {variant !== 'page' && (
          <svg
            viewBox="0 0 600 260"
            fill="none"
            className="animate-theme-rainbow absolute -top-6 left-1/2 w-[min(92vw,720px)] -translate-x-1/2 opacity-40"
          >
            <path d="M50 250C50 112 162 24 300 24C438 24 550 112 550 250" stroke="#FDA4AF" strokeWidth="18" strokeLinecap="round" />
            <path d="M72 250C72 125 174 46 300 46C426 46 528 125 528 250" stroke="#FDE68A" strokeWidth="16" strokeLinecap="round" />
            <path d="M94 250C94 138 186 68 300 68C414 68 506 138 506 250" stroke="#A5F3FC" strokeWidth="16" strokeLinecap="round" />
            <path d="M116 250C116 151 198 90 300 90C402 90 484 151 484 250" stroke="#DDD6FE" strokeWidth="16" strokeLinecap="round" />
          </svg>
        )}

        <TinyCloudIcon className="animate-puff-cloud absolute top-[14%] left-[8%] w-20 opacity-80" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-[18%] right-[10%] w-16 opacity-75" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-[22%] left-[26%] h-5 w-5 opacity-85"
          fill="#FDE047"
          stroke="#A855F7"
        />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-[26%] right-[24%] h-4 w-4 opacity-85"
          fill="#F472B6"
          stroke="#9D174D"
        />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute bottom-[22%] left-[12%] h-4 w-4 opacity-75"
          fill="#7DD3FC"
          stroke="#0284C7"
        />
      </div>
    );
  }

  // 3. SUPERHERO THEME (Original Comic Sky, Speed Lines & Hero Stars)
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${positionClass} overflow-hidden select-none`}
      style={{
        background:
          variant === 'page'
            ? 'transparent'
            : 'linear-gradient(180deg, #DBEAFE 0%, #EFF6FF 58%, #FEE2E2 100%)',
      }}
    >
      {/* Subtle Comic Halftone Dots */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(37, 99, 235, 0.14) 1.5px, transparent 1.5px)',
          backgroundSize: '20px 20px',
        }}
      />
      {/* Dynamic Speed Lines & Original Hero Stars */}
      <svg
        viewBox="0 0 1200 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <line x1="20" y1="120" x2="155" y2="120" stroke="#60A5FA" strokeWidth="5" strokeLinecap="round" />
        <line x1="0" y1="145" x2="110" y2="145" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
        <line x1="1040" y1="130" x2="1185" y2="130" stroke="#60A5FA" strokeWidth="5" strokeLinecap="round" />
        <line x1="1085" y1="155" x2="1200" y2="155" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
        <line x1="35" y1="590" x2="165" y2="590" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
        <line x1="1030" y1="585" x2="1165" y2="585" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
      </svg>

      {/* Original Hero Star & Lightning Accent */}
      <StarSparkleIcon
        className="animate-puff-twinkle absolute top-[14%] left-[12%] h-6 w-6 opacity-85"
        fill="#FACC15"
        stroke="#172554"
      />
      <StarSparkleIcon
        className="animate-puff-twinkle absolute top-[18%] right-[14%] h-5 w-5 opacity-85"
        fill="#E11D48"
        stroke="#172554"
      />
      <svg
        viewBox="0 0 60 60"
        fill="none"
        className="animate-puff-float-slow absolute right-[8%] bottom-[16%] hidden h-12 w-12 opacity-75 sm:block"
      >
        <path
          d="M34 6L16 33H29L25 54L44 26H31L34 6Z"
          fill="#FACC15"
          stroke="#172554"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
