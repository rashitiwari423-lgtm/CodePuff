import React from 'react';
import { useSound } from '../../hooks/useSound';

export default function SoundToggleButton({ compact = false }) {
  const { soundEnabled, toggleSound } = useSound();

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? 'Sound On' : 'Sound Off'}
      title={soundEnabled ? '🔊 Sound On (click to mute)' : '🔇 Sound Off (click to unmute)'}
      className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 font-[var(--font-display)] text-xs font-semibold shadow-2xs transition-colors select-none ${
        soundEnabled
          ? 'border-[#E7DCF7] bg-white/85 text-[#5B3E82] hover:border-[#D9C6F5] hover:bg-[#FAF5FF]'
          : 'border-[#E2DAEE] bg-[#F5F1FB]/85 text-[#84729E] hover:bg-[#ECE5F8]'
      }`}
    >
      <span aria-hidden="true">{soundEnabled ? '🔊' : '🔇'}</span>
      <span className={compact ? 'hidden sm:inline' : ''}>
        {soundEnabled ? 'Sound On' : 'Sound Off'}
      </span>
    </button>
  );
}
