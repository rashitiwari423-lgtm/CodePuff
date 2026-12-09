import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../hooks/useSound';
import { findExactPdfLessonById, getPdfLessonById } from '../data/curriculumData';
import RoundCompleteView from '../components/questions/RoundCompleteView';
import QuestionEngine from '../components/question/QuestionEngine';
import { TinyBunnyIcon } from '../components/common/GameIcon';
import { stopSpeech } from '../utils/speechReader';

const ARROW_DELTAS = {
  up: { dr: -1, dc: 0 },
  right: { dr: 0, dc: 1 },
  down: { dr: 1, dc: 0 },
  left: { dr: 0, dc: -1 },
};

/**
 * Orchestrates lesson hydration, interaction state machine, step-by-step path execution,
 * hearts & Firebase completion, delegating rendering to the reusable QuestionEngine.
 */
export default function RoundPage() {
  const navigate = useNavigate();
  const { lessonId, levelId } = useParams();
  const { authLoading } = useAuth();
  const { theme } = useTheme();
  const targetId = lessonId || levelId || 'nv-3';
  const exactMatch = findExactPdfLessonById(targetId);

  if (authLoading) {
    return (
      <div
        className="flex min-h-screen w-full items-center justify-center px-4"
        style={{ backgroundColor: theme.pdf?.questionBg || '#F7EEFC' }}
      >
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md">
          <TinyBunnyIcon className="h-8 w-8 animate-pulse" />
          <span className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F]">
            Loading your activity...
          </span>
        </div>
      </div>
    );
  }

  if (!exactMatch) {
    return (
      <div
        className="flex min-h-screen w-full items-center justify-center px-4 py-10"
        style={{ backgroundColor: theme.pdf?.questionBg || '#F7EEFC' }}
      >
        <div
          data-theme-isolated="true"
          className="flex w-full max-w-md flex-col items-center gap-4 rounded-[2rem] bg-white p-7 text-center shadow-xl"
        >
          <span className="text-4xl" aria-hidden="true">🧩</span>
          <h1 className="font-[var(--font-display)] text-2xl font-extrabold text-[#231D3F]">
            Lesson not found
          </h1>
          <p className="text-sm font-bold text-[#6E5C89]">
            Let&apos;s head back to pick a lesson on the map!
          </p>
          <div className="flex w-full gap-3">
            <button
              type="button"
              onClick={() => navigate('/worlds')}
              className="min-h-[46px] flex-1 cursor-pointer rounded-full bg-[#EC4899] px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-white shadow-sm"
            >
              Back to Worlds
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="min-h-[46px] flex-1 cursor-pointer rounded-full border-2 border-[#E5DDF5] bg-[#FAF7FE] px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F]"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <RoundPageInner key={targetId} targetId={targetId} />;
}

function readRoundSnapshot(storageKey) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeRoundSnapshot(storageKey, snapshot) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(snapshot));
  } catch {
    // ignore storage quota errors
  }
}

function RoundPageInner({ targetId }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, profile, consumeHeart, recordLevelSuccess, addBonusStars } = useAuth();
  const { theme, activeBuddy } = useTheme();
  const { playSound } = useSound();

  const { world, lesson } = getPdfLessonById(targetId);
  const questions = lesson?.questions || [];
  const snapshotKey = `codepuff_round_complete_v1_${user?.uid || 'guest'}_${lesson.id}`;
  const isCompleteParam = searchParams.get('complete') === '1';
  const savedSnapshot = isCompleteParam ? readRoundSnapshot(snapshotKey) : null;

  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [roundState, setRoundState] = useState(() =>
    savedSnapshot ? 'complete' : 'asking'
  ); // 'asking' | 'correct' | 'oops' | 'complete'
  const [correctCount, setCorrectCount] = useState(
    () => savedSnapshot?.correctCount ?? 0
  );
  const [missedIds, setMissedIds] = useState(
    () => savedSnapshot?.missedIds ?? []
  );
  const [questionResults, setQuestionResults] = useState(
    () => savedSnapshot?.questionResults ?? {}
  );
  const [isRetryingMissed, setIsRetryingMissed] = useState(false);
  const [retriedSuccess, setRetriedSuccess] = useState(
    () => Boolean(savedSnapshot?.retriedSuccess)
  );
  const [attemptedWrongCurrent, setAttemptedWrongCurrent] = useState(false);
  const [localHearts, setLocalHearts] = useState(() => (user ? profile?.hearts ?? 5 : 5));
  const rewardSubmittedRef = useRef(Boolean(savedSnapshot?.rewardGranted));

  const currentQuestion = questions[questionIdx] || questions[0];
  const [pathSteps, setPathSteps] = useState([]);
  const [pipPos, setPipPos] = useState(
    () => currentQuestion?.grid?.start || { r: 2, c: 0 }
  );
  const [isPathRunning, setIsPathRunning] = useState(false);
  const [wrongPathFeedback, setWrongPathFeedback] = useState('');

  const timersRef = useRef([]);
  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (isCompleteParam && !isRetryingMissed) {
      return;
    }
    setSelectedAnswer(null);
    setRoundState('asking');
    setAttemptedWrongCurrent(false);
    setPathSteps([]);
    setIsPathRunning(false);
    setWrongPathFeedback('');
    if (currentQuestion?.grid?.start) {
      setPipPos(currentQuestion.grid.start);
    }
  }, [questionIdx, currentQuestion?.id, isCompleteParam, isRetryingMissed]);

  if (!currentQuestion) {
    return (
      <div
        className="flex min-h-screen items-center justify-center p-6 text-center"
        style={{ backgroundColor: theme.pdf?.questionBg || '#F7EEFC' }}
      >
        <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-md">
          <p className="font-[var(--font-display)] text-lg font-extrabold text-[#231D3F]">
            Pip is getting this activity ready...
          </p>
          <button
            type="button"
            onClick={() => navigate(world.route)}
            className="mt-4 min-h-[44px] w-full cursor-pointer rounded-full bg-[#EC4899] px-6 py-2.5 font-[var(--font-display)] font-extrabold text-white"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  const advanceOrFinish = (wasCleanFirstTry) => {
    // Focused retry practice for a missed question: return straight to Round Complete
    if (isRetryingMissed) {
      const nextMissed = missedIds.filter((id) => id !== currentQuestion.id);
      const nextResults = {
        ...questionResults,
        [currentQuestion.id]: {
          ...(questionResults[currentQuestion.id] || {}),
          questionId: currentQuestion.id,
          correct: true,
          answer: currentQuestion.answer,
          attempts: (questionResults[currentQuestion.id]?.attempts || 1) + 1,
        },
      };
      setMissedIds(nextMissed);
      setQuestionResults(nextResults);
      setRetriedSuccess(true);
      setIsRetryingMissed(false);
      setRoundState('complete');
      playSound('correct');
      writeRoundSnapshot(snapshotKey, {
        correctCount,
        missedIds: nextMissed,
        questionResults: nextResults,
        retriedSuccess: true,
        rewardGranted: true,
      });
      setSearchParams({ complete: '1' }, { replace: true });
      return;
    }

    const nextResults = {
      ...questionResults,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        correct: Boolean(wasCleanFirstTry),
        answer: currentQuestion.answer,
        attempts: (questionResults[currentQuestion.id]?.attempts || 0) + 1,
      },
    };
    setQuestionResults(nextResults);

    const nextCorrect = wasCleanFirstTry ? correctCount + 1 : correctCount;
    if (wasCleanFirstTry) {
      setCorrectCount(nextCorrect);
    }

    if (questionIdx + 1 >= questions.length) {
      setRoundState('complete');
      playSound('levelComplete');

      const alreadyGranted = rewardSubmittedRef.current;
      rewardSubmittedRef.current = true;

      writeRoundSnapshot(snapshotKey, {
        correctCount: nextCorrect,
        missedIds,
        questionResults: nextResults,
        retriedSuccess,
        rewardGranted: true,
      });
      setSearchParams({ complete: '1' }, { replace: true });

      if (user?.uid && !alreadyGranted) {
        recordLevelSuccess({
          levelId: lesson.progressKey,
          stars: Math.max(1, Math.min(3, Math.round((nextCorrect / questions.length) * 3))),
          attempts: 1 + missedIds.length,
          xpReward: 50,
          coinsReward: Math.max(5, nextCorrect * 5),
        }).catch(() => {});
      } else if (!user?.uid && !alreadyGranted && nextCorrect > 0) {
        addBonusStars(Math.max(5, nextCorrect * 5));
      }
    } else {
      setQuestionIdx((i) => i + 1);
    }
  };

  const registerMistake = () => {
    playSound('wrong');
    setRoundState('oops');
    setAttemptedWrongCurrent(true);
    setMissedIds((prev) =>
      prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
    );
    setQuestionResults((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        questionId: currentQuestion.id,
        correct: false,
        answer: currentQuestion.answer,
        attempts: (prev[currentQuestion.id]?.attempts || 0) + 1,
      },
    }));
    setLocalHearts((h) => Math.max(0, h - 1));
    if (user?.uid) {
      consumeHeart().catch(() => {});
    }
  };

  const handleSelectAnswer = (val) => {
    setSelectedAnswer(val);
    if (roundState === 'oops') {
      setRoundState('asking');
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    if (roundState === 'correct') {
      advanceOrFinish(!attemptedWrongCurrent);
      return;
    }

    const isMatch = String(selectedAnswer) === String(currentQuestion.answer);
    if (isMatch) {
      playSound('correct');
      setRoundState('correct');
    } else {
      registerMistake();
    }
  };

  const handleAddArrow = (dir) => {
    if (isPathRunning || roundState === 'correct') return;
    playSound('click');
    const cap = currentQuestion.maxSteps || 6;
    if (pathSteps.length < cap) {
      setPathSteps((prev) => [...prev, dir]);
      if (roundState === 'oops') {
        setRoundState('asking');
        setWrongPathFeedback('');
      }
    }
  };

  const handleUndoArrow = () => {
    if (isPathRunning || roundState === 'correct') return;
    playSound('click');
    setPathSteps((prev) => prev.slice(0, -1));
    setPipPos(currentQuestion.grid.start);
    setRoundState('asking');
    setWrongPathFeedback('');
  };

  const handleResetPath = () => {
    if (isPathRunning || roundState === 'correct') return;
    playSound('click');
    setPathSteps([]);
    setPipPos(currentQuestion.grid.start);
    setRoundState('asking');
    setWrongPathFeedback('');
  };

  const handleRunPath = () => {
    if (isPathRunning) return;
    if (roundState === 'correct') {
      advanceOrFinish(!attemptedWrongCurrent);
      return;
    }
    if (pathSteps.length === 0) {
      playSound('wrong');
      setWrongPathFeedback('Tap an arrow button below to build MY CODE first!');
      setRoundState('oops');
      return;
    }

    clearTimers();
    setIsPathRunning(true);
    setRoundState('asking');
    setWrongPathFeedback('');

    const { rows, cols, start, goal, obstacles = [] } = currentQuestion.grid;
    let curR = start.r;
    let curC = start.c;
    setPipPos(start);

    let failReason = null;
    const frames = [];

    for (const dir of pathSteps) {
      const delta = ARROW_DELTAS[dir];
      const nextR = curR + delta.dr;
      const nextC = curC + delta.dc;
      const outOfBounds = nextR < 0 || nextR >= rows || nextC < 0 || nextC >= cols;
      const blocked = obstacles.some((o) => o.r === nextR && o.c === nextC);

      if (blocked) {
        failReason = 'rock';
        break;
      }
      if (outOfBounds) {
        failReason = 'edge';
        break;
      }
      curR = nextR;
      curC = nextC;
      frames.push({ r: curR, c: curC });
    }

    frames.forEach((pos, i) => {
      timersRef.current.push(
        window.setTimeout(() => {
          playSound('click');
          setPipPos(pos);
        }, (i + 1) * 280)
      );
    });

    timersRef.current.push(
      window.setTimeout(() => {
        setIsPathRunning(false);
        const reached = !failReason && curR === goal.r && curC === goal.c;
        if (reached) {
          playSound('correct');
          setRoundState('correct');
        } else {
          if (failReason === 'rock') {
            setWrongPathFeedback(
              `Oops! ${activeBuddy.name} stopped before the rock — undo or swap that step!`
            );
          } else if (failReason === 'edge') {
            setWrongPathFeedback(
              `Oops! ${activeBuddy.name} reached the edge — try turning toward the ⭐!`
            );
          } else {
            setWrongPathFeedback(
              `Almost! ${activeBuddy.name} stopped there — try adjusting MY CODE to reach ⭐!`
            );
          }
          registerMistake();
        }
      }, (frames.length + 1) * 290)
    );
  };

  if (roundState === 'complete') {
    const firstMissed = questions.find((q) => missedIds.includes(q.id)) || null;
    const starsEarned = Math.max(5, correctCount * 5);
    const streakDays = user ? Math.max(1, profile?.streakDays || 3) : 3;

    return (
      <RoundCompleteView
        roundNumber={lesson.number}
        correctCount={correctCount}
        totalCount={questions.length}
        starsEarned={starsEarned}
        streakDays={streakDays}
        hearts={user ? profile?.hearts ?? localHearts : localHearts}
        missedQuestion={firstMissed}
        remainingMistakesCount={missedIds.length}
        retriedSuccess={retriedSuccess}
        buddy={activeBuddy}
        theme={theme}
        onBackToMap={() => {
          playSound('click');
          navigate(world.route);
        }}
        onRetryMissed={() => {
          if (!firstMissed) return;
          const retryIdx = questions.findIndex((q) => q.id === firstMissed.id);
          setIsRetryingMissed(true);
          setQuestionIdx(Math.max(0, retryIdx));
          setRoundState('asking');
          setSelectedAnswer(null);
          setAttemptedWrongCurrent(false);
        }}
        onContinue={() => {
          playSound('click');
          navigate(world.route);
        }}
      />
    );
  }

  return (
    <QuestionEngine
      question={currentQuestion}
      questionIdx={questionIdx}
      totalQuestions={questions.length}
      unitTitle={world.defaultUnitTitle}
      lessonTitle={lesson.title}
      selectedAnswer={selectedAnswer}
      roundState={roundState}
      hearts={user ? profile?.hearts ?? localHearts : localHearts}
      pathSteps={pathSteps}
      pipPos={pipPos}
      isPathRunning={isPathRunning}
      wrongPathFeedback={wrongPathFeedback}
      onClose={() => {
        playSound('click');
        if (isRetryingMissed) {
          setIsRetryingMissed(false);
          setRoundState('complete');
        } else {
          navigate(world.route);
        }
      }}
      onSelectAnswer={handleSelectAnswer}
      onSubmitAnswer={handleSubmitAnswer}
      onAddArrow={handleAddArrow}
      onUndoArrow={handleUndoArrow}
      onResetPath={handleResetPath}
      onRunPath={handleRunPath}
      onCallBuddy={() => {
        playSound('click');
        navigate(`/call?lesson=${lesson.id}`);
      }}
    />
  );
}
