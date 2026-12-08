import React from 'react';

export default function QuestionCard({ level }) {
  return (
    <div className="rounded-2xl border-2 border-[#F4C2DA] bg-gradient-to-r from-[#FFF3F8] via-[#FFF8FC] to-[#F8F2FF] px-5 py-3.5 text-[#45315D] shadow-[0_6px_16px_-8px_rgba(236,84,157,0.2)]">
      <p className="flex items-center gap-2.5 font-[var(--font-display)] text-xl font-extrabold leading-snug tracking-tight text-[#3E2859] sm:text-2xl lg:text-[1.65rem]">
        <span aria-hidden="true" className="shrink-0 text-2xl leading-none">
          ⭐
        </span>
        <span>{level.questionPrompt}</span>
      </p>
    </div>
  );
}
