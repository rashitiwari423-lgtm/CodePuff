import React from 'react';
import { Volume2 } from 'lucide-react';
import { soundManager } from '../../../utils/soundManager';
import { speakText } from '../../../utils/speechReader';

const ANIMAL_SOUND_MAP = {
  '🐱': { key: 'cat', text: 'Meow!' },
  '🐶': { key: 'dog', text: 'Woof!' },
  '🐮': { key: 'cow', text: 'Moo!' },
  '🐑': { key: 'sheep', text: 'Baa!' },
  '🐸': { key: 'frog', text: 'Croak!' },
};

export default function EnglishActivity({
  question,
  revealedCount = 0,
  phase = 0,
  showHint = false,
  isAnswerShown = false,
  onSelectOption,
}) {
  if (question.visualType === 'english-cards') {
    const isAnimalQuiz = question.cards?.some((c) => Boolean(ANIMAL_SOUND_MAP[c.emoji]));

    return (
      <div className="w-full rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-3 py-4 shadow-inner">
        {isAnimalQuiz && (
          <div className="mb-2 flex items-center justify-center gap-1.5 text-xs font-extrabold text-[#237443]">
            <span className={revealedCount === 0 ? 'animate-puff-bush-shake inline-block' : ''}>🌳</span>
            <span>Look who hopped out of the bushes!</span>
            <span className={revealedCount === 0 ? 'animate-puff-bush-shake inline-block' : ''}>🌳</span>
          </div>
        )}

        <div className="flex items-center justify-around gap-2">
          {question.cards.map((card, idx) => {
            const visible = idx < revealedCount || isAnswerShown;
            const isTarget =
              isAnswerShown &&
              String(card.label).toLowerCase() ===
                String(question.correctAnswer).toLowerCase();
            const animalSound = ANIMAL_SOUND_MAP[card.emoji];

            return (
              <div
                key={card.label}
                className={`relative flex flex-col items-center rounded-2xl border-2 px-3.5 py-2.5 transition-all duration-300 ${
                  visible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                } ${
                  isTarget
                    ? 'animate-puff-basket-bounce scale-108 border-[#FFD66B] bg-[#FFFDF0] shadow-[0_0_18px_rgba(255,214,107,0.58)]'
                    : showHint && card.sound
                      ? 'border-[#F4B3D1] bg-[#FFF5FA]'
                      : 'border-[#DFCEFA] bg-[#FAF6FF]'
                }`}
              >
                {(card.sound || animalSound) && (
                  <button
                    type="button"
                    onClick={() => {
                      if (animalSound?.key) {
                        soundManager.play(animalSound.key);
                      } else {
                        soundManager.play('click');
                        speakText(card.sound || card.label);
                      }
                    }}
                    aria-label={`Play sound for ${card.label}`}
                    className="mb-1.5 inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FFE3F0] px-2.5 py-0.5 text-[11px] font-extrabold text-[#B82D6F] transition-transform hover:scale-105 active:scale-95"
                  >
                    <Volume2 className="h-3 w-3" />
                    <span>{card.sound || animalSound?.text}</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={isAnswerShown || !onSelectOption}
                  onClick={() => {
                    if (animalSound?.key) {
                      soundManager.play(animalSound.key);
                    }
                    onSelectOption?.(card.label);
                  }}
                  className="cursor-pointer text-4xl leading-none transition-transform hover:scale-110 active:scale-95 disabled:cursor-default sm:text-5xl"
                >
                  {card.emoji}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.visualType === 'letter-match') {
    return (
      <div className="flex w-full items-center justify-center gap-4 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        <div
          className={`flex h-18 w-18 items-center justify-center rounded-2xl border-3 border-[#B69DF5] bg-[#F5EEFF] font-[var(--font-display)] text-4xl font-extrabold text-[#45315D] shadow-sm transition-transform duration-700 ${
            isAnswerShown ? 'translate-x-4 scale-105' : phase >= 1 ? 'translate-x-1' : ''
          }`}
        >
          {question.bigLetter}
        </div>
        <span className="font-[var(--font-display)] text-2xl font-extrabold text-[#EC549D]">
          {isAnswerShown ? '✨' : '→'}
        </span>
        <div
          className={`flex h-18 w-18 items-center justify-center rounded-2xl border-3 font-[var(--font-display)] text-4xl font-extrabold shadow-sm transition-all duration-500 ${
            isAnswerShown
              ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
              : 'animate-puff-twinkle border-dashed border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
          }`}
        >
          {isAnswerShown ? question.correctAnswer : '?'}
        </div>
      </div>
    );
  }

  if (question.visualType === 'phonics') {
    return (
      <div className="flex w-full flex-col items-center gap-3 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-4 shadow-inner">
        <button
          type="button"
          onClick={() => {
            soundManager.play('click');
            speakText(question.soundHint || question.letter);
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#F4B3D1] bg-[#FFE6F1] px-5 py-1.5 transition-transform hover:scale-105 active:scale-95"
        >
          <Volume2 className="h-4 w-4 text-[#B82D6F]" />
          <span className="font-[var(--font-display)] text-2xl font-extrabold text-[#B82D6F]">
            {isAnswerShown && question.letter === '?'
              ? question.correctAnswer
              : question.letter}
          </span>
          <span className="text-xs font-extrabold text-[#5B3E82]">
            &ldquo;{question.soundHint}&rdquo;
          </span>
        </button>
        <div className="flex items-center justify-center gap-3">
          {question.cards.map((c) => {
            const isWin = isAnswerShown && c.label === question.correctAnswer;
            return (
              <div
                key={c.label}
                className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 text-3xl transition-all duration-300 ${
                  isWin
                    ? 'animate-puff-basket-bounce scale-110 border-[#57C785] bg-[#ECFFF2]'
                    : 'border-[#DFCEFA] bg-[#FAF6FF]'
                }`}
              >
                {c.emoji}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.visualType === 'rhyme' || question.visualType === 'word-build') {
    const builtWord =
      question.visualType === 'word-build' && isAnswerShown
        ? question.patternWord.replace('_', question.correctAnswer)
        : question.targetWord || question.patternWord;

    return (
      <div className="relative flex w-full flex-col items-center gap-2.5 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        {isAnswerShown && question.visualType === 'rhyme' && (
          <div aria-hidden="true" className="pointer-events-none flex gap-3 text-lg">
            <span className="animate-puff-sparkle-pop">🎵</span>
            <span className="animate-puff-sparkle-pop" style={{ animationDelay: '0.15s' }}>🎶</span>
          </div>
        )}

        <span
          className={`text-4xl leading-none ${
            isAnswerShown ? 'animate-puff-basket-bounce' : 'animate-puff-float-slow'
          }`}
        >
          {question.targetEmoji || question.wordEmoji}
        </span>

        <button
          type="button"
          onClick={() => {
            soundManager.play('click');
            speakText(builtWord.replaceAll('_', ''));
          }}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-6 py-1.5 font-[var(--font-display)] text-2xl font-extrabold tracking-widest transition-all ${
            isAnswerShown
              ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
              : 'border-[#DFCEFA] bg-[#FAF6FF] text-[#45315D] hover:border-[#B69DF5]'
          }`}
        >
          <Volume2 className="h-4 w-4 text-[#7F61DF]" />
          <span>{builtWord}</span>
        </button>

        {isAnswerShown && question.visualType === 'rhyme' && (
          <p className="font-[var(--font-display)] text-xs font-bold text-[#1E6B3E]">
            🎵 {question.targetWord} ↔ {question.correctAnswer} rhyme together!
          </p>
        )}
      </div>
    );
  }

  if (question.visualType === 'sentence-fill') {
    return (
      <div className="flex w-full flex-col items-center gap-3 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-4 py-5 shadow-inner">
        <span className="animate-puff-float text-4xl leading-none">{question.sceneEmoji}</span>
        <p className="flex flex-wrap items-center justify-center gap-2 font-[var(--font-display)] text-lg font-bold text-[#45315D]">
          <span>{question.sentenceParts[0]}</span>
          <span
            className={`rounded-xl border-2 px-3 py-0.5 transition-all ${
              isAnswerShown
                ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2] text-[#1E6B3E]'
                : 'animate-puff-twinkle border-[#EC549D] bg-[#FFE6F1] text-[#B82D6F]'
            }`}
          >
            {isAnswerShown ? question.correctAnswer : '___'}
          </span>
          <span>{question.sentenceParts[2]}</span>
        </p>
      </div>
    );
  }

  // story-sequence
  return (
    <div className="flex w-full items-center justify-around gap-2 rounded-3xl border-2 border-[#E5D7FA] bg-[#FFFDF9]/94 px-3 py-5 shadow-inner">
      {question.steps.map((s, idx) => (
        <div
          key={idx}
          className={`flex flex-col items-center rounded-2xl border-2 px-3 py-2.5 transition-all duration-300 ${
            idx === 0 && (isAnswerShown || showHint)
              ? 'animate-puff-basket-bounce border-[#57C785] bg-[#ECFFF2]'
              : isAnswerShown
                ? 'animate-puff-float-slow border-[#DFCEFA] bg-[#FAF6FF]'
                : 'border-[#DFCEFA] bg-[#FAF6FF]'
          }`}
          style={{ animationDelay: `${idx * 120}ms` }}
        >
          <span className="mb-1 rounded-full bg-[#EFE6FC] px-2 text-[10px] font-extrabold text-[#5B3E82]">
            {idx + 1}
          </span>
          <span className="text-3xl leading-none">{s.emoji}</span>
          <span className="mt-1 text-[11px] font-extrabold text-[#5B3E82]">{s.step}</span>
        </div>
      ))}
    </div>
  );
}
