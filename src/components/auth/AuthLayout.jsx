import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import {
  BlossomFlowerIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';

export default function AuthLayout({ scenePanel, children }) {
  const navigate = useNavigate();

  return (
    <div className="wp-themed-page-bg relative flex min-h-screen flex-col overflow-x-hidden bg-[#F9F1FE] text-[#45315D]">
      {/* Subtle Pastel Sky & Clouds Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-56 bg-[#FFF5FA]/80" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-20 left-[6%] w-24 opacity-80" />
        <TinyCloudIcon className="animate-puff-cloud absolute top-24 right-[8%] w-20 opacity-75" />
        <StarSparkleIcon className="animate-puff-twinkle absolute top-28 left-[22%] h-5 w-5 opacity-75" />
        <StarSparkleIcon
          className="animate-puff-twinkle absolute right-[20%] bottom-16 h-5 w-5 opacity-75"
          fill="#CFEFFF"
          stroke="#36629B"
        />
        <BlossomFlowerIcon className="absolute bottom-8 left-[5%] h-7 w-7 opacity-80" />
        <BlossomFlowerIcon
          className="absolute right-[6%] bottom-10 h-6 w-6 opacity-80"
          petalColor="#DCCBFF"
        />
      </div>

      {/* Minimal Game Header */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <BrandLogo />

        <button
          type="button"
          onClick={() => navigate('/')}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E6D8FA] bg-[#FFF9F3] px-4 py-1.5 font-[var(--font-display)] text-sm font-bold text-[#5B3E82] shadow-xs transition-all duration-150 hover:border-[#F4B3D1] hover:bg-[#FFE6F1] hover:text-[#B82D6F] active:translate-y-0.5"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
            strokeWidth={2.5}
          />
          <span>Back to Home</span>
        </button>
      </header>

      {/* Main Split Auth Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 pt-2 pb-8 md:px-8">
        <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Left Fantasy Scene */}
          <div className="lg:col-span-5">{scenePanel}</div>

          {/* Right Rounded White/Cream Game Panel */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-[2rem] border-3 border-[#F3C0D9] bg-[#FFFDF9] p-6 shadow-[0_14px_34px_-10px_rgba(91,62,130,0.2)] md:p-8">
              {children}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
