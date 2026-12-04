import React from 'react';
import { soundManager } from '../../utils/soundManager';

export default function HintButton({ active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={() => {
        soundManager.play('click');
        onClick?.();
      }}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-4 py-2 font-[var(--font-display)] text-sm font-bold shadow-xs transition-all duration-150 active:translate-y-0.5 ${
        active
          ? 'border-[#E5B869] bg-[#FFF2CC] text-[#7A4E10]'
          : 'border-[#E6D8FA] bg-[#FFFDF9] text-[#5B3E82] hover:bg-[#FAF5FF]'
      }`}
    >
      <span>💡 Hint</span>
    </button>
  );
}
