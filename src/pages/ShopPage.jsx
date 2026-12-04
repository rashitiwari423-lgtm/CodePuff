import React from 'react';
import GameShell from '../components/layout/GameShell';
import Shop from '../components/shop/Shop';

export default function ShopPage() {
  return (
    <GameShell>
      <div className="flex flex-1 flex-col bg-[#F7ECFC]">
        <Shop />
      </div>
    </GameShell>
  );
}
