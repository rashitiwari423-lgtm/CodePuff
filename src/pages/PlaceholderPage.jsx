import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import SoftPinkCard from '../components/common/SoftPinkCard';
import GameButton from '../components/common/GameButton';
import { TinyBunnyIcon } from '../components/common/GameIcon';

export default function PlaceholderPage({ title, description }) {
  const navigate = useNavigate();

  return (
    <GameShell>
      <section className="flex flex-1 items-center justify-center bg-[#F6F1FF] px-6 py-12">
        <SoftPinkCard padding="p-8" className="max-w-md text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#F4B3D1] bg-[#FFF9F3]">
            <TinyBunnyIcon className="h-10 w-10" />
          </div>

          <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]">
            {title}
          </h1>

          <p className="mt-2 text-sm font-semibold text-[#664C86]">
            {description}
          </p>

          <div className="mt-6">
            <GameButton variant="secondary" size="md" onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </GameButton>
          </div>
        </SoftPinkCard>
      </section>
    </GameShell>
  );
}
