import React from 'react';

export default function HintPanel({ hint, visible = false }) {
  if (!visible || !hint) return null;

  return (
    <div
      role="note"
      aria-label="Hint clue"
      className="rounded-2xl border-2 border-[#E9C98E] bg-[#FFF8E2] px-4 py-2.5 text-xs font-bold text-[#6A4A17]"
    >
      <span className="mr-1 font-extrabold">💡 Hint:</span>
      <span>{hint}</span>
    </div>
  );
}
