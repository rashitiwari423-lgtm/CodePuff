import React from 'react';
import { Star } from 'lucide-react';
import ReadAloudButton from './ReadAloudButton';
import { soundManager } from '../../utils/soundManager';

export default function ActivityHeader({
  questionNumber = 1,
  totalQuestions = 4,
  conceptLabel = 'Learning Activity',
  prompt = '',
  isSpeaking = false,
  onReadAloud,
  showHint = false,
  onToggleHint,
  starsEarned = 0,
  completed = false,
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] border-2 border-[#DFCEFA] bg-[#FFFDF9]/96 px-4 py-3.5 shadow-[0_10px_24px_-10px_rgba(91,62,130,0.16)] sm:px-5">
      <div className="flex min-w-0 flex-1 items-center gap-3.5">
        <ReadAloudButton
          isSpeaking={isSpeaking}
          onSpeak={onReadAloud}
          compact
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#7D639B]">
            <span>
              Activity {questionNumber} of {totalQuestions}
            </span>
            <span aria-hidden="true">&bull;</span>
            <span className="capitalize text-[#5B3E82]">{conceptLabel}</span>
          </div>
          <h1 className="mt-0.5 font-[var(--font-display)] text-xl font-extrabold leading-snug tracking-tight text-[#3E2859] sm:text-2xl lg:text-[1.75rem]">
            {prompt}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span
          aria-label={`${completed ? starsEarned : 0} of 3 stars`}
          className="hidden items-center gap-1 rounded-full border border-[#F2D99A] bg-[#FFF9E6] px-3 py-1.5 text-xs font-extrabold text-[#8A540E] sm:inline-flex"
        >
          <Star className="h-3.5 w-3.5 fill-[#FFD66B] text-[#C8841B]" />
          {completed ? starsEarned : 0}/3
        </span>

        <button
          type="button"
          onClick={() => {
            soundManager.play('click');
            onToggleHint?.();
          }}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-2xl border-2 px-4 py-2 font-[var(--font-display)] text-xs font-bold shadow-xs transition-all duration-150 active:scale-95 sm:text-sm ${
            showHint
              ? 'border-[#E5B869] bg-[#FFF2CC] text-[#7A4E10] ring-2 ring-[#FFE7A3]'
              : 'border-[#F2D99A] bg-[#FFF9E6] text-[#8A540E] hover:bg-[#FFF2CC]'
          }`}
        >
          <span>💡 Hint</span>
        </button>
      </div>
    </header>
  );
}
