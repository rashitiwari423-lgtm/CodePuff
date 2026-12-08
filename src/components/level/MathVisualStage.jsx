import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import CountingActivity from './activities/CountingActivity';
import NumberComparisonActivity from './activities/NumberComparisonActivity';
import AdditionActivity from './activities/AdditionActivity';
import ShapeMatchingActivity, {
  MathShapeSvg,
} from './activities/ShapeMatchingActivity';
import PatternCompletionActivity from './activities/PatternCompletionActivity';
import EnglishActivity from './activities/EnglishActivity';
import WonderWorldActivity from './activities/WonderWorldActivity';
import LogicCreativeActivity from './activities/LogicCreativeActivity';

export { MathShapeSvg };

const ENGLISH_TYPES = new Set([
  'english-cards',
  'letter-match',
  'phonics',
  'rhyme',
  'word-build',
  'sentence-fill',
  'story-sequence',
]);

const WONDER_TYPES = new Set([
  'plant-growth',
  'sky-cycle',
  'habit-scene',
  'transport',
]);

export default function MathVisualStage({
  question,
  animKey = 0,
  roundSolved = false,
  levelSolved = false,
  showHint = false,
  pathSteps = [],
  pathFrame = null,
  onSelectOption,
  onAnimatingChange,
}) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [activeHighlight, setActiveHighlight] = useState(-1);
  const [phase, setPhase] = useState(0);
  const [sideStep, setSideStep] = useState(0);
  const [drawReady, setDrawReady] = useState(false);
  const [localReplay, setLocalReplay] = useState(0);

  const replayTrigger = `${question?.id || ''}-${animKey}-${localReplay}`;

  useEffect(() => {
    if (!question) return undefined;
    const type = question.visualType;

    setPhase(0);
    setRevealedCount(0);
    setActiveHighlight(-1);
    setSideStep(0);
    setDrawReady(false);
    onAnimatingChange?.(true);

    if (type === 'counting') {
      const total = question.count || 1;
      const timers = Array.from({ length: total }, (_, idx) =>
        setTimeout(() => {
          setRevealedCount(idx + 1);
          setActiveHighlight(idx);
        }, (idx + 1) * 340)
      );
      timers.push(
        setTimeout(() => {
          setActiveHighlight(-1);
          onAnimatingChange?.(false);
        }, (total + 1) * 340)
      );
      return () => timers.forEach(clearTimeout);
    }

    if (type === 'compare') {
      const maxNum = Math.max(question.leftNumber || 1, question.rightNumber || 1);
      const timers = Array.from({ length: maxNum }, (_, idx) =>
        setTimeout(() => setRevealedCount(idx + 1), (idx + 1) * 220)
      );
      timers.push(
        setTimeout(() => {
          setPhase(1);
          onAnimatingChange?.(false);
        }, (maxNum + 1) * 220)
      );
      return () => timers.forEach(clearTimeout);
    }

    if (type === 'sequence' || type === 'sequence-cards') {
      const total = (question.sequence || question.cards || []).length || 4;
      const timers = Array.from({ length: total }, (_, idx) =>
        setTimeout(() => setRevealedCount(idx + 1), (idx + 1) * 260)
      );
      timers.push(setTimeout(() => onAnimatingChange?.(false), (total + 1) * 260));
      return () => timers.forEach(clearTimeout);
    }

    if (type === 'pattern') {
      const total = (question.items?.length || 4) + 1;
      const timers = Array.from({ length: total }, (_, idx) =>
        setTimeout(() => setRevealedCount(idx + 1), (idx + 1) * 280)
      );
      timers.push(setTimeout(() => onAnimatingChange?.(false), (total + 1) * 280));
      return () => timers.forEach(clearTimeout);
    }

    if (
      type === 'addition' ||
      type === 'subtraction' ||
      type === 'money' ||
      type === 'color-mix'
    ) {
      const t1 = setTimeout(() => setPhase(1), 650);
      const t2 = setTimeout(() => {
        setPhase(2);
        onAnimatingChange?.(false);
      }, 1300);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    if (type === 'shape-pick' || type === 'shape-object' || type === 'shape-build') {
      const t1 = setTimeout(() => setDrawReady(true), 120);
      const t2 = setTimeout(() => {
        setPhase(1);
        onAnimatingChange?.(false);
      }, 650);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    if (type === 'shape-sides') {
      const sides = question.sides || 4;
      const timers = Array.from({ length: sides }, (_, idx) =>
        setTimeout(() => setSideStep(idx + 1), (idx + 1) * 400)
      );
      timers.push(setTimeout(() => onAnimatingChange?.(false), (sides + 1) * 400));
      return () => timers.forEach(clearTimeout);
    }

    if (
      type === 'clock' ||
      type === 'plant-growth' ||
      type === 'sky-cycle' ||
      type === 'transport' ||
      type === 'sorting' ||
      type === 'match-pair' ||
      type === 'letter-match'
    ) {
      const t1 = setTimeout(() => setPhase(1), 260);
      const t2 = setTimeout(() => setPhase(2), 750);
      const t3 = setTimeout(() => {
        setPhase(3);
        onAnimatingChange?.(false);
      }, 1150);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }

    if (type === 'english-cards' || type === 'odd-one-out') {
      const total = (question.cards || question.items || []).length || 3;
      const timers = Array.from({ length: total }, (_, idx) =>
        setTimeout(() => setRevealedCount(idx + 1), (idx + 1) * 240)
      );
      timers.push(setTimeout(() => onAnimatingChange?.(false), (total + 1) * 240));
      return () => timers.forEach(clearTimeout);
    }

    setPhase(1);
    onAnimatingChange?.(false);
    return undefined;
  }, [replayTrigger, question]);

  if (!question) return null;

  const isAnswerShown = roundSolved || levelSolved;
  const showReplayBtn =
    question.type !== 'path-puzzle' && question.visualType !== 'memory-match';

  return (
    <div className="relative flex w-full max-w-[495px] flex-col items-center">
      {showReplayBtn && (
        <button
          type="button"
          onClick={() => setLocalReplay((n) => n + 1)}
          className="mb-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DFCEFA] bg-[#FFFDF9]/94 px-3 py-1 text-[11px] font-extrabold text-[#5B3E82] shadow-2xs transition-colors hover:bg-[#F5EEFF]"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Watch Again</span>
        </button>
      )}

      {question.visualType === 'counting' && (
        <CountingActivity
          question={question}
          revealedCount={revealedCount}
          activeHighlight={activeHighlight}
          isAnswerShown={isAnswerShown}
        />
      )}

      {(question.visualType === 'compare' || question.visualType === 'sequence') && (
        <NumberComparisonActivity
          question={question}
          revealedCount={revealedCount}
          showHint={showHint}
          isAnswerShown={isAnswerShown}
          onSelectOption={onSelectOption}
        />
      )}

      {(question.visualType === 'addition' || question.visualType === 'subtraction') && (
        <AdditionActivity
          question={question}
          phase={phase}
          isAnswerShown={isAnswerShown}
        />
      )}

      {(question.visualType === 'shape-pick' ||
        question.visualType === 'shape-sides' ||
        question.visualType === 'shape-object') && (
        <ShapeMatchingActivity
          question={question}
          drawReady={drawReady}
          sideStep={sideStep}
          showHint={showHint}
          isAnswerShown={isAnswerShown}
          onSelectOption={onSelectOption}
        />
      )}

      {(question.visualType === 'pattern' ||
        question.visualType === 'money' ||
        question.visualType === 'clock') && (
        <PatternCompletionActivity
          question={question}
          revealedCount={revealedCount}
          phase={phase}
          showHint={showHint}
          isAnswerShown={isAnswerShown}
        />
      )}

      {ENGLISH_TYPES.has(question.visualType) && (
        <EnglishActivity
          question={question}
          revealedCount={revealedCount}
          phase={phase}
          showHint={showHint}
          isAnswerShown={isAnswerShown}
          onSelectOption={onSelectOption}
        />
      )}

      {WONDER_TYPES.has(question.visualType) && (
        <WonderWorldActivity
          question={question}
          phase={phase}
          showHint={showHint}
          isAnswerShown={isAnswerShown}
        />
      )}

      {!['counting', 'compare', 'sequence', 'addition', 'subtraction', 'shape-pick', 'shape-sides', 'shape-object', 'pattern', 'money', 'clock'].includes(
        question.visualType
      ) &&
        !ENGLISH_TYPES.has(question.visualType) &&
        !WONDER_TYPES.has(question.visualType) && (
          <LogicCreativeActivity
            question={question}
            revealedCount={revealedCount}
            phase={phase}
            showHint={showHint}
            isAnswerShown={isAnswerShown}
            pathSteps={pathSteps}
            pathFrame={pathFrame}
          />
        )}
    </div>
  );
}
