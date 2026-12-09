import React from 'react';
import { Link } from 'react-router-dom';
import { TinyBunnyIcon } from './GameIcon';

export default function BrandLogo({ compact = false, theme = 'light' }) {
  const isPlum = theme === 'plum';

  return (
    <Link
      to="/"
      className={`group inline-flex items-center rounded-2xl py-1 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] ${
        compact ? 'gap-1.5 px-0.5 sm:gap-2.5 sm:px-1.5' : 'gap-2.5 px-1.5'
      }`}
      aria-label="WonderPuff Home"
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-2xl border-2 shadow-sm transition-transform duration-150 group-hover:-rotate-3 ${
          compact ? 'h-8 w-8 sm:h-10 sm:w-10' : 'h-10 w-10'
        } ${
          isPlum
            ? 'border-[#C8A6F7]/55 bg-[#FFFDF9]'
            : 'border-[#F7C2DC] bg-[#FFF5FA]'
        }`}
      >
        <TinyBunnyIcon className={compact ? 'h-6 w-6 sm:h-8 sm:w-8' : 'h-8 w-8'} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-display)] font-bold tracking-tight ${
            compact ? 'text-[17px] sm:text-xl' : 'text-xl'
          } ${
            isPlum ? 'text-[#FFFDF9]' : 'text-[var(--theme-text)]'
          }`}
        >
          Wonder
          <span
            className={isPlum ? 'text-[#FF8EC4]' : ''}
            style={isPlum ? undefined : { color: 'var(--theme-primary)' }}
          >
            Puff
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[11px] font-bold tracking-wide ${
              isPlum ? 'text-[#DFCEFA]' : 'text-[var(--theme-text-muted)]'
            }`}
          >
            Learning Adventure
          </span>
        )}
      </span>
    </Link>
  );
}
