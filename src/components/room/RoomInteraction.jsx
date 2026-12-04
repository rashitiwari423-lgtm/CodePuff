import React from 'react';
import { StarSparkleIcon } from '../common/GameIcon';

export default function RoomInteraction({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-puff-float-slow relative inline-flex max-w-[270px] items-center gap-2 rounded-2xl border-2 border-[#E3D1FA] bg-[#FFFDF9]/96 px-3.5 py-2 shadow-[0_8px_20px_-4px_rgba(91,62,130,0.2)]"
    >
      <StarSparkleIcon className="h-4 w-4 shrink-0" />
      <p className="font-[var(--font-display)] text-xs font-bold leading-snug text-[#45315D] md:text-[13px]">
        {message}
      </p>
    </div>
  );
}
