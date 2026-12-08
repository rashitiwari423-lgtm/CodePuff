import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc } from 'firebase/firestore';
import { Check, Home, Lock, Sparkles } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import BackpackArtwork from '../components/backpack/BackpackArtwork';
import PipLookPreview from '../components/backpack/PipLookPreview';
import ThemeBackdrop from '../components/themes/ThemeBackdrop';
import {
  BACKPACK_CATEGORIES,
  BACKPACK_ITEMS,
  DEFAULT_EQUIPPED_ITEMS,
  normalizeEquippedItems,
} from '../data/backpackItems';
import { db } from '../firebase/firebase';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';

function readStoredEquipped(uid, profileEquipped) {
  const v2Key = `wonderpuff_backpack_equipped_v2_${uid || 'guest'}`;
  const legacyKey = `wonderpuff_backpack_equipped_${uid || 'guest'}`;

  try {
    const savedV2 = localStorage.getItem(v2Key);
    if (savedV2) {
      return normalizeEquippedItems(JSON.parse(savedV2));
    }
    const savedLegacy = localStorage.getItem(legacyKey);
    if (savedLegacy) {
      return normalizeEquippedItems(JSON.parse(savedLegacy));
    }
  } catch {
    // Fallback below if storage unavailable
  }

  if (profileEquipped) {
    return normalizeEquippedItems(profileEquipped);
  }
  return { ...DEFAULT_EQUIPPED_ITEMS };
}

export default function BackpackPage() {
  const navigate = useNavigate();
  const { user, profile, stats } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const uid = user?.uid || null;
  const v2StorageKey = `wonderpuff_backpack_equipped_v2_${uid || 'guest'}`;

  const [activeCategory, setActiveCategory] = useState('all');
  const [previewItemId, setPreviewItemId] = useState(null);
  const [isReacting, setIsReacting] = useState(false);
  const [reactionKey, setReactionKey] = useState(0);
  const reactionTimerRef = useRef(null);

  const [equippedItems, setEquippedItems] = useState(() =>
    readStoredEquipped(uid, profile?.backpackEquipped)
  );

  useEffect(() => {
    setEquippedItems(readStoredEquipped(uid, profile?.backpackEquipped));
  }, [uid, profile?.backpackEquipped]);

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) {
        clearTimeout(reactionTimerRef.current);
      }
    };
  }, []);

  const triggerPipReaction = () => {
    if (reactionTimerRef.current) {
      clearTimeout(reactionTimerRef.current);
    }
    setReactionKey((k) => k + 1);
    setIsReacting(true);
    reactionTimerRef.current = setTimeout(() => {
      setIsReacting(false);
    }, 750);
  };

  const persistEquippedItems = (nextEquipped) => {
    try {
      localStorage.setItem(v2StorageKey, JSON.stringify(nextEquipped));
    } catch {
      // Ignore storage error
    }
    if (uid) {
      setDoc(
        doc(db, 'users', uid),
        { backpackEquipped: nextEquipped },
        { merge: true }
      ).catch(() => {
        // Keep localStorage cache working if Firestore rule/network fails
      });
    }
  };

  const hydratedItems = useMemo(() => {
    return BACKPACK_ITEMS.map((item) => {
      const unlocked = item.unlockCheck ? item.unlockCheck({ stats }) : true;
      const equipped = Boolean(item.slot && equippedItems[item.slot] === item.id);
      const isPreviewing = previewItemId === item.id;
      return { ...item, unlocked, equipped, isPreviewing };
    });
  }, [stats, equippedItems, previewItemId]);

  const previewItem = useMemo(
    () => hydratedItems.find((item) => item.id === previewItemId) || null,
    [hydratedItems, previewItemId]
  );

  // Merge currently previewed item onto saved equippedItems for live character preview
  const displayedEquippedItems = useMemo(() => {
    if (!previewItem || !previewItem.slot || !previewItem.unlocked) {
      return equippedItems;
    }
    return {
      ...equippedItems,
      [previewItem.slot]: previewItem.id,
    };
  }, [equippedItems, previewItem]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return hydratedItems;
    return hydratedItems.filter((item) => item.category === activeCategory);
  }, [hydratedItems, activeCategory]);

  const unlockedCount = hydratedItems.filter((i) => i.unlocked).length;

  const handleEquipItem = (item) => {
    if (!item.unlocked || !item.slot) return;
    playSound('click');

    const nextEquipped = {
      ...equippedItems,
      [item.slot]: item.id,
    };
    setEquippedItems(nextEquipped);
    setPreviewItemId(null);
    persistEquippedItems(nextEquipped);
    triggerPipReaction();

    showToast({
      type: 'success',
      message:
        item.actionType === 'use'
          ? `🐾 ${item.name} is now beside Pip!`
          : `✨ ${item.name} equipped on Pip!`,
    });
  };

  const handleUnequipItem = (slot, item) => {
    if (!slot) return;
    playSound('click');
    const nextEquipped = {
      ...equippedItems,
      [slot]: null,
    };
    setEquippedItems(nextEquipped);
    if (previewItemId === item?.id) {
      setPreviewItemId(null);
    }
    persistEquippedItems(nextEquipped);
    showToast({
      type: 'info',
      message: `🎒 Put ${item?.name || 'item'} back in backpack.`,
    });
  };

  const handleCardSelect = (item) => {
    if (!item.unlocked) return;
    if (!item.slot) {
      if (item.actionType === 'room') {
        playSound('click');
        showToast({
          type: 'info',
          message: `🏠 ${item.name} decorates Pip's Room!`,
        });
      }
      return;
    }

    playSound('click');
    if (item.equipped) {
      // Already equipped; clear any active preview
      setPreviewItemId(null);
      return;
    }
    setPreviewItemId((current) => (current === item.id ? null : item.id));
  };

  return (
    <GameShell>
      <div className="wp-themed-page-bg relative flex flex-1 flex-col overflow-x-hidden bg-[#F7ECFC]">
        {/* Active Theme Ambient Backdrop */}
        <ThemeBackdrop variant="page" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-1 flex-col gap-5 px-4 py-6 sm:px-6">
          {/* Pip's Backpack Header Card */}
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/94 p-5 shadow-[0_12px_28px_-8px_rgba(78,56,118,0.14)] backdrop-blur-md">
            <div className="flex items-center gap-3.5">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#F4C2DA] bg-[#FFF3F9] text-3xl">
                🎒
              </div>
              <div>
                <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D] md:text-[1.75rem]">
                  Pip&apos;s Backpack
                </h1>
                <p className="text-xs font-semibold text-[#6F5893] md:text-sm">
                  Choose an item, preview it on Pip, and equip your favorites! ✨
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-4 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#B82D6F] sm:text-sm">
              <Sparkles className="h-4 w-4" />
              <span>
                {unlockedCount} / {hydratedItems.length} Discovered
              </span>
            </span>
          </header>

          {/* Responsive Two-Column Workspace: Mobile Preview First -> Categories -> Grid; Desktop Left Preview (38%) + Right Inventory */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(320px,37%)_1fr] lg:items-start">
            {/* LEFT (Desktop) / FIRST (Mobile): Pip Character Preview */}
            <PipLookPreview
              equippedItems={displayedEquippedItems}
              previewItem={previewItem}
              isReacting={isReacting}
              reactionKey={reactionKey}
              onUnequipSlot={handleUnequipItem}
            />

            {/* RIGHT (Desktop) / BELOW PREVIEW (Mobile): Categories + Item Grid */}
            <section aria-label="Backpack items" className="flex min-w-0 flex-col gap-4">
              {/* Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Backpack categories"
                className="flex flex-wrap items-center gap-2"
              >
                {BACKPACK_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => {
                        playSound('click');
                        setActiveCategory(cat.id);
                      }}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-[var(--font-display)] text-sm font-semibold transition-all duration-150 ${
                        isActive
                          ? 'border-[#E7B5D4] bg-[#F8EBF6] text-[#9A235C] shadow-[0_4px_14px_-4px_rgba(217,67,139,0.2)]'
                          : 'border-[#E5DAFA] bg-[#FFFDF9]/88 text-[#6C5591] hover:bg-[#FAF5FF]'
                      }`}
                    >
                      <span aria-hidden="true">{cat.icon}</span>
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Collection Item Grid */}
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item) => {
                  const isLocked = !item.unlocked;
                  const isHighlighted = item.isPreviewing || item.equipped;
                  const isEquippable = Boolean(item.slot && !isLocked);

                  return (
                    <article
                      key={item.id}
                      onClick={() => handleCardSelect(item)}
                      className={`flex flex-col justify-between rounded-[1.75rem] border-2 p-3.5 text-center transition-all duration-150 ${
                        isLocked
                          ? 'border-[#E5DAFA] bg-[#F6F1FC]/90 opacity-85'
                          : item.isPreviewing
                            ? 'cursor-pointer border-[#EC549D] bg-[#FFFDF9] ring-4 ring-[#FFE0EF] shadow-[0_14px_28px_-8px_rgba(236,84,157,0.28)]'
                            : isHighlighted
                              ? 'cursor-pointer border-[#F4B3D1] bg-[#FFFDF9] shadow-[0_12px_26px_-8px_rgba(236,84,157,0.22)] hover:-translate-y-1'
                              : isEquippable
                                ? 'cursor-pointer border-[#DFCEFA] bg-[#FFFDF9]/96 shadow-[0_10px_24px_-10px_rgba(78,56,118,0.14)] hover:-translate-y-1 hover:border-[#CBB5F7]'
                                : 'border-[#DFCEFA] bg-[#FFFDF9]/96 shadow-[0_10px_24px_-10px_rgba(78,56,118,0.14)] hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <div className="flex w-full items-center justify-between">
                          <span className="rounded-full bg-[#F5EEFF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#6D4D9A]">
                            {item.rarity}
                          </span>
                          {isLocked ? (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#EAE0F8] text-[#7D639B]">
                              <Lock className="h-3.5 w-3.5" />
                            </span>
                          ) : item.isPreviewing ? (
                            <span className="rounded-full bg-[#FFE6F1] px-2 py-0.5 text-[10px] font-extrabold text-[#B82D6F]">
                              Preview
                            </span>
                          ) : null}
                        </div>

                        <div
                          className={`mt-2 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#EFE3FA] bg-[#FAF6FF] sm:h-22 sm:w-22 ${
                            !isLocked ? 'animate-puff-float-slow' : ''
                          }`}
                        >
                          <BackpackArtwork
                            itemId={item.id}
                            locked={isLocked}
                            className="h-18 w-18"
                          />
                        </div>

                        <h2 className="mt-2.5 font-[var(--font-display)] text-sm font-bold text-[#45315D] sm:text-base">
                          {isLocked ? '???' : item.name}
                        </h2>
                        <p className="mt-0.5 text-xs font-semibold leading-snug text-[#725B96]">
                          {isLocked
                            ? item.unlockRequirementText || 'Keep exploring to unlock!'
                            : item.description}
                        </p>
                      </div>

                      <div
                        className="mt-3.5"
                        onClick={(e) => {
                          if (!isLocked) e.stopPropagation();
                        }}
                      >
                        {isLocked ? (
                          <div className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border border-[#DFCEFA] bg-[#EFE8FB] px-3 py-2 font-[var(--font-display)] text-xs font-bold text-[#7D639B]">
                            <Lock className="h-3.5 w-3.5" />
                            <span>Locked</span>
                          </div>
                        ) : item.actionType === 'room' ? (
                          <button
                            type="button"
                            onClick={() => {
                              playSound('click');
                              navigate('/room');
                            }}
                            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#DDD0F4] bg-[#FAF6FF] px-3 py-2 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] transition-colors hover:border-[#C7B0EE] hover:bg-[#F1E8FE] active:scale-95"
                          >
                            <Home className="h-3.5 w-3.5" />
                            <span>For Pip&apos;s Room</span>
                          </button>
                        ) : item.actionType === 'owned' ? (
                          <div className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-xl border border-[#E5DAFA] bg-[#FAF6FF] px-3 py-2 font-[var(--font-display)] text-xs font-bold text-[#5B3E82]">
                            <span>Owned</span>
                          </div>
                        ) : item.isPreviewing ? (
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleEquipItem(item)}
                              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-[#FFAFD5]/60 bg-gradient-to-b from-[#F05FA4] to-[#D9438B] px-2.5 py-2 font-[var(--font-display)] text-xs font-bold text-white shadow-[0_6px_14px_-4px_rgba(217,67,139,0.4)] transition-all hover:from-[#F46AAE] hover:to-[#DE4B92] active:scale-95"
                            >
                              {item.actionType === 'use' ? 'Activate' : 'Equip'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                playSound('click');
                                setPreviewItemId(null);
                              }}
                              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl border border-[#DDD0F4] bg-[#FAF6FF] px-2.5 py-2 font-[var(--font-display)] text-xs font-bold text-[#6F5893] transition-colors hover:bg-[#EFE6FC] active:scale-95"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : item.equipped ? (
                          <button
                            type="button"
                            onClick={() => handleUnequipItem(item.slot, item)}
                            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#A6DFB8] bg-[#EFFDF3] px-3 py-2 font-[var(--font-display)] text-xs font-bold text-[#237443] transition-colors hover:bg-[#E1FAEA] active:scale-95"
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            <span>
                              {item.actionType === 'use' ? 'Active' : 'Equipped'}
                            </span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleEquipItem(item)}
                            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl border border-[#DDD0F4] bg-[#FAF6FF] px-3 py-2 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] transition-colors hover:border-[#EC549D] hover:bg-[#FFE6F1] hover:text-[#B82D6F] active:scale-95"
                          >
                            <span>
                              {item.actionType === 'use' ? 'Use' : 'Equip'}
                            </span>
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
