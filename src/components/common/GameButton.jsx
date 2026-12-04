import React from 'react';
import { soundManager } from '../../utils/soundManager';

const VARIANT_CLASSES = {
  primary:
    'bg-[#EC549D] hover:bg-[#E24490] text-white border-2 border-[#FF9DCA] game-cta-primary',
  secondary:
    'bg-[#FFF9F3] hover:bg-[#F6EEFF] text-[#5B3E82] border-2 border-[#DCCBFF] game-cta-secondary',
  ghost:
    'bg-[#FFF3F8] hover:bg-[#FFE3F0] text-[#5B3E82] border-2 border-[#F5B4D2]',
};

const SIZE_CLASSES = {
  lg: 'px-8 py-4 text-lg md:text-xl rounded-full gap-3',
  md: 'px-6 py-2.5 text-base rounded-full gap-2.5',
  sm: 'px-4 py-2 text-sm rounded-full gap-2',
};

export default function GameButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  silent = false,
  type = 'button',
  ...rest
}) {
  const handleClick = (e) => {
    if (!silent && !rest.disabled) {
      soundManager.play('click');
    }
    onClick?.(e);
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`inline-flex cursor-pointer items-center justify-center font-[var(--font-display)] font-semibold tracking-wide transition-all duration-150 select-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
