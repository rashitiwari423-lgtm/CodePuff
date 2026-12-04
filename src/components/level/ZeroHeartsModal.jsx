import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Home, Sparkles, X } from 'lucide-react';
import { HeartIcon } from '../common/GameIcon';
import GameButton from '../common/GameButton';

export default function ZeroHeartsModal({
  isOpen,
  nextRefillLabel = '30:00',
  onClose,
}) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="zero-hearts-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#321E4A]/45 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-[2rem] border-3 border-[#F4B3D1] bg-[#FFFDF9] p-6 text-center shadow-[0_24px_55px_-12px_rgba(69,49,93,0.4)]">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rest message"
            className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EADCF8] bg-[#FFF9F3] text-[#7D639B] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-3 border-[#F6C8DD] bg-[#FFE8F2] shadow-xs">
          <HeartIcon className="h-9 w-9 opacity-85" />
        </div>

        <h2
          id="zero-hearts-title"
          className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]"
        >
          Oh no! Pip needs a little rest 🐰💗
        </h2>

        <p className="mt-2 text-sm font-bold text-[#6F578D]">
          Your hearts are empty.
        </p>

        <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#E6D8FA] bg-[#F8F1FF] px-4 py-2 text-sm font-extrabold text-[#5B3E82]">
          <Clock className="h-4 w-4 text-[#EC549D]" />
          <span>Next refill in:</span>
          <span className="font-[var(--font-display)] tabular-nums text-[#B82D6F]">
            {nextRefillLabel || '30:00'}
          </span>
        </div>

        <p className="mt-3 text-xs font-semibold text-[#8A73A8]">
          Hearts refill automatically (1 ❤️ every 30 minutes). While Pip rests, you can explore the map or review your skills!
        </p>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <GameButton
            variant="primary"
            size="sm"
            onClick={() => navigate('/map')}
            className="w-full justify-center px-5 py-2.5 text-sm sm:w-auto"
          >
            <Home className="h-4 w-4" />
            <span>🏠 Back to Map</span>
          </GameButton>

          <GameButton
            variant="secondary"
            size="sm"
            onClick={() => navigate('/skills')}
            className="w-full justify-center px-5 py-2.5 text-sm sm:w-auto"
          >
            <Sparkles className="h-4 w-4 text-[#5B3E82]" />
            <span>✨ Practice Skills</span>
          </GameButton>
        </div>
      </div>
    </div>
  );
}
