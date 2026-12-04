import React from 'react';
import GameButton from '../common/GameButton';
import { CoinIcon } from '../common/GameIcon';

export default function PurchaseDialog({
  item,
  isPurchasing,
  onCancel,
  onConfirm,
}) {
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="purchase-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#332248]/45 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm rounded-[2rem] border-3 border-[#F3B3D2] bg-[#FFFDF9] p-6 text-center shadow-[0_20px_50px_-10px_rgba(51,34,72,0.35)]">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#F4D5E5] bg-[#FFF2F8] text-4xl">
          {item.icon}
        </div>

        <h2
          id="purchase-dialog-title"
          className="mt-3 font-[var(--font-display)] text-xl font-bold text-[#45315D]"
        >
          Buy {item.name}?
        </h2>

        <p className="mt-1.5 flex items-center justify-center gap-1.5 text-sm font-bold text-[#7D639B]">
          <span>This will cost</span>
          <CoinIcon className="h-4 w-4 shrink-0" />
          <span className="font-extrabold text-[#45315D]">
            {item.price} Coins.
          </span>
        </p>

        <div className="mt-5 flex items-center justify-center gap-3">
          <GameButton
            variant="secondary"
            size="sm"
            disabled={isPurchasing}
            onClick={onCancel}
            className="flex-1 py-2.5 text-sm"
          >
            Cancel
          </GameButton>

          <GameButton
            variant="primary"
            size="sm"
            disabled={isPurchasing}
            onClick={onConfirm}
            className="flex-1 py-2.5 text-sm"
          >
            {isPurchasing ? 'Buying...' : 'Buy ✨'}
          </GameButton>
        </div>
      </div>
    </div>
  );
}
