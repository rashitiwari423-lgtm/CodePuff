import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const TOAST_STYLES = {
  success: 'border-[#8ADBA3] bg-[#ECFFF2] text-[#1E6B3E]',
  reward: 'border-[#F5CD67] bg-[#FFF8DF] text-[#7D4C0C]',
  achievement: 'border-[#F4B3D1] bg-[#FFF2F8] text-[#9A235C]',
  warning: 'border-[#F4B3D1] bg-[#FFE8F2] text-[#A82764]',
  error: 'border-[#F09BBF] bg-[#FFE4EF] text-[#9A1E55]',
  info: 'border-[#B8DEF9] bg-[#EEF8FF] text-[#2B578D]',
};

export default function GameToast({
  type = 'info',
  message,
  duration = 3200,
  onClose,
}) {
  useEffect(() => {
    if (!message || !duration) return undefined;
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const toneClass = TOAST_STYLES[type] || TOAST_STYLES.info;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-auto flex items-center gap-2.5 rounded-full border-2 px-4 py-2 font-[var(--font-display)] text-xs font-bold shadow-[0_10px_24px_-6px_rgba(69,49,93,0.28)] sm:text-sm ${toneClass}`}
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
