import React from 'react';
import { Phone } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { normalizeQuestionType } from '../../data/questions/questionBank';
import { resolveQuestionMood } from '../../data/characterMoods';
import { BuddyCharacter } from '../characters/BuddyCharacter';
import PdfDesktopHeader from '../layout/PdfDesktopHeader';
import ThemeSceneGround from '../themes/ThemeSceneGround';
import QuestionHeader from './QuestionHeader';
import ReadAloudButton from './ReadAloudButton';
import MathMCQ from './MathMCQ';
import PathCoding from './PathCoding';
import VisualReasoning from './VisualReasoning';

/**
 * Unified Phase 4 Question / Activity Engine:
 * - Same data-driven question schema renders tailored Mobile (PDF-faithful) and
 *   Desktop (wide scenic layout with Buddy on left + White Activity Stage on right).
 * - Consumes ThemeContext dynamically across Bunny, Hero, Unicorn, Space, Ocean.
 */
export default function QuestionEngine({
  question,
  questionIdx,
  totalQuestions,
  unitTitle = '',
  selectedAnswer,
  roundState,
  hearts,
  pathSteps,
  pipPos,
  isPathRunning,
  wrongPathFeedback,
  onClose,
  onSelectAnswer,
  onSubmitAnswer,
  onAddArrow,
  onUndoArrow,
  onResetPath,
  onRunPath,
  onCallBuddy,
}) {
  const { themeId, theme, activeBuddyId, activeBuddy } = useTheme();
  const pdf = theme.pdf || {};
  const isSpace = theme.id === 'space';

  const activityType = normalizeQuestionType(question.type);
  const buddyName = activeBuddy?.name || 'Pip';

  const buddyMood = resolveQuestionMood({
    roundState,
    preferredAskingMood: question.characterMood,
  });

  // Theme-configured surface & control palette (no per-theme component branching)
  const pageBg =
    activityType === 'pathCoding' && themeId === 'bunny'
      ? '#EBFAF1'
      : activityType === 'visualReasoning' && themeId === 'bunny'
        ? '#EEF3FC'
        : pdf.questionBg || '#F7EEFC';

  const audioBtnColor =
    activityType === 'pathCoding'
      ? '#1FA958'
      : activityType === 'visualReasoning'
        ? '#2563EB'
        : pdf.audioBtnBg || '#8B5CF6';

  const checkBtnColor =
    activityType === 'visualReasoning' ? '#2563EB' : pdf.checkBtnBg || '#1FB954';

  const optionBorderColor =
    activityType === 'visualReasoning'
      ? '#CBD5F5'
      : pdf.optionBorder || '#DDD1F5';

  const renderActivityControls = () => {
    if (activityType === 'pathCoding') {
      return (
        <PathCoding
          question={question}
          roundState={roundState}
          buddyId={activeBuddyId}
          buddyName={buddyName}
          pipPos={pipPos}
          pathSteps={pathSteps}
          isPathRunning={isPathRunning}
          wrongFeedbackMessage={wrongPathFeedback}
          onAddArrow={onAddArrow}
          onUndoArrow={onUndoArrow}
          onResetPath={onResetPath}
          onRunPath={onRunPath}
        />
      );
    }

    if (activityType === 'visualReasoning') {
      return (
        <VisualReasoning
          question={question}
          selectedAnswer={selectedAnswer}
          roundState={roundState}
          buddyName={buddyName}
          optionBorder={optionBorderColor}
          checkBtnColor={checkBtnColor}
          onSelectAnswer={onSelectAnswer}
          onSubmit={onSubmitAnswer}
        />
      );
    }

    return (
      <MathMCQ
        question={question}
        selectedAnswer={selectedAnswer}
        roundState={roundState}
        buddyName={buddyName}
        accentColor={pdf.accentColor || '#EC4899'}
        optionBorder={optionBorderColor}
        checkBtnColor={checkBtnColor}
        onSelectAnswer={onSelectAnswer}
        onSubmit={onSubmitAnswer}
      />
    );
  };

  return (
    <div
      data-theme-isolated="true"
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden transition-colors duration-300"
      style={{
        backgroundColor: pageBg,
        backgroundImage: pdf.questionStripe || undefined,
      }}
    >
      {/* Shared Theme Scenery */}
      <ThemeSceneGround themeId={theme.id} showHills showCastle />

      {/* Desktop Top Nav (>= 768px) */}
      <PdfDesktopHeader />

      {/* =================================================================
          MOBILE LAYOUT (< 768px) — Exact PDF Pages 3, 4, 7, 9 Composition
         ================================================================= */}
      <div className="relative z-10 mx-auto flex w-full max-w-[430px] flex-1 flex-col justify-between gap-4 px-4 pt-4 pb-6 md:hidden">
        <QuestionHeader
          questionIdx={questionIdx}
          totalQuestions={totalQuestions}
          isCompletedCurrent={roundState === 'correct'}
          hearts={hearts}
          activityType={activityType}
          levelLabel={question.levelLabel}
          onClose={onClose}
          isDarkTheme={isSpace}
        />

        {/* Contextual Badge + Character + Prompt */}
        <div className="flex flex-col gap-3">
          {unitTitle && (
            <div className="flex justify-center">
              <span
                data-testid="lesson-unit-title-mobile"
                className="rounded-full bg-white/90 px-4 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82] shadow-2xs"
              >
                {unitTitle}
              </span>
            </div>
          )}

          {activityType === 'pathCoding' && (
            <div className="flex justify-center">
              <span className="rounded-full bg-[#8B5CF6] px-4 py-1 font-[var(--font-display)] text-xs font-extrabold text-white shadow-xs">
                {question.levelLabel || `Level ${questionIdx + 1}`}
              </span>
            </div>
          )}

          {activityType === 'visualReasoning' && (
            <div className="text-center font-[var(--font-display)] text-sm font-extrabold text-[#231D3F]">
              <span style={{ color: isSpace ? '#FFFFFF' : '#231D3F' }}>
                {questionIdx + 1}/{totalQuestions}
              </span>
            </div>
          )}

          <div className="flex items-center gap-3">
            {activityType !== 'pathCoding' && (
              <BuddyCharacter
                buddyId={activeBuddyId}
                mood={buddyMood}
                className="h-auto w-[84px] shrink-0 drop-shadow-md"
              />
            )}

            <div className="flex flex-1 flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2.5 rounded-[1.5rem] bg-white px-4 py-3.5 shadow-[0_8px_20px_-6px_rgba(30,27,75,0.12)]">
                <p className="font-[var(--font-display)] text-base font-extrabold leading-snug text-[#231D3F]">
                  {question.prompt}
                </p>
                <ReadAloudButton
                  text={question.prompt}
                  bgColor={audioBtnColor}
                />
              </div>
              {onCallBuddy && activityType !== 'pathCoding' && (
                <button
                  type="button"
                  onClick={onCallBuddy}
                  className="inline-flex w-fit cursor-pointer items-center gap-1.5 self-start rounded-full bg-white/92 px-3 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82] shadow-xs transition-transform active:scale-95"
                >
                  <Phone className="h-3.5 w-3.5 text-[#16A34A]" />
                  <span>Call {buddyName}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Middle Visual / Grid + Interactive Controls + Check CTA */}
        {renderActivityControls()}
      </div>

      {/* =================================================================
          DESKTOP LAYOUT (>= 768px) — Matches Phase 4 Desktop Reference
         ================================================================= */}
      <div className="relative z-10 mx-auto hidden w-full max-w-[1160px] flex-1 flex-col justify-center gap-5 px-6 py-6 md:flex">
        <div className="grid grid-cols-12 items-end gap-8">
          {/* Left: Large Expressive Chosen Buddy cheering in Scene */}
          <div className="col-span-4 flex flex-col items-center justify-end gap-3 pb-4">
            <BuddyCharacter
              buddyId={activeBuddyId}
              mood={buddyMood}
              className="h-auto w-[184px] drop-shadow-[0_14px_22px_rgba(30,27,75,0.22)] lg:w-[214px]"
            />
            {onCallBuddy && activityType !== 'pathCoding' && (
              <button
                type="button"
                onClick={onCallBuddy}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] shadow-md transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                <Phone className="h-4 w-4 text-[#16A34A]" />
                <span>Call {buddyName}</span>
              </button>
            )}
          </div>

          {/* Right: Elevated White Activity Stage Card */}
          <div className="col-span-8 flex flex-col gap-5 rounded-[2.5rem] bg-white/95 p-6 shadow-[0_20px_50px_-14px_rgba(30,27,75,0.22)] backdrop-blur-sm lg:p-7">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <QuestionHeader
                  questionIdx={questionIdx}
                  totalQuestions={totalQuestions}
                  isCompletedCurrent={roundState === 'correct'}
                  hearts={hearts}
                  activityType={activityType}
                  levelLabel={question.levelLabel}
                  onClose={onClose}
                />
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {unitTitle && (
                  <span
                    data-testid="lesson-unit-title-desktop"
                    className="rounded-full bg-[#F3E8FF] px-3.5 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#6B21A8]"
                  >
                    {unitTitle}
                  </span>
                )}
                <span className="shrink-0 rounded-full bg-[#FAF5FF] px-3.5 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82]">
                  {activityType === 'pathCoding'
                    ? question.levelLabel || `Level ${questionIdx + 1}`
                    : `${questionIdx + 1}/${totalQuestions}`}
                </span>
              </div>
            </div>

            {/* Speaker + Prompt Card */}
            <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#EDE5F8] bg-[#FAF8FE] px-5 py-3.5">
              <ReadAloudButton
                text={question.prompt}
                bgColor={audioBtnColor}
              />
              <p className="flex-1 font-[var(--font-display)] text-lg font-extrabold leading-snug text-[#231D3F] lg:text-xl">
                {question.prompt}
              </p>
            </div>

            {renderActivityControls()}
          </div>
        </div>
      </div>
    </div>
  );
}
