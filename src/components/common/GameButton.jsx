import React from 'react';
import { soundManager } from '../../utils/soundManager';

const VARIANT_CLASSES = {
  primary:
    'bg-[var(--theme-button)] hover:bg-[var(--theme-button-hover)] text-[var(--theme-button-text)] border-2 border-[var(--theme-button-border)] game-cta-primary',
  secondary:
    'bg-[var(--theme-secondary-btn-bg)] hover:bg-[var(--theme-secondary-btn-hover)] text-[var(--theme-secondary-btn-text)] border-2 border-[var(--theme-secondary-btn-border)] game-cta-secondary',
  ghost:
    'bg-[var(--theme-accent-soft)] hover:bg-[var(--theme-accent-soft-alt)] text-[var(--theme-text-secondary)] border-2 border-[var(--theme-accent-border)]',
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
