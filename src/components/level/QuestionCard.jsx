import React from 'react';

export default function QuestionCard({ level }) {
  return (
    <div className="rounded-2xl border-2 border-[#F4C2DA] bg-[#FFF2F7] px-4 py-3 text-[#45315D]">
      <p className="flex items-start gap-2 text-sm font-extrabold leading-relaxed text-[#45315D]">
        <span aria-hidden="true" className="mt-0.5 text-[#F5B731]">
          ⭐
        </span>
        <span>{level.questionPrompt}</span>
      </p>
    </div>
  );
}
