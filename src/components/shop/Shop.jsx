import React, { useMemo, useState } from 'react';
import { SHOP_CATEGORIES, SHOP_ITEMS } from '../../data/shopItemsData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useSound } from '../../hooks/useSound';
import { TinyBunnyIcon } from '../common/GameIcon';
import CurrencyDisplay from './CurrencyDisplay';
import CategoryTabs from './CategoryTabs';
import ShopItem from './ShopItem';
import PurchaseDialog from './PurchaseDialog';

export default function Shop() {
  const { user, profile, inventory, authLoading, purchaseItem } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [activeCategory, setActiveCategory] = useState('all');
  const [ownershipFilter, setOwnershipFilter] = useState('all'); // 'all' | 'owned'
  const [pendingItem, setPendingItem] = useState(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text: string }

  const coins = user ? (profile?.coins ?? 0) : 0;
  const gems = user ? (profile?.gems ?? 12) : 0;

  const filteredItems = useMemo(() => {
    return SHOP_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      const matchesOwnership =
        ownershipFilter === 'all' || Boolean(inventory[item.id]);
      return matchesCategory && matchesOwnership;
    });
  }, [activeCategory, ownershipFilter, inventory]);

  const handleRequestBuy = (item) => {
    setFeedback(null);

    if (inventory[item.id]) return;

    if (!user) {
      setFeedback({
        type: 'error',
        text: 'Please log in to spend your Puffland coins! 🌸',
      });
      return;
    }

    if (coins < item.price) {
      playSound('wrong');
      const msg = 'You need more coins! Keep completing challenges 🌸';
      setFeedback({ type: 'error', text: msg });
      showToast({ type: 'warning', message: msg });
      return;
    }

    setPendingItem(item);
  };

  const handleConfirmPurchase = async () => {
    if (!pendingItem) return;
    const itemToBuy = pendingItem;
    setIsPurchasing(true);

    try {
      const result = await purchaseItem(itemToBuy);
      if (result.ok) {
        playSound('purchase');
        setFeedback({
          type: 'success',
          text: `✨ Item Purchased! ${itemToBuy.name} is now yours.`,
        });
        showToast({ type: 'reward', message: '💰 Item Purchased!' });
      } else if (result.reason === 'insufficient_coins') {
        playSound('wrong');
        const msg = 'You need more coins! Keep completing challenges 🌸';
        setFeedback({ type: 'error', text: msg });
        showToast({ type: 'warning', message: msg });
      } else if (result.reason === 'already_owned') {
        setFeedback({
          type: 'error',
          text: 'You already own this cute item! 🌸',
        });
      }
    } catch (err) {
      console.error('Shop purchase failed:', err);
      const msg = 'Something went wrong. Please try again 💗';
      setFeedback({ type: 'error', text: msg });
      showToast({ type: 'error', message: msg });
    } finally {
      setIsPurchasing(false);
      setPendingItem(null);
    }
  };

  if (authLoading) {
    return (
      <div className="flex flex-1 items-center justify-center py-20">
        <div className="flex items-center gap-3 rounded-full border-2 border-[#E6D8FA] bg-[#FFFDF9] px-6 py-3 shadow-sm">
          <TinyBunnyIcon className="h-8 w-8 animate-pulse" />
          <span className="font-[var(--font-display)] text-base font-bold text-[#5B3E82]">
            Pip is opening the shop... 🐰✨
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col gap-4 px-4 py-4 lg:px-6 lg:py-5">
      {/* Header + Player Currency */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D] md:text-3xl">
            🛍️ Puff Shop
          </h1>
          <p className="text-sm font-bold text-[#7D639B]">
            Make your coding world a little more magical! ✨
          </p>
        </div>

        <CurrencyDisplay coins={coins} gems={gems} />
      </div>

      {/* Categories & Owned Filter */}
      <CategoryTabs
        categories={SHOP_CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        ownershipFilter={ownershipFilter}
        onSelectOwnershipFilter={setOwnershipFilter}
      />

      {/* Purchase Feedback Banner */}
      {feedback && (
        <div
          role="status"
          className={`rounded-2xl border-2 px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-bold shadow-xs ${
            feedback.type === 'success'
              ? 'border-[#8ADBA3] bg-[#EBFFF1] text-[#1E6B3E]'
              : 'border-[#F4B3D1] bg-[#FFE6F1] text-[#B82D6F]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Items Grid or Empty Owned State */}
      {filteredItems.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-[2rem] border-3 border-[#E6D8FA] bg-[#FFFDF9] px-6 py-14 text-center shadow-sm">
          <TinyBunnyIcon className="h-14 w-14" />
          <h2 className="mt-3 font-[var(--font-display)] text-xl font-bold text-[#45315D]">
            You haven&apos;t bought anything yet!
          </h2>
          <p className="mt-1 text-sm font-bold text-[#7D639B]">
            Complete quests and coding challenges to earn coins. 🌸
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <ShopItem
              key={item.id}
              item={item}
              owned={Boolean(inventory[item.id])}
              onRequestBuy={handleRequestBuy}
            />
          ))}
        </div>
      )}

      {/* Confirmation Dialog */}
      <PurchaseDialog
        item={pendingItem}
        isPurchasing={isPurchasing}
        onCancel={() => setPendingItem(null)}
        onConfirm={handleConfirmPurchase}
      />
    </div>
  );
}
