import React from 'react';
import { Check } from 'lucide-react';

export default function OwnedBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-[#A6E3B7] bg-[#E8FAEE] px-2.5 py-0.5 font-[var(--font-display)] text-xs font-bold text-[#237443] ${className}`}
    >
      <Check className="h-3.5 w-3.5" strokeWidth={3} />
      <span>Owned</span>
    </span>
  );
}
