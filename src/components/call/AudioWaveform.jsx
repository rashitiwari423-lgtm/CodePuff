import React from 'react';

const BAR_HEIGHTS = [12, 22, 16, 28, 18, 24, 14, 26, 16, 20, 12];

/**
 * Lightweight audio waveform visualization for Call Buddy speaking / listening states.
 * Only animates smoothly when `active` is true to keep mobile battery usage minimal.
 */
export default function AudioWaveform({
  active = false,
  color = '#F472B6',
  label = 'Audio waveform',
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-8 items-center justify-center gap-1"
    >
      {BAR_HEIGHTS.map((h, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-full transition-all duration-200 ${
            active ? 'animate-pulse' : 'opacity-45'
          }`}
          style={{
            height: active ? `${h}px` : '8px',
            backgroundColor: color,
            animationDelay: active ? `${(i % 4) * 90}ms` : undefined,
          }}
        />
      ))}
    </div>
  );
}
