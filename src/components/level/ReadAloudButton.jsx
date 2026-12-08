import React from 'react';
import { Volume2 } from 'lucide-react';
import { soundManager } from '../../utils/soundManager';

export default function ReadAloudButton({
  onSpeak,
  isSpeaking = false,
  compact = false,
  label = 'Read Aloud',
  className = '',
}) {
  const handleClick = () => {
    soundManager.play('click');
    onSpeak?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#B69DF5] bg-gradient-to-b from-[#9F82F6] to-[#7F61DF] font-[var(--font-display)] font-bold text-white shadow-[0_6px_14px_-4px_rgba(127,97,223,0.42)] transition-all duration-150 hover:from-[#AC90FA] hover:to-[#8B6EE9] active:scale-95 ${
        compact ? 'px-3.5 py-2 text-xs sm:text-sm' : 'px-4 py-2 text-sm'
      } ${isSpeaking ? 'ring-4 ring-[#DCCBFF]' : ''} ${className}`}
    >
      <Volume2
        className={`h-5 w-5 shrink-0 ${isSpeaking ? 'animate-pulse scale-110' : ''}`}
      />
      <span className={compact ? 'hidden sm:inline' : ''}>{label}</span>
      {isSpeaking && (
        <span aria-hidden="true" className="flex items-end gap-0.5">
          <span className="h-2.5 w-0.5 animate-bounce rounded-full bg-white" />
          <span
            className="h-3.5 w-0.5 animate-bounce rounded-full bg-white"
            style={{ animationDelay: '0.12s' }}
          />
          <span
            className="h-2 w-0.5 animate-bounce rounded-full bg-white"
            style={{ animationDelay: '0.24s' }}
          />
        </span>
      )}
    </button>
  );
}
