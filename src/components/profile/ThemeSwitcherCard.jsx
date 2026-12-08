import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Palette, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { useSound } from '../../hooks/useSound';

/**
 * Compact Profile section allowing players to switch between all 5 visual
 * themes immediately without locks, coins, or a store.
 */
export default function ThemeSwitcherCard() {
  const navigate = useNavigate();
  const { themeId, theme, themes, selectAndSaveTheme } = useTheme();
  const { showToast } = useToast();
  const { playSound } = useSound();
  const [savingId, setSavingId] = useState(null);

  const handleQuickSwitch = async (nextId) => {
    if (nextId === themeId || savingId) return;
    setSavingId(nextId);
    playSound('click');
    try {
      await selectAndSaveTheme(nextId);
      const picked = themes.find((t) => t.id === nextId);
      playSound('correct');
      showToast({
        type: 'success',
        message: `${picked?.emoji || '✨'} Switched to ${picked?.name || nextId} style!`,
      });
    } catch {
      showToast({
        type: 'error',
        message: 'Could not change style right now. Please try again! 💗',
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section
      aria-label="WonderPuff Visual Style"
      className="rounded-[2rem] border-2 border-[#DFCEFA] bg-[#FFFDF9] p-4 shadow-[0_10px_24px_-8px_rgba(91,62,130,0.14)] md:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#F4B3D1] bg-[#FFE6F1] text-xl">
            <Palette className="h-5 w-5 text-[#B82D6F]" />
          </div>
          <div>
            <h2 className="font-[var(--font-display)] text-lg font-bold text-[#45315D]">
              WonderPuff Style: {theme.emoji} {theme.name}
            </h2>
            <p className="text-xs font-bold text-[#7D639B]">
              Pick how your whole WonderPuff looks! All 5 styles are ready to use.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/choose-theme?change=1')}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E6D8FA] bg-[#FAF6FF] px-4 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] transition-all hover:border-[#EC549D] hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Open Style Studio</span>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {themes.map((item) => {
          const isActive = item.id === themeId;
          const c = item.colors;

          return (
            <button
              key={item.id}
              type="button"
              disabled={Boolean(savingId)}
              onClick={() => handleQuickSwitch(item.id)}
              data-theme-isolated="true"
              className={`relative flex min-h-[78px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-2.5 text-center transition-all duration-150 ${
                isActive ? 'scale-[1.02]' : 'hover:-translate-y-0.5'
              }`}
              style={{
                background: item.cardStyle.previewBg,
                borderColor: isActive
                  ? item.cardStyle.selectedRing
                  : item.cardStyle.borderColor,
                boxShadow: isActive
                  ? `0 0 0 3px ${c.glowRgba}, 0 8px 18px -6px ${c.glowRgba}`
                  : undefined,
                color: c.text,
              }}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-white shadow-xs"
                  style={{ backgroundColor: item.cardStyle.selectedRing }}
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              )}

              <span className="text-2xl leading-none" aria-hidden="true">
                {item.emoji}
              </span>
              <span
                className="font-[var(--font-display)] text-xs font-extrabold"
                style={{ color: c.text }}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
