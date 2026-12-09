import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Code2, Star } from 'lucide-react';
import {
  TOTAL_LEVELS,
  computeLevelStars,
  evaluateLevelChallenge,
  evaluateMathQuestion,
  evaluatePathPuzzle,
  getLevelById,
} from '../data/levelData';
import { WORLDS } from '../data/levels';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';
import { speakText, stopSpeech } from '../utils/speechReader';
import LevelTopBar from '../components/level/LevelTopBar';
import GameWorldStage from '../components/level/GameWorldStage';
import ActivityHeader from '../components/level/ActivityHeader';
import QuestionCard from '../components/level/QuestionCard';
import GameCodeEditor from '../components/level/GameCodeEditor';
import MathChallengePanel, {
  getShortInstruction,
} from '../components/level/MathChallengePanel';
import SolutionModal from '../components/level/SolutionModal';
import ZeroHeartsModal from '../components/level/ZeroHeartsModal';
import LevelProgressBar from '../components/level/LevelProgressBar';
import ThemeBackdrop from '../components/themes/ThemeBackdrop';

export default function LevelPage() {
  const { levelId } = useParams();
  return <LevelPageInner key={levelId || '1'} levelId={levelId} />;
}

function LevelPageInner({ levelId }) {
  const navigate = useNavigate();
  const {
    profile,
    progress,
    authLoading,
    recordLevelSuccess,
    hearts,
    nextHeartRefillLabel,
    consumeHeart,
  } = useAuth();
  const { showToast } = useToast();
  const { playSound, soundEnabled } = useSound();

  const level = getLevelById(levelId);
  const currentLevel = level.id;

  // Compute highest unlocked level independently within this level's own world
  const worldMeta = WORLDS.find((w) => w.id === level.worldId);
  const worldStartId = worldMeta?.startLevelId || 1;
  const worldEndId = worldStartId + (worldMeta?.totalLevels || 5) - 1;

  const highestUnlockedLevel = useMemo(() => {
    let unlocked = worldStartId;
    for (let id = worldStartId; id < worldEndId; id += 1) {
      if (progress[id]?.completed) {
        unlocked = id + 1;
      } else {
        break;
      }
    }
    return unlocked;
  }, [progress, worldStartId, worldEndId]);

  const savedLevelProgress = progress[currentLevel];

  // Explicit Level Gameplay State
  const [code, setCode] = useState(level.starterCode);
  const [attempts, setAttempts] = useState(0);
  const [hintUsed, setHintUsed] = useState(false);
  const [solutionViewed, setSolutionViewed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [pipPosition, setPipPosition] = useState(0);
  const [pipFrame, setPipFrame] = useState(null);
  const [earnedStars, setEarnedStars] = useState(
    savedLevelProgress?.stars ?? 3
  );
  const [starEarned, setStarEarned] = useState(
    Boolean(savedLevelProgress?.completed)
  );
  const [wasCompletedBeforeRun, setWasCompletedBeforeRun] = useState(
    Boolean(savedLevelProgress?.completed)
  );
  const [heartLossFeedback, setHeartLossFeedback] = useState('');
  const [evaluatorFeedback, setEvaluatorFeedback] = useState('');
  const [outputLines, setOutputLines] = useState([]);
  const [errorLine, setErrorLine] = useState(null);
  const [isConsumingHeart, setIsConsumingHeart] = useState(false);
  const [showZeroHeartsModal, setShowZeroHeartsModal] = useState(false);
  const dismissedRestRef = useRef(false);

  // Interactive Activity State (all 5 Class 1–2 worlds)
  const isMath = level.mode === 'math' || level.mode === 'activity';
  const mathQuestions = isMath ? level.questions || [] : [];
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [roundSolved, setRoundSolved] = useState(false);
  const [mathAnimKey, setMathAnimKey] = useState(0);
  const [mathWrongMessage, setMathWrongMessage] = useState('');
  const [pathSteps, setPathSteps] = useState([]);
  const [pathFrame, setPathFrame] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const currentMathQuestion = isMath ? mathQuestions[questionIndex] || null : null;

  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  // Enforces sequential level unlocking from saved Firestore progress
  useEffect(() => {
    if (!authLoading && currentLevel > highestUnlockedLevel) {
      navigate(`/level/${highestUnlockedLevel}`, { replace: true });
    }
  }, [authLoading, currentLevel, highestUnlockedLevel, navigate]);

  useEffect(() => {
    if (!authLoading && hearts <= 0 && !dismissedRestRef.current) {
      setShowZeroHeartsModal(true);
    } else if (hearts > 0) {
      dismissedRestRef.current = false;
      setShowZeroHeartsModal(false);
    }
  }, [authLoading, hearts]);

  useEffect(() => {
    if (progress[level.id]?.completed) {
      setStarEarned(true);
    }
  }, [progress, level.id]);

  const handleReadAloud = useCallback(
    (manual = false) => {
      if (!currentMathQuestion) return;
      if (!soundEnabled && manual) {
        showToast({
          type: 'info',
          message: 'Sound is muted — tap 🔊 Sound Off in the top bar to turn voice back on!',
        });
        return;
      }
      const line = `${currentMathQuestion.prompt}. ${getShortInstruction(currentMathQuestion)}`;
      speakText(line, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    },
    [currentMathQuestion, soundEnabled, showToast]
  );

  // Auto-offer voice reading smoothly when an activity question starts
  useEffect(() => {
    if (!isMath || !currentMathQuestion || roundSolved || isSolved || !soundEnabled) {
      return undefined;
    }
    const timer = setTimeout(() => {
      handleReadAloud(false);
    }, 320);
    return () => {
      clearTimeout(timer);
      stopSpeech();
      setIsSpeaking(false);
    };
  }, [isMath, currentMathQuestion?.id, roundSolved, isSolved, soundEnabled, handleReadAloud]);

  // Stop speech cleanly if user mutes global sound
  useEffect(() => {
    if (!soundEnabled) {
      stopSpeech();
      setIsSpeaking(false);
    }
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      stopSpeech();
      clearTimers();
    };
  }, []);

  const attemptMessages = Array.isArray(level?.attemptMessages)
    ? level.attemptMessages
    : [];
  const progressiveMessage =
    !isCorrect && attempts > 0 && attemptMessages.length > 0
      ? attemptMessages[Math.min(attempts - 1, attemptMessages.length - 1)]
      : '';
  const attemptFeedback = isMath
    ? mathWrongMessage
    : progressiveMessage && evaluatorFeedback
      ? `${progressiveMessage} — ${evaluatorFeedback}`
      : progressiveMessage || evaluatorFeedback;

  const stageStatus = isRunning
    ? 'running'
    : isSolved || (isMath && roundSolved)
      ? 'success'
      : isMath
        ? mathWrongMessage
          ? 'error'
          : 'idle'
        : attempts > 0 && !isCorrect
          ? 'error'
          : 'idle';

  const handleToggleHint = () => {
    setHintUsed(true);
    setShowHint((prev) => !prev);
  };

  const handleReset = () => {
    clearTimers();
    setCode(level.starterCode);
    setAttempts(0);
    setHintUsed(false);
    setSolutionViewed(false);
    setShowHint(false);
    setIsCorrect(false);
    setIsSolved(false);
    setIsRunning(false);
    setPipPosition(0);
    setPipFrame(null);
    setStarEarned(Boolean(savedLevelProgress?.completed));
    setHeartLossFeedback('');
    setEvaluatorFeedback('');
    setOutputLines([]);
    setErrorLine(null);
    setQuestionIndex(0);
    setSelectedOption(null);
    setRoundSolved(false);
    setMathWrongMessage('');
    setPathSteps([]);
    setPathFrame(null);
    setIsSpeaking(false);
    stopSpeech();
    setMathAnimKey((k) => k + 1);
  };

  const playTraceSequence = (result, onComplete) => {
    clearTimers();
    const trace = Array.isArray(result.trace) ? result.trace : [];

    if (level.board && trace.length > 0) {
      setPipFrame(trace[0]);
      const stepDelay = 250;
      const queued = [];
      trace.forEach((frame, idx) => {
        if (idx === 0) return;
        queued.push(
          setTimeout(() => {
            setPipFrame(frame);
          }, idx * stepDelay)
        );
      });
      queued.push(
        setTimeout(() => {
          onComplete();
        }, Math.max(1, trace.length) * stepDelay + 120)
      );
      timersRef.current = queued;
      return;
    }

    // Code/debug trace playback across platforms 0 -> 1 -> 2 -> 3
    setPipPosition(0);
    if (result.passed) {
      timersRef.current = [
        setTimeout(() => setPipPosition(1), 220),
        setTimeout(() => setPipPosition(2), 450),
        setTimeout(() => setPipPosition(3), 680),
        setTimeout(onComplete, 820),
      ];
    } else {
      timersRef.current = [
        setTimeout(() => setPipPosition(1), 220),
        setTimeout(onComplete, 520),
      ];
    }
  };

  const handleOpenSolution = () => {
    setSolutionViewed(true);
    setShowSolution(true);
  };

  const handleSeeItWork = () => {
    setShowSolution(false);
    if (isMath) {
      setMathAnimKey((k) => k + 1);
      return;
    }
    setIsRunning(true);
    setIsCorrect(false);
    setIsSolved(false);
    setHeartLossFeedback('');
    setEvaluatorFeedback('Demo mode — try typing or adjusting the solution yourself! ✨');
    setErrorLine(null);
    const demoResult = evaluateLevelChallenge(level, level.expectedAnswer);
    const demoOut = Array.isArray(demoResult.trace)
      ? demoResult.trace
          .filter((f) => f.action && f.action !== 'idle')
          .map((f) => `${f.action}()`)
      : [];
    setOutputLines([...demoOut, 'Demo preview complete! Try running your own code ✨']);
    playTraceSequence(demoResult, () => {
      setIsRunning(false);
    });
  };

  const handleNextMathQuestion = () => {
    stopSpeech();
    setQuestionIndex((prev) => prev + 1);
    setSelectedOption(null);
    setRoundSolved(false);
    setIsCorrect(false);
    setShowHint(false);
    setMathWrongMessage('');
    setPathSteps([]);
    setPathFrame(null);
    setMathAnimKey((k) => k + 1);
  };

  const handleSelectMathOption = (optionValue) => {
    if (!currentMathQuestion || roundSolved || isSolved) return;

    clearTimers();
    stopSpeech();
    const { passed, feedback } = evaluateMathQuestion(
      currentMathQuestion,
      optionValue
    );
    setSelectedOption(optionValue);
    setWasCompletedBeforeRun(Boolean(savedLevelProgress?.completed));

    if (passed) {
      setIsCorrect(true);
      setRoundSolved(true);
      setShowHint(false);
      setMathWrongMessage('');
      playSound('correct');
      playSound('sparkle');
      if (currentMathQuestion.visualType === 'plant-growth') {
        playSound('plantGrow');
      } else if (currentMathQuestion.visualType === 'money') {
        playSound('coin');
      } else if (currentMathQuestion.visualType === 'english-cards') {
        const val = String(optionValue || '').toLowerCase();
        if (['cat', 'dog', 'cow', 'sheep', 'frog'].includes(val)) {
          playSound(val);
        }
      }
      speakText("Yay! That's correct!", {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });

      const hasMoreRounds = questionIndex + 1 < mathQuestions.length;
      if (hasMoreRounds) {
        return;
      }

      const finalStars = computeLevelStars({
        attempts: attempts + 1,
        hintUsed,
        solutionViewed,
      });
      setEarnedStars(finalStars);
      setStarEarned(true);
      setIsSolved(true);
      playSound('levelComplete');
      showToast({
        type: 'success',
        message: '✨ Level Complete!',
      });

      recordLevelSuccess({
        levelId: currentLevel,
        stars: finalStars,
        attempts: Math.max(1, attempts + 1),
        hintUsed,
        solutionViewed,
        xpReward: level?.rewards?.xp ?? 50,
        coinsReward: level?.rewards?.coins ?? 20,
      }).catch((err) => {
        console.error('Failed to save level completion:', err);
        showToast({
          type: 'error',
          message: 'Something went wrong. Please try again 💗',
        });
      });
    } else {
      setIsCorrect(false);
      setAttempts((prev) => prev + 1);
      setMathWrongMessage(feedback || "Let's look closely together! 🌸");
      setShowHint(true);
      playSound('wrong');
    }
  };

  const handleAddPathStep = (dir) => {
    if (isRunning || roundSolved || isSolved) return;
    setMathWrongMessage('');
    setPathSteps((prev) => (prev.length < 10 ? [...prev, dir] : prev));
  };

  const handleUndoPathStep = () => {
    if (isRunning || roundSolved || isSolved) return;
    setPathSteps((prev) => prev.slice(0, -1));
  };

  const handleRunPath = () => {
    if (!currentMathQuestion || isRunning || roundSolved || isSolved) return;
    clearTimers();
    const res = evaluatePathPuzzle(currentMathQuestion, pathSteps);
    setIsRunning(true);
    setMathWrongMessage('');
    setWasCompletedBeforeRun(Boolean(savedLevelProgress?.completed));

    const trace = res.trace || [];
    if (trace.length > 0) {
      setPathFrame(trace[0]);
      const stepDelay = 300;
      const queued = trace.slice(1).map((frame, idx) =>
        setTimeout(() => setPathFrame(frame), (idx + 1) * stepDelay)
      );
      queued.push(
        setTimeout(() => {
          setIsRunning(false);
          if (res.passed) {
            setIsCorrect(true);
            setRoundSolved(true);
            setShowHint(false);
            playSound('correct');
            playSound('sparkle');
            speakText("Yay! Pip found the treasure!");

            const hasMoreRounds = questionIndex + 1 < mathQuestions.length;
            if (!hasMoreRounds) {
              const finalStars = computeLevelStars({
                attempts: attempts + 1,
                hintUsed,
                solutionViewed,
              });
              setEarnedStars(finalStars);
              setStarEarned(true);
              setIsSolved(true);
              playSound('levelComplete');
              showToast({ type: 'success', message: '✨ Level Complete!' });
              recordLevelSuccess({
                levelId: currentLevel,
                stars: finalStars,
                attempts: Math.max(1, attempts + 1),
                hintUsed,
                solutionViewed,
                xpReward: level.rewards.xp,
                coinsReward: level.rewards.coins,
              }).catch(() => {});
            }
          } else {
            setIsCorrect(false);
            setAttempts((prev) => prev + 1);
            setMathWrongMessage(res.feedback);
            setShowHint(true);
            setPathFrame(null);
            playSound('wrong');
          }
        }, Math.max(1, trace.length) * stepDelay + 120)
      );
      timersRef.current = queued;
    }
  };

  const handleRunCode = () => {
    if (hearts <= 0) {
      dismissedRestRef.current = false;
      setShowZeroHeartsModal(true);
      playSound('heartLost');
      showToast({ type: 'warning', message: 'Pip needs a little rest! ❤️' });
      return;
    }
    if (isRunning || isConsumingHeart) {
      return;
    }

    clearTimers();
    const result = evaluateLevelChallenge(level, code);
    const { passed, feedback } = result;
    const attemptCount = attempts + 1;

    setIsRunning(true);
    setHeartLossFeedback('');
    setEvaluatorFeedback('');
    setOutputLines(['Running Pip code...']);
    setErrorLine(null);
    setWasCompletedBeforeRun(Boolean(savedLevelProgress?.completed));

    if (passed) {
      setIsCorrect(true);
      playSound('correct');
      const finalStars = computeLevelStars({
        attempts: attemptCount,
        hintUsed,
        solutionViewed,
      });
      setEarnedStars(finalStars);

      const traceLines = Array.isArray(result.trace)
        ? result.trace
            .map((f) => {
              if (f.label) return `${f.label}: ${f.ok ? 'Passed ✓' : 'Failed'}`;
              if (f.action === 'collect') return 'collect() → ★ Collected Star!';
              if (f.action && f.action !== 'idle') return `${f.action}()`;
              return null;
            })
            .filter(Boolean)
        : [];

      playTraceSequence(result, () => {
        setIsRunning(false);
        setStarEarned(true);
        setIsSolved(true);
        setOutputLines([...traceLines, '⭐ Challenge Complete!']);
        playSound('levelComplete');
        showToast({
          type: 'success',
          message: level.isBoss ? '🎉 Bug Boss Defeated!' : '✨ Level Complete!',
        });

        recordLevelSuccess({
          levelId: currentLevel,
          stars: finalStars,
          attempts: attemptCount,
          hintUsed,
          solutionViewed,
          xpReward: level?.rewards?.xp ?? 50,
          coinsReward: level?.rewards?.coins ?? 20,
        }).catch((err) => {
          console.error('Failed to save level completion:', err);
          showToast({
            type: 'error',
            message: 'Something went wrong. Please try again 💗',
          });
        });
      });
    } else {
      setIsCorrect(false);
      setIsSolved(false);

      playTraceSequence(result, () => {
        setIsRunning(false);
        setAttempts((prev) => prev + 1);
        setEvaluatorFeedback(feedback || '');
        setOutputLines([feedback || 'Check your code logic and try again.']);
        const lineMatch = (feedback || '').match(/line\s+(\d+)/i);
        setErrorLine(lineMatch ? Number.parseInt(lineMatch[1], 10) : 1);
        setHeartLossFeedback('💗 Pip lost a heart!');
        setIsConsumingHeart(true);
        playSound('wrong');
        showToast({ type: 'warning', message: '💗 Heart Lost' });

        consumeHeart()
          .then((res) => {
            if (res && res.hearts <= 0) {
              dismissedRestRef.current = false;
              setShowZeroHeartsModal(true);
            }
          })
          .catch((err) => {
            console.error('Failed to update heart count:', err);
            showToast({
              type: 'error',
              message: 'Something went wrong. Please try again 💗',
            });
          })
          .finally(() => {
            setIsConsumingHeart(false);
          });
      });
    }
  };

  const goToNextLevel = () => {
    if ((level.levelInWorld || 1) < (level.totalLevelsInWorld || 5)) {
      navigate(`/level/${currentLevel + 1}`);
    } else if ((level.worldNumber || 1) < 5) {
      navigate(`/world/${level.worldNumber + 1}`);
    } else {
      navigate('/worlds');
    }
  };

  return (
    <div
      className="wp-themed-page-bg relative flex min-h-screen flex-col bg-[#F9F1FE] text-[#45315D]"
      data-hint-used={hintUsed}
    >
      <ThemeBackdrop variant="page" />
      <LevelTopBar
        worldName={level.worldName}
        worldEmoji={level.worldEmoji}
        worldNumber={level.worldNumber}
        levelNumber={level.levelInWorld ?? currentLevel}
        coins={profile?.coins ?? 0}
      />

      {/* Simple 2-Column Gameplay Layout */}
      <main className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center gap-4 px-4 py-4 lg:px-6 lg:py-5">
        {/* Top ActivityHeader for Interactive Learning Worlds (🔊 Read Aloud + Big Question + 💡 Hint) */}
        {isMath && currentMathQuestion && (
          <ActivityHeader
            questionNumber={questionIndex + 1}
            totalQuestions={mathQuestions.length}
            conceptLabel={level.title}
            prompt={currentMathQuestion.prompt}
            isSpeaking={isSpeaking}
            onReadAloud={() => handleReadAloud(true)}
            showHint={showHint}
            onToggleHint={handleToggleHint}
            starsEarned={earnedStars}
            completed={starEarned}
          />
        )}

        <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* LEFT: Interactive Game World Scene */}
          <div className="order-1 min-w-0 lg:col-span-6">
            <GameWorldStage
              pipStep={pipPosition}
              pipFrame={pipFrame}
              status={stageStatus}
              showHint={showHint}
              pipMessage={stageStatus === 'error' ? attemptFeedback : ''}
              level={level}
              mathState={
                isMath
                  ? {
                      currentQuestion: currentMathQuestion,
                      questionIndex,
                      totalQuestions: mathQuestions.length,
                      animKey: mathAnimKey,
                      roundSolved,
                      isSpeaking,
                      pathSteps,
                      pathFrame,
                      onSelectOption: handleSelectMathOption,
                      onReadAloud: () => handleReadAloud(true),
                      pipMood:
                        stageStatus === 'success'
                          ? 'celebrating'
                          : stageStatus === 'error'
                            ? 'confused'
                            : isSpeaking
                              ? 'explaining'
                              : showHint
                                ? 'thinking'
                                : isRunning
                                  ? 'happy'
                                  : 'encouraging',
                    }
                  : null
              }
            />
          </div>

          {/* RIGHT: ONE Clean Rounded Challenge Panel */}
          <div className="order-2 min-w-0 lg:col-span-6">
            <section
              aria-label={isMath ? 'Math Challenge' : 'Coding Challenge'}
              className="flex h-full flex-col gap-3 rounded-[2rem] border-3 border-[#DFCEFA] bg-[#FFFDF9] p-5 shadow-[0_14px_32px_-8px_rgba(91,62,130,0.18)] md:p-6"
            >
              {!isMath && (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#DFCEFA] bg-[#F3E9FF] text-[#6D4D9A]">
                        <Code2 className="h-5 w-5" />
                      </span>
                      <div>
                        <h1 className="font-[var(--font-display)] text-lg font-extrabold leading-tight text-[#45315D] sm:text-xl">
                          Coding Challenge
                        </h1>
                        <p className="text-xs font-extrabold text-[#7D639B]">
                          {level.worldName} &bull; Level {level.id} &mdash;{' '}
                          <span className="text-[#45315D]">{level.title}</span>
                        </p>
                      </div>
                    </div>

                    <span
                      aria-label={`${starEarned ? earnedStars : 0} of 3 stars`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#F2D99A] bg-[#FFF9E6] px-3 py-1 text-xs font-extrabold text-[#8A540E]"
                    >
                      <Star className="h-3.5 w-3.5 fill-[#FFD66B] text-[#C8841B]" />
                      {starEarned ? earnedStars : 0}/3
                    </span>
                  </div>

                  <QuestionCard level={level} />
                </>
              )}

              {isMath ? (
                <MathChallengePanel
                  questions={mathQuestions}
                  questionIndex={questionIndex}
                  selectedOption={selectedOption}
                  roundSolved={roundSolved}
                  isLevelSolved={isSolved}
                  status={stageStatus}
                  gentleFeedback={mathWrongMessage}
                  showHint={showHint}
                  hintText={level.hint}
                  onSelectOption={handleSelectMathOption}
                  onNextQuestion={handleNextMathQuestion}
                  pathSteps={pathSteps}
                  onAddPathStep={handleAddPathStep}
                  onUndoPathStep={handleUndoPathStep}
                  onRunPath={handleRunPath}
                  onOpenSolution={handleOpenSolution}
                  onReset={handleReset}
                  rewards={level.rewards}
                  earnedStars={earnedStars}
                  isReplay={wasCompletedBeforeRun}
                  level={level}
                  onNextLevel={goToNextLevel}
                />
              ) : (
                /* Dark Syntax-Highlighted Editor + 4 Controls + Output Console */
                <GameCodeEditor
                  code={code}
                  onChange={setCode}
                  onRunCode={handleRunCode}
                  onToggleHint={handleToggleHint}
                  onOpenSolution={handleOpenSolution}
                  onReset={handleReset}
                  showHint={showHint}
                  hintText={level.hint}
                  status={stageStatus}
                  attemptFeedback={attemptFeedback}
                  heartLossMessage={heartLossFeedback}
                  outputLines={outputLines}
                  errorLine={errorLine}
                  hearts={hearts}
                  nextHeartRefillLabel={nextHeartRefillLabel}
                  onOpenZeroHeartsModal={() => {
                    dismissedRestRef.current = false;
                    setShowZeroHeartsModal(true);
                  }}
                  rewards={level.rewards}
                  earnedStars={earnedStars}
                  isReplay={wasCompletedBeforeRun}
                  level={level}
                  onNextLevel={goToNextLevel}
                />
              )}
            </section>
          </div>
        </div>
      </main>

      <LevelProgressBar
        levelNumber={level.levelInWorld ?? currentLevel}
        totalLevels={level.totalLevelsInWorld}
        overallNumber={currentLevel}
        overallTotal={TOTAL_LEVELS}
        completed={starEarned}
        rewards={level.rewards}
      />

      {/* Hidden until user clicks "Show Solution" (never completes level automatically) */}
      <SolutionModal
        isOpen={showSolution}
        onClose={() => setShowSolution(false)}
        onSeeItWork={handleSeeItWork}
        solution={level.solution}
        mode={isMath ? 'math' : level.mode}
      />

      {/* Shown when hearts reach 0/5 */}
      <ZeroHeartsModal
        isOpen={showZeroHeartsModal && hearts <= 0}
        nextRefillLabel={nextHeartRefillLabel}
        onClose={() => {
          dismissedRestRef.current = true;
          setShowZeroHeartsModal(false);
        }}
      />
    </div>
  );
}
