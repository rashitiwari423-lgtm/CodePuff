import React from 'react';
import fantasyBackdrop from '../../assets/fantasy-backdrop.jpg';
import { PipArtwork } from '../home/PipCompanion';
import { StarSparkleIcon, TinyBunnyIcon } from './GameIcon';

/**
 * Full-screen pastel fantasy splash/loading screen shown on initial app load
 * while Firebase Auth/profile hydrates and the adventure scene fades in.
 */
export default function LoadingScreen({
  progress = 0,
  message = 'Loading your coding adventure...',
  isFadingOut = false,
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`CodePuff loading ${clamped}%`}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F7ECFC] px-4 py-6 transition-opacity duration-400 ease-out select-none ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Full-Screen CodePuff Fantasy Backdrop (cherry blossoms, clouds, castle, flowers) */}
      <img
        src={fantasyBackdrop}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Soft pastel sky veil + center radial halo so branding, Pip & bar stay readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F9EEFE]/42 via-[#FFF9F6]/28 to-[#F8F0FE]/38"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[min(92vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF9FA]/62 blur-3xl"
      />

      {/* Subtle Ambient Twinkling Stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <StarSparkleIcon className="animate-puff-twinkle absolute top-[22%] left-[18%] h-4 w-4 opacity-85 sm:left-[26%] sm:h-5 sm:w-5" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-[25%] right-[18%] h-4 w-4 opacity-80 sm:right-[25%]"
          fill="#FFF099"
          stroke="#B9781D"
        />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute top-[44%] left-[22%] hidden h-4 w-4 opacity-75 md:block"
          fill="#CFEFFF"
          stroke="#4A74B0"
        />
      </div>

      {/* Centered Splash Content Stack */}
      <div className="relative z-10 flex w-full max-w-[560px] flex-col items-center text-center">
        {/* Top/Center Cloud Logo Plaque + Adventure Ribbon */}
        <div className="relative flex flex-col items-center">
          {/* Fluffy Cloud Top Crest (seamless white cloud silhouette) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 left-1/2 h-16 w-28 -translate-x-1/2 rounded-full border border-[#E4D3FA] bg-[#FFFDF9] shadow-[0_-4px_14px_rgba(78,56,118,0.06)] sm:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-5 h-12 w-18 rounded-full border border-[#E4D3FA] bg-[#FFFDF9] sm:left-8 sm:w-22"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 right-5 h-12 w-18 rounded-full border border-[#E4D3FA] bg-[#FFFDF9] sm:right-8 sm:w-22"
          />

          {/* Main Cloud Title Card (covers inner bump seams smoothly) */}
          <div className="relative flex flex-col items-center rounded-[2.4rem] border border-[#E4D3FA] bg-[#FFFDF9] px-8 pt-2.5 pb-4 shadow-[0_14px_34px_-10px_rgba(78,56,118,0.2)] sm:px-12 sm:pt-3 sm:pb-4.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 right-6 left-6 h-5 rounded-full bg-[#FFFDF9]"
            />
            <span
              aria-hidden="true"
              className="relative font-[var(--font-display)] text-xs font-bold tracking-wider text-[#7A61A8] sm:text-sm"
            >
              &lt;/&gt;
            </span>

            <div className="mt-0.5 flex items-center gap-2 sm:gap-3">
              <span
                aria-hidden="true"
                className="font-[var(--font-display)] text-base font-bold text-[#8E6EC8] sm:text-xl"
              >
                &lt;/&gt;
              </span>
              <h1
                className="font-[var(--font-display)] text-[2rem] leading-none font-bold tracking-tight text-[#45315D] sm:text-5xl"
                style={{ textShadow: '0 2px 0 #F1E7FF' }}
              >
                Code<span className="text-[#EC549D]">Puff</span>
              </h1>
              <span
                aria-hidden="true"
                className="font-[var(--font-display)] text-base font-bold text-[#8E6EC8] sm:text-xl"
              >
                &lt;/&gt;
              </span>
            </div>
          </div>

          {/* Lavender Adventure Subtitle Ribbon */}
          <div className="relative z-10 -mt-2.5 inline-flex items-center gap-2 rounded-full border-2 border-[#B99BEB] bg-gradient-to-b from-[#EDE2FF] to-[#DFCCFE] px-5 py-1 shadow-[0_6px_16px_-4px_rgba(78,56,118,0.22)] sm:px-7">
            <StarSparkleIcon className="h-3.5 w-3.5 shrink-0" />
            <p className="font-[var(--font-display)] text-xs font-bold tracking-wide text-[#45315D] sm:text-sm">
              A Coding Adventure
            </p>
            <StarSparkleIcon className="h-3.5 w-3.5 shrink-0" />
          </div>
        </div>

        {/* Center Pip Mascot sitting with books & coding laptop */}
        <div className="relative mt-3 flex flex-col items-center sm:mt-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 h-8 w-44 rounded-full bg-[#45315D]/14 blur-md sm:w-56"
          />
          <PipArtwork
            className="relative h-auto w-[172px] drop-shadow-[0_12px_18px_rgba(69,49,93,0.18)] sm:w-[220px] md:w-[248px]"
            ariaLabel="Pip sitting with books and laptop while CodePuff loads"
          />
        </div>

        {/* Friendly Loading Message */}
        <p className="mt-1 font-[var(--font-display)] text-base font-bold text-[#45315D] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)] sm:mt-2 sm:text-xl">
          {message}
        </p>

        {/* Rounded Animated Progress Bar + Moving Pip Head Marker */}
        <div className="mt-3.5 flex w-full max-w-[300px] items-center gap-3 sm:mt-4 sm:max-w-[420px]">
          <div
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={clamped}
            className="relative h-5 flex-1 rounded-full border-2 border-[#BA96EA] bg-[#F7ECFF]/92 p-0.5 shadow-[inset_0_2px_5px_rgba(69,49,93,0.12),0_6px_14px_-4px_rgba(78,56,118,0.18)] sm:h-6"
          >
            {/* Striped Pink-Magenta Fill */}
            <div
              className="h-full rounded-full transition-[width] duration-150 ease-out"
              style={{
                width: `${clamped}%`,
                backgroundImage:
                  'repeating-linear-gradient(-45deg, #F67BB6 0px, #F67BB6 10px, #EC549D 10px, #EC549D 20px)',
              }}
            />

            {/* Pip Bunny Progress Indicator Riding at Bar Tip */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-150 ease-out"
              style={{
                left: `clamp(14px, ${clamped}%, calc(100% - 14px))`,
              }}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#45315D] bg-[#FFFDF9] shadow-sm sm:h-8 sm:w-8">
                <TinyBunnyIcon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
            </div>
          </div>

          <span className="min-w-[3.1rem] text-right font-[var(--font-display)] text-sm font-bold tabular-nums text-[#45315D] sm:text-base">
            {clamped}%
          </span>
        </div>
      </div>
    </div>
  );
}
