import React from 'react';

/**
 * Activity-specific reward celebration accent matching Phase 4:
 * - mathMCQ: bouncing stars & sparkles
 * - pathCoding: celebratory star goal pop
 * - visualReasoning: shining checkmark pop
 */
export function RewardAnimation({ activityType = 'mathMCQ' }) {
  if (activityType === 'pathCoding') {
    return (
      <span
        aria-hidden="true"
        className="animate-puff-pip-hop inline-flex items-center gap-1 text-lg"
      >
        ⭐✨
      </span>
    );
  }
  if (activityType === 'visualReasoning') {
    return (
      <span
        aria-hidden="true"
        className="animate-puff-sparkle-pop inline-flex items-center gap-1 text-lg"
      >
        🎯✨
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="animate-puff-item-pop inline-flex items-center gap-1 text-lg"
    >
      🌟✨
    </span>
  );
}

export function CorrectFeedback({ buddyName = 'Buddy', activityType = 'mathMCQ', message }) {
  const defaultMsg =
    activityType === 'pathCoding'
      ? `Woohoo! ${buddyName} reached the star!`
      : activityType === 'visualReasoning'
        ? `Sharp eyes! ${buddyName} is cheering for you!`
        : `Awesome! ${buddyName} loves your math skills!`;

  return (
    <div
      role="status"
      className="animate-puff-item-pop flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#86EFAC] bg-[#DCFCE7] px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-extrabold text-[#15803D] shadow-xs"
    >
      <RewardAnimation activityType={activityType} />
      <span>{message || defaultMsg}</span>
    </div>
  );
}

export function WrongFeedback({ activityType = 'mathMCQ', message }) {
  const defaultMsg =
    activityType === 'pathCoding'
      ? 'Oops! Check the arrows and try helping your buddy reach the star!'
      : activityType === 'visualReasoning'
        ? 'Look closely at each card — you’ve got this! Tap another one.'
        : 'Oops! Try another number — you’ve got this!';

  return (
    <div
      role="status"
      className="animate-puff-gentle-wiggle w-full rounded-2xl border-2 border-[#FECDD3] bg-[#FFE4E8] px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-extrabold text-[#BE123C] shadow-xs"
    >
      {message || defaultMsg}
    </div>
  );
}

export function QuestionFeedback({ status, buddyName, activityType, message }) {
  if (status === 'correct') {
    return (
      <CorrectFeedback
        buddyName={buddyName}
        activityType={activityType}
        message={message}
      />
    );
  }
  if (status === 'oops') {
    return <WrongFeedback activityType={activityType} message={message} />;
  }
  return null;
}
