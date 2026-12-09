import React from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { EQUIPMENT_SLOT_META, getCustomizationItemById } from '../../data/backpackItems';
import { useTheme } from '../../context/ThemeContext';
import { BuddyCharacter } from '../characters/BuddyCharacter';
import ThemeSceneGround from '../themes/ThemeSceneGround';

const MOOD_PREVIEW_PILLS = [
  { id: 'happy', label: '😊 Happy' },
  { id: 'excited', label: '🌟 Excited' },
  { id: 'thinking', label: '🤔 Thinking' },
  { id: 'proud', label: '👑 Proud' },
];

export default function PipLookPreview({
  equippedItems,
  previewItem = null,
  previewMood = 'happy',
  onChangeMood,
  isReacting = false,
  reactionKey = 0,
  onEquipPreview,
  onCancelPreview,
  onUnequipSlot,
}) {
  const { themeId, theme, activeBuddyId, activeBuddy } = useTheme();
  const pdf = theme?.pdf || {};
  const accentColor = pdf.accentColor || '#EC4899';

  const activeChips = EQUIPMENT_SLOT_META.map(({ id: slot, label }) => {
    const id = equippedItems?.[slot];
    const meta = id ? getCustomizationItemById(id) : null;
    return meta ? { slot, label, item: meta } : null;
  }).filter(Boolean);

  const stageMood = isReacting ? 'excited' : previewMood;

  return (
    <aside
      data-theme-isolated="true"
      className="rounded-[2rem] border-2 border-[#DFCEFA] bg-white p-4 shadow-[0_14px_30px_-10px_rgba(30,27,75,0.16)] lg:sticky lg:top-22"
    >
      {/* Header Ribbon */}
      <div className="mb-3 flex flex-col items-center gap-1.5">
        <div
          className="inline-flex items-center gap-1.5 rounded-full px-5 py-1.5 shadow-sm"
          style={{ backgroundColor: accentColor }}
        >
          <Sparkles className="h-4 w-4 text-white" />
          <h2 className="font-[var(--font-display)] text-base font-extrabold tracking-wide text-white sm:text-lg">
            {activeBuddy.name}&apos;s Look ✨
          </h2>
        </div>

        {previewItem && (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-3 py-0.5 text-[11px] font-extrabold text-[#B82D6F]">
            <span>Previewing {previewItem.name}</span>
          </span>
        )}
      </div>

      {/* Themed Character Showcase Stage */}
      <div
        className="relative mx-auto flex w-full max-w-[340px] flex-col items-center justify-end overflow-hidden rounded-[1.65rem] border border-[#E7D8FA] px-4 pt-6 pb-3 transition-colors duration-300"
        style={{ backgroundColor: pdf.worldCardBg || '#FCECF8' }}
      >
        <ThemeSceneGround themeId={themeId} showHills />

        {/* Equip Burst Reaction Sparkles */}
        {isReacting && (
          <div
            key={`burst-${reactionKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
          >
            <span className="animate-puff-sparkle-pop absolute top-8 left-10 text-xl">✨</span>
            <span className="animate-puff-sparkle-pop absolute top-7 right-10 text-xl">💖</span>
            <span className="animate-puff-sparkle-pop absolute top-20 left-7 text-lg">⭐</span>
            <span className="animate-puff-sparkle-pop absolute top-18 right-8 text-lg">✨</span>
          </div>
        )}

        <div
          key={isReacting ? `hop-${reactionKey}` : 'idle-buddy'}
          className={`relative z-10 flex items-center justify-center ${
            isReacting ? 'animate-puff-pip-hop' : 'animate-puff-float-slow'
          }`}
        >
          <BuddyCharacter
            buddyId={activeBuddyId}
            mood={stageMood}
            equippedItems={equippedItems}
            className="h-auto w-40 drop-shadow-[0_10px_18px_rgba(30,27,75,0.2)] sm:w-44"
          />
        </div>

        {isReacting && (
          <span className="relative z-20 mt-1 rounded-full bg-white/95 px-3 py-0.5 font-[var(--font-display)] text-xs font-extrabold text-[#16A34A] shadow-xs">
            Equipped! You look amazing! ✨
          </span>
        )}
      </div>

      {/* Optional Mood Preview Switcher (proves equipment stays visible across moods) */}
      {onChangeMood && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1">
          {MOOD_PREVIEW_PILLS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onChangeMood(m.id)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                previewMood === m.id
                  ? 'bg-[#231D3F] text-white'
                  : 'bg-[#FAF6FF] text-[#6E5C89] hover:bg-[#F1E8FE]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}

      {/* Primary Preview Equip / Cancel Bar */}
      {previewItem && previewItem.slot && (
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => onEquipPreview?.(previewItem)}
            style={{ backgroundColor: accentColor }}
            className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-white shadow-md transition-transform active:scale-95"
          >
            <Check className="h-4 w-4" strokeWidth={3} />
            <span>EQUIP {previewItem.name.toUpperCase()}</span>
          </button>
          <button
            type="button"
            onClick={onCancelPreview}
            className="min-h-[46px] cursor-pointer rounded-2xl border border-[#DDD0F4] bg-[#FAF6FF] px-3.5 py-2 font-[var(--font-display)] text-xs font-extrabold text-[#5E5278] active:scale-95"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Equipped Slot Chips */}
      <div className="mt-3 rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] px-3 py-2.5 text-center">
        <p className="font-[var(--font-display)] text-xs font-extrabold text-[#45315D]">
          Currently Wearing
        </p>

        {activeChips.length > 0 ? (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
            {activeChips.map(({ slot, item }) => (
              <span
                key={slot}
                className="inline-flex items-center gap-1 rounded-full border border-[#DFCEFA] bg-white px-2.5 py-1 text-xs font-bold text-[#45315D] shadow-2xs"
              >
                <span aria-hidden="true">{item.chipIcon || item.icon}</span>
                <span>{item.name}</span>
                {onUnequipSlot && !previewItem && (
                  <button
                    type="button"
                    aria-label={`Unequip ${item.name}`}
                    onClick={() => onUnequipSlot(slot, item)}
                    className="ml-0.5 inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-[#8B73AF] transition-colors hover:bg-[#FFE6F1] hover:text-[#B82D6F]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-1 text-xs font-semibold text-[#6E5C89]">
            Tap an item to dress up {activeBuddy.name}! ✨
          </p>
        )}
      </div>
    </aside>
  );
}
