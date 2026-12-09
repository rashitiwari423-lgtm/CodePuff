import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Backpack, Gem, RotateCcw, Sparkles, Star, X } from 'lucide-react';
import { SHOP_CATEGORIES, SHOP_ITEMS, matchesShopCategory } from '../../data/shopItemsData';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useEquipment } from '../../context/EquipmentContext';
import { useToast } from '../../context/ToastContext';
import { useSound } from '../../hooks/useSound';
import { BuddyCharacter } from '../characters/BuddyCharacter';
import ItemArtwork from '../customization/ItemArtwork';
import ShopItem from './ShopItem';

export default function Shop() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { theme, activeBuddyId, activeBuddy } = useTheme();
  const {
    equippedItems,
    ownedItems,
    starsBalance,
    inventoryLoading,
    buyItem,
    equipItem,
  } = useEquipment();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [activeCategory, setActiveCategory] = useState('all');
  const [ownershipFilter, setOwnershipFilter] = useState('all');
  const [previewItem, setPreviewItem] = useState(null);
  const [buyingId, setBuyingId] = useState(null);
  const [unlockedModalItem, setUnlockedModalItem] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const gems = user ? (profile?.gems ?? 12) : 20;
  const pdf = theme.pdf || {};
  const isSpace = theme.id === 'space';
  const accentColor = pdf.accentColor || '#EC4899';

  const previewEquippedItems = useMemo(() => {
    if (!previewItem?.slot) return equippedItems;
    return {
      ...equippedItems,
      [previewItem.slot]: previewItem.id,
    };
  }, [equippedItems, previewItem]);

  const filteredItems = useMemo(() => {
    return SHOP_ITEMS.filter((item) => {
      const catMatch = matchesShopCategory(item, activeCategory);
      const ownMatch = ownershipFilter === 'all' || Boolean(ownedItems[item.id]);
      return catMatch && ownMatch;
    });
  }, [activeCategory, ownershipFilter, ownedItems]);

  const handleTryOn = (item) => {
    playSound('click');
    if (item.slot) {
      setPreviewItem((cur) => (cur?.id === item.id ? null : item));
    } else {
      setFeedback({
        type: 'info',
        text: `🏠 ${item.name} decorates ${activeBuddy.name}'s Room!`,
      });
    }
  };

  const handleBuy = async (item) => {
    if (!item || buyingId) return;
    setFeedback(null);

    if (ownedItems[item.id]) {
      setFeedback({ type: 'info', text: `✓ You already own ${item.name}!` });
      return;
    }

    setBuyingId(item.id);
    try {
      const res = await buyItem(item);
      if (res.ok) {
        playSound('purchase');
        setPreviewItem(null);
        setUnlockedModalItem(item);
        setFeedback({
          type: 'success',
          text: `✨ Yay! ${item.name} added to your collection!`,
        });
        showToast({ type: 'reward', message: `⭐ Unlocked ${item.name}!` });
      } else if (res.reason === 'insufficient_stars') {
        playSound('wrong');
        const msg = res.message || 'Keep exploring to earn more stars! ⭐';
        setFeedback({ type: 'warning', text: msg });
        showToast({ type: 'warning', message: msg });
      } else if (res.reason === 'already_owned') {
        setFeedback({ type: 'info', text: `✓ You already own ${item.name}!` });
      }
    } catch {
      const msg = 'Keep exploring to earn more stars! ⭐';
      setFeedback({ type: 'warning', text: msg });
    } finally {
      setBuyingId(null);
    }
  };

  const handleEquipNowFromModal = () => {
    if (!unlockedModalItem) return;
    playSound('click');
    if (unlockedModalItem.roomPlaceable) {
      setUnlockedModalItem(null);
      navigate('/room?tab=decorate');
      return;
    }
    if (unlockedModalItem.slot) {
      equipItem(unlockedModalItem);
      showToast({
        type: 'success',
        message: `✨ Equipped ${unlockedModalItem.name} on ${activeBuddy.name}!`,
      });
    }
    setUnlockedModalItem(null);
  };

  const handleEquipOwned = (item) => {
    playSound('click');
    const res = equipItem(item);
    if (res.ok) {
      showToast({
        type: 'success',
        message: `✨ ${item.name} equipped on ${activeBuddy.name}!`,
      });
    }
  };

  if (inventoryLoading) {
    return (
      <div className="flex flex-1 items-center justify-center py-20">
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md">
          <Sparkles className="h-5 w-5 animate-spin text-[#EC4899]" />
          <span className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F]">
            Opening Puff Shop...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 px-4 pt-4 md:max-w-[1180px] md:gap-5 md:px-6 md:py-6">
      {/* Top Row: [←] ⭐ Puff Shop + Balance + Backpack Shortcut */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              navigate(-1);
            }}
            aria-label="Go back"
            data-theme-isolated="true"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#231D3F] shadow-xs transition-transform active:scale-95 md:hidden"
          >
            <ArrowLeft className="h-4.5 w-4.5" strokeWidth={2.6} />
          </button>

          <div
            data-theme-isolated="true"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 shadow-xs"
          >
            <Star className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
            <h1 className="font-[var(--font-display)] text-lg font-extrabold text-[#231D3F] sm:text-xl">
              Puff Shop
            </h1>
          </div>
        </div>

        <div data-theme-isolated="true" className="flex items-center gap-2">
          <div
            data-testid="shop-stars-balance"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-extrabold text-[#231D3F] shadow-xs"
          >
            <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="tabular-nums">{starsBalance}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-extrabold text-[#231D3F] shadow-xs">
            <Gem className="h-4 w-4 text-[#38BDF8]" />
            <span className="tabular-nums">{gems}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              navigate('/backpack');
            }}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#231D3F] px-3.5 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-white shadow-xs transition-transform active:scale-95 sm:text-sm"
          >
            <Backpack className="h-4 w-4" />
            <span>Backpack</span>
          </button>
        </div>
      </header>

      {/* Main Split Grid: Buddy Preview Left (Desktop) + Shop Catalog Right */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[340px_1fr] lg:items-start">
        {/* Left: Buddy Shop Greeter & Live Try-On Stage */}
        <aside
          data-theme-isolated="true"
          className="flex flex-col items-center rounded-[2rem] bg-white p-4 text-center shadow-[0_14px_34px_-12px_rgba(30,27,75,0.16)] lg:sticky lg:top-22"
        >
          <div className="w-full rounded-2xl bg-[#FAF6FF] px-3.5 py-2.5 text-xs font-extrabold text-[#231D3F]">
            {previewItem
              ? `👀 Trying on: ${previewItem.name} (${previewItem.price} ⭐)`
              : `Welcome to Puff Shop! Use your stars to get cool items! ✨`}
          </div>

          <div className="relative mt-3 flex w-full items-center justify-center rounded-[1.5rem] bg-gradient-to-b from-[#FCECF8] via-[#F7ECFF] to-[#E6F7DC] py-4">
            <BuddyCharacter
              buddyId={activeBuddyId}
              mood={unlockedModalItem ? 'excited' : 'happy'}
              equippedItems={previewEquippedItems}
              className="h-auto w-36 sm:w-44"
            />
          </div>

          {previewItem && (
            <div className="mt-3 flex w-full items-center gap-2">
              <button
                type="button"
                onClick={() => handleBuy(previewItem)}
                style={{ backgroundColor: accentColor }}
                className="min-h-[44px] flex-1 cursor-pointer rounded-xl px-3 py-2 font-[var(--font-display)] text-xs font-extrabold text-white shadow-xs active:scale-95"
              >
                Buy {previewItem.name} ({previewItem.price} ⭐)
              </button>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Reset preview"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-[#F3EEFC] text-[#5E5278]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          )}

          <p className="mt-2.5 text-[11px] font-bold text-[#6E5C89]">
            Earn stars in Worlds &amp; Room Care, then equip gear in your Backpack!
          </p>
        </aside>

        {/* Right: Categories + Ownership Toggle + Item Cards */}
        <section aria-label="Shop catalog" className="flex min-w-0 flex-col gap-3.5">
          {/* Category Pills + Owned Filter */}
          <div data-theme-isolated="true" className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
            <div
              role="tablist"
              aria-label="Shop categories"
              className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap"
            >
              {SHOP_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playSound('click');
                      setActiveCategory(cat.id);
                    }}
                    className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-[var(--font-display)] text-xs font-extrabold shadow-xs transition-transform active:scale-95 sm:text-sm ${
                      active ? 'text-white' : 'bg-white text-[#5E5278] hover:bg-[#FAF5FF]'
                    }`}
                    style={active ? { backgroundColor: accentColor } : undefined}
                  >
                    <span aria-hidden="true">{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex shrink-0 self-end rounded-full bg-white p-1 shadow-xs sm:self-start">
              {['all', 'owned'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setOwnershipFilter(tab);
                  }}
                  className={`cursor-pointer rounded-full px-3 py-1 font-[var(--font-display)] text-xs font-extrabold capitalize transition-colors ${
                    ownershipFilter === tab ? 'bg-[#231D3F] text-white' : 'text-[#5E5278]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div
              role="status"
              data-theme-isolated="true"
              className={`rounded-2xl border-2 px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-extrabold shadow-xs ${
                feedback.type === 'success'
                  ? 'border-[#86EFAC] bg-[#ECFDF5] text-[#166534]'
                  : feedback.type === 'warning'
                    ? 'border-[#FDE047] bg-[#FEFCE8] text-[#854D0E]'
                    : 'border-[#DDD6FE] bg-white text-[#5B21B6]'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Items Grid */}
          {filteredItems.length === 0 ? (
            <div
              data-theme-isolated="true"
              className="flex flex-col items-center justify-center rounded-[2rem] bg-white px-6 py-12 text-center shadow-sm"
            >
              <Sparkles className="h-10 w-10 text-[#EC4899]" />
              <h2 className="mt-2 font-[var(--font-display)] text-lg font-extrabold text-[#231D3F]">
                Nothing here yet!
              </h2>
              <p className="mt-1 text-sm font-bold text-[#6E5C89]">
                Pick a category or keep exploring worlds to earn stars! ⭐
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setOwnershipFilter('all');
                }}
                style={{ backgroundColor: accentColor }}
                className="mt-4 min-h-[44px] cursor-pointer rounded-full px-5 py-2 font-[var(--font-display)] text-sm font-extrabold text-white"
              >
                Show All Items
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {filteredItems.map((item) => {
                const owned = Boolean(ownedItems[item.id]);
                const equipped = Boolean(item.slot && equippedItems[item.slot] === item.id);
                return (
                  <ShopItem
                    key={item.id}
                    item={item}
                    owned={owned}
                    equipped={equipped}
                    isPreviewing={previewItem?.id === item.id}
                    isBuying={buyingId === item.id}
                    accentColor={accentColor}
                    onBuy={handleBuy}
                    onTryOn={handleTryOn}
                    onEquipOwned={handleEquipOwned}
                    onGoToRoom={() => navigate('/room?tab=decorate')}
                  />
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Purchase Unlocked Celebration Modal matching Phase 9 Screenshot */}
      {unlockedModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="New Item Unlocked"
          data-theme-isolated="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/45 p-4 backdrop-blur-xs"
          onClick={() => setUnlockedModalItem(null)}
        >
          <div
            className="animate-puff-pop w-full max-w-xs rounded-[2rem] bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#FEF3C7] px-3 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#B45309]">
                ✨ New Item Unlocked!
              </span>
              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setUnlockedModalItem(null)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F5F3FF] text-[#5E5278]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-b from-[#FCECF8] to-[#EDE9FE] p-3">
              <ItemArtwork item={unlockedModalItem} className="h-22 w-22" />
            </div>

            <p className="mt-3 text-sm font-bold text-[#6E5C89]">You unlocked</p>
            <h2 className="font-[var(--font-display)] text-xl font-extrabold text-[#231D3F]">
              {unlockedModalItem.name}!
            </h2>

            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={handleEquipNowFromModal}
                className="min-h-[46px] flex-1 cursor-pointer rounded-full bg-[#22C55E] px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-white shadow-md transition-transform active:scale-95"
              >
                {unlockedModalItem.roomPlaceable ? 'Place in Room' : 'Equip Now'}
              </button>
              <button
                type="button"
                onClick={() => setUnlockedModalItem(null)}
                className="min-h-[46px] flex-1 cursor-pointer rounded-full bg-[#F3EEFC] px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-[#5E5278] transition-transform active:scale-95"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
