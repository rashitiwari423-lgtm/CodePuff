import React from 'react';
import SolutionModal from '../level/SolutionModal';
import { soundManager } from '../../utils/soundManager';

export function SolutionToggleButton({ onOpen }) {
  return (
    <button
      type="button"
      onClick={() => {
        soundManager.play('click');
        onOpen?.();
      }}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#D7ECFC] bg-[#F2F9FF] px-4 py-2 font-[var(--font-display)] text-sm font-bold text-[#36629B] shadow-xs transition-all duration-150 hover:bg-[#E4F3FF] active:translate-y-0.5"
    >
      <span>📖 Show Solution</span>
    </button>
  );
}

export default function SolutionPanel({
  isOpen,
  onClose,
  onSeeItWork,
  phase,
}) {
  return (
    <SolutionModal
      isOpen={isOpen}
      onClose={onClose}
      onSeeItWork={onSeeItWork}
      solution={{
        why: phase.why,
        lines: phase.solutionLines,
        steps: phase.solutionSteps,
      }}
      mode="debug"
    />
  );
}
