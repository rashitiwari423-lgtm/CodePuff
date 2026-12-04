import React from 'react';

/**
 * Reusable soft-pink card surface for CodePuff game plaques and future
 * question/problem panels. Uses a clearly visible pastel pink surface with
 * crisp lavender-plum ink contrast and zero excessive gradients.
 */
export default function SoftPinkCard({
  children,
  className = '',
  padding = 'p-4',
}) {
  return (
    <div
      className={`rounded-3xl border-2 border-[#F4B3D1] bg-[#FFE6F1] text-[#45315D] shadow-[0_8px_24px_-6px_rgba(91,62,130,0.18)] ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
