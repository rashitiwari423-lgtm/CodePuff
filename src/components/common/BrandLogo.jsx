import React from 'react';
import { Link } from 'react-router-dom';
import { TinyBunnyIcon } from './GameIcon';

export default function BrandLogo({ compact = false, theme = 'light' }) {
  const isPlum = theme === 'plum';

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 rounded-2xl px-1.5 py-1 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
      aria-label="WonderPuff Home"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 shadow-sm transition-transform duration-150 group-hover:-rotate-3 ${
          isPlum
            ? 'border-[#C8A6F7]/55 bg-[#FFFDF9]'
            : 'border-[#F7C2DC] bg-[#FFF5FA]'
        }`}
      >
        <TinyBunnyIcon className="h-8 w-8" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-display)] text-xl font-bold tracking-tight ${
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
