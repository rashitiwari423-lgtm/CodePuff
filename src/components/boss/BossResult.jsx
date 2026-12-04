import React from 'react';
import { ArrowRight, Trophy } from 'lucide-react';
import GameButton from '../common/GameButton';
import BossReward from './BossReward';
import { PipArtwork } from '../home/PipCompanion';

export default function BossResult({
  bossName = 'NullBug',
  xp = 100,
  coins = 50,
  stars = 3,
  achievementTitle = 'Debugger Achievement',
  alreadyDefeated = false,
  onContinue,
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="boss-result-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23143C]/65 p-4 backdrop-blur-xs"
    >
      <div className="relative flex w-full max-w-md flex-col items-center rounded-[2.2rem] border-3 border-[#F3B3D2] bg-gradient-to-b from-[#FFFDF9] to-[#FFF2FA] p-6 text-center shadow-[0_24px_60px_-12px_rgba(32,16,64,0.65)]">
        <span className="rounded-full border border-[#8ADBA3] bg-[#ECFFF2] px-3.5 py-1 text-xs font-extrabold tracking-wide uppercase text-[#1E6B3E]">
          ✨ Victory ✨
        </span>

        <h2
          id="boss-result-title"
          className="mt-3 font-[var(--font-display)] text-2xl font-extrabold text-[#45315D] sm:text-3xl"
        >
          🎉 {bossName.toUpperCase()} DEFEATED!
        </h2>

        <p className="mt-1 text-sm font-bold text-[#6E5693]">
          Pip fixed every bug and restored the Code Crystal!
        </p>

        <div className="my-2">
          <PipArtwork
            className="h-auto w-36 drop-shadow-[0_10px_14px_rgba(69,49,93,0.18)]"
            ariaLabel="Pip celebrating NullBug Defeated"
          />
        </div>

        <div className="mt-1 mb-3">
          <BossReward
            xp={xp}
            coins={coins}
            stars={stars}
            alreadyClaimed={alreadyDefeated}
          />
        </div>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#F2D99A] bg-[#FFF9E6] px-4 py-1.5 text-xs font-extrabold text-[#8A540E]">
          <Trophy className="h-4 w-4 text-[#C8841B]" />
          <span>🏆 Unlocked: {achievementTitle}</span>
        </div>

        <GameButton
          variant="primary"
          size="md"
          onClick={onContinue}
          className="w-full"
        >
          <span>Back to Worlds</span>
          <ArrowRight className="h-4 w-4" />
        </GameButton>
      </div>
    </div>
  );
}
