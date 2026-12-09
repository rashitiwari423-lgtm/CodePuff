import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';
import { getBossById } from '../data/bossesData';
import { computeLevelStars } from '../data/levelData';
import MinimalNavHeader from '../components/layout/MinimalNavHeader';
import ZeroHeartsModal from '../components/level/ZeroHeartsModal';
import BossArena from '../components/boss/BossArena';
import BossCharacter from '../components/boss/BossCharacter';
import DebugChallenge from '../components/boss/DebugChallenge';
import SolutionPanel from '../components/boss/SolutionPanel';
import BossResult from '../components/boss/BossResult';
import GameButton from '../components/common/GameButton';

export default function BossBattlePage() {
  const { bossId } = useParams();
  return <BossBattleInner key={bossId || 'nullbug'} bossId={bossId} />;
}

function BossBattleInner({ bossId }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    progress,
    bossProgress,
    hearts,
    maxHearts,
    nextHeartRefillLabel,
    consumeHeart,
    recordBossPhase,
    recordBossVictory,
  } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const boss = getBossById(bossId);
  const phases = Array.isArray(boss?.phases) ? boss.phases : [];
  const savedBoss = boss ? bossProgress?.[boss.id] : null;
  const isUnlocked = Boolean(boss && progress?.[boss.requiredLevelId]?.completed);

  const initialPhaseIdx = savedBoss?.defeated
    ? 0
    : Math.min(
        Math.max(0, phases.length - 1),
        Math.max(0, (savedBoss?.currentPhase || 1) - 1)
      );

  const [phaseIdx, setPhaseIdx] = useState(initialPhaseIdx);
  const [completedPhases, setCompletedPhases] = useState(() =>
    savedBoss?.defeated
      ? []
      : Array.isArray(savedBoss?.completedPhases)
        ? savedBoss.completedPhases
        : Array.from({ length: initialPhaseIdx }, (_, i) => i + 1)
  );
  const phase = phases[phaseIdx] || phases[0];

  const [showIntro, setShowIntro] = useState(
    () => !savedBoss?.defeated && (!savedBoss?.currentPhase || savedBoss.currentPhase <= 1)
  );
  const [code, setCode] = useState(phase?.starterCode || '');
  const [attempts, setAttempts] = useState(savedBoss?.attempts || 0);
  const [hintsUsedCount, setHintsUsedCount] = useState(savedBoss?.hintsUsed || 0);
  const [solutionViewed, setSolutionViewed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [battleEffect, setBattleEffect] = useState('idle');
  const [spellBadge, setSpellBadge] = useState('');
  const [status, setStatus] = useState('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [statusBanner, setStatusBanner] = useState('');
  const [defeatedNow, setDefeatedNow] = useState(false);
  const [victoryMeta, setVictoryMeta] = useState({
    stars: savedBoss?.stars ?? boss.rewards.stars,
    alreadyDefeated: Boolean(savedBoss?.defeated),
  });
  const [showZeroHeartsModal, setShowZeroHeartsModal] = useState(false);

  const timersRef = useRef([]);
  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  // Short automatic boss intro banner before transitioning into battle
  useEffect(() => {
    if (!showIntro) return undefined;
    const t = setTimeout(() => {
      setShowIntro(false);
    }, 1500);
    return () => clearTimeout(t);
  }, [showIntro]);

  useEffect(() => {
    setCode(phase?.starterCode || '');
    setShowHint(false);
    setStatus('idle');
    setFeedbackMessage('');
  }, [phaseIdx, phase?.starterCode]);

  const damagePerPhase = boss.damagePerPhase ?? 3;
  const bossHp = defeatedNow
    ? 0
    : Math.max(0, boss.maxHp - completedPhases.length * damagePerPhase);

  const handleRunCode = () => {
    if (hearts <= 0) {
      setShowZeroHeartsModal(true);
      playSound('heartLost');
      return;
    }
    if (status === 'hit') return;

    const result = phase.validate(code);
    const nextAttemptTotal = attempts + 1;

    if (result.passed) {
      playSound('correct');
      clearTimers();
      setStatus('hit');
      setBattleEffect('pip-attack');
      setSpellBadge(`✨ CODE SPELL! -${damagePerPhase} HP`);
      setFeedbackMessage('');
      setStatusBanner(`✨ CODE SPELL! Pip struck ${boss.name} for -${damagePerPhase} HP!`);

      const updatedCompleted = completedPhases.includes(phase.number)
        ? completedPhases
        : [...completedPhases, phase.number];
      setCompletedPhases(updatedCompleted);

      const isLast = phaseIdx >= boss.phases.length - 1;

      if (isLast) {
        const starsEarned = computeLevelStars({
          attempts: Math.max(1, nextAttemptTotal - boss.phases.length + 1),
          hintUsed: hintsUsedCount > 0,
          solutionViewed,
        });

        timersRef.current.push(
          setTimeout(() => {
            setBattleEffect('pip-celebrate');
            setStatusBanner('Final hit! The Code Crystal is restored! ✨');
          }, 550),
          setTimeout(async () => {
            setBattleEffect('idle');
            setSpellBadge('');
            setDefeatedNow(true);
            setStatus('idle');
            playSound('levelComplete');

            try {
              const res = await recordBossVictory({
                bossId: boss.id,
                totalPhases: boss.phases.length,
                completedPhases: updatedCompleted,
                stars: starsEarned,
                attempts: nextAttemptTotal,
                hintsUsed: hintsUsedCount,
                xpReward: boss.rewards.xp,
                coinsReward: boss.rewards.coins,
              });
              setVictoryMeta({
                stars: res?.bossRecord?.stars ?? starsEarned,
                alreadyDefeated: Boolean(res?.alreadyDefeated),
              });
            } catch {
              setVictoryMeta({
                stars: starsEarned,
                alreadyDefeated: Boolean(savedBoss?.defeated),
              });
            }
          }, 1050)
        );
      } else {
        const nextPhaseNum = phaseIdx + 2;
        recordBossPhase({
          bossId: boss.id,
          currentPhase: nextPhaseNum,
          completedPhases: updatedCompleted,
          attempts: nextAttemptTotal,
          hintsUsed: hintsUsedCount,
        }).catch(() => {});

        timersRef.current.push(
          setTimeout(() => {
            setBattleEffect('pip-celebrate');
          }, 420),
          setTimeout(() => {
            setBattleEffect('idle');
            setSpellBadge('');
            setPhaseIdx((prev) => prev + 1);
            setStatusBanner(`${boss.name}: Phase ${nextPhaseNum} begins! 👾`);
          }, 920)
        );
      }
    } else {
      playSound('wrong');
      clearTimers();
      setAttempts(nextAttemptTotal);
      setBattleEffect('boss-attack');
      setSpellBadge('');
      setStatus('error');
      setFeedbackMessage('Oops! The bug got you. Try again 💗');
      setStatusBanner(`${boss.name}: ${result.feedback || 'Fix that bug if you can!'}`);

      consumeHeart()
        .then((res) => {
          if (res && res.hearts <= 0) {
            setShowZeroHeartsModal(true);
          }
        })
        .catch(() => {});

      timersRef.current.push(
        setTimeout(() => {
          setBattleEffect('idle');
        }, 550)
      );
    }
  };

  const handleSeeItWork = () => {
    setShowSolution(false);
    setBattleEffect('pip-attack');
    setSpellBadge(`✨ Preview (-${damagePerPhase} HP)`);
    setStatusBanner(`Previewing solution for Phase ${phase.number} (not cleared yet)! ✨`);
    clearTimers();
    timersRef.current.push(
      setTimeout(() => {
        setBattleEffect('idle');
        setSpellBadge('');
      }, 750)
    );
  };

  if (!boss || !phase) {
    return (
      <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#2A1948] via-[#3A2263] to-[#23143C] text-[#45315D]">
        <MinimalNavHeader pathname={pathname} />
        <main className="mx-auto flex max-w-md flex-1 items-center justify-center p-6">
          <div className="w-full rounded-[2rem] border-3 border-[#DFCEFA] bg-[#FFFDF9] p-7 text-center shadow-[0_18px_40px_-10px_rgba(20,8,45,0.45)]">
            <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]">
              Something went wrong 😕
            </h1>
            <p className="mt-2 text-sm font-bold text-[#6E5693]">
              We couldn&apos;t load this boss battle right now.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <GameButton variant="primary" onClick={() => navigate('/worlds')}>
                <span>Back to Worlds</span>
              </GameButton>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!isUnlocked && !savedBoss?.defeated) {
    return (
      <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#2A1948] via-[#3A2263] to-[#23143C] text-[#45315D]">
        <MinimalNavHeader pathname={pathname} />
        <main className="mx-auto flex max-w-md flex-1 items-center justify-center p-6">
          <div className="w-full rounded-[2rem] border-3 border-[#DFCEFA] bg-[#FFFDF9] p-7 text-center shadow-[0_18px_40px_-10px_rgba(20,8,45,0.45)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DFCEFA] bg-[#F5EEFF] text-[#6D4D9A]">
              <Lock className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-[var(--font-display)] text-2xl font-bold text-[#45315D]">
              {boss.name} Boss Locked
            </h1>
            <p className="mt-2 text-sm font-bold text-[#6E5693]">
              Complete Level {boss.requiredLevelId} in Creative Corner first to unlock this battle!
            </p>
            <div className="mt-5 flex justify-center">
              <GameButton variant="primary" onClick={() => navigate(`/level/${boss.requiredLevelId}`)}>
                <span>Go to Level {boss.requiredLevelId}</span>
              </GameButton>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-gradient-to-b from-[#2A1948] via-[#37215F] to-[#23143C] text-[#45315D]">
      <MinimalNavHeader pathname={pathname} showMobileBottomNav={false} />

      <main className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-4 pb-5 pt-2 sm:px-6">
        {/* Compact Back & Arena Breadcrumb Strip */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('/world/5')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#8E6AD0] bg-[#241542]/85 px-3.5 py-1 text-xs font-extrabold text-[#F5EAFF] transition-colors hover:bg-[#3A2263]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Creative Corner</span>
          </button>

          <span className="rounded-full border border-[#8E6AD0] bg-[#241542]/85 px-3.5 py-1 text-xs font-extrabold text-[#E5D4FF]">
            {boss.badgeEmoji} Creative Corner &gt; Boss Battle
          </span>
        </div>

        <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* LEFT: Dark Purple Bug Kingdom Boss Arena */}
          <div className="min-w-0 lg:col-span-7">
            <BossArena
              boss={boss}
              bossHp={bossHp}
              hearts={hearts}
              maxHearts={maxHearts}
              currentPhaseIndex={phaseIdx}
              completedPhases={completedPhases}
              defeated={defeatedNow}
              battleEffect={battleEffect}
              statusBanner={statusBanner}
              spellBadge={spellBadge}
            />
          </div>

          {/* RIGHT: Dark-Editor Debug the Code Panel */}
          <div className="min-w-0 lg:col-span-5">
            <DebugChallenge
              phase={phase}
              totalPhases={phases.length}
              code={code}
              onChange={setCode}
              onRunCode={handleRunCode}
              onToggleHint={() => {
                if (!showHint) setHintsUsedCount((c) => c + 1);
                setShowHint((prev) => !prev);
              }}
              onOpenSolution={() => {
                setSolutionViewed(true);
                setShowSolution(true);
              }}
              showHint={showHint}
              status={status}
              feedbackMessage={feedbackMessage}
              hearts={hearts}
              maxHearts={maxHearts}
              nextHeartRefillLabel={nextHeartRefillLabel}
              onOpenZeroHeartsModal={() => setShowZeroHeartsModal(true)}
            />
          </div>
        </div>
      </main>

      {/* Brief Dramatic Boss Intro Overlay */}
      {showIntro && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Boss battle intro"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0E30]/78 p-4 backdrop-blur-xs"
        >
          <div className="flex w-full max-w-md flex-col items-center rounded-[2.2rem] border-3 border-[#B388F5] bg-gradient-to-b from-[#341E5C] to-[#23143C] p-7 text-center text-white shadow-[0_24px_60px_-10px_rgba(12,4,28,0.8)]">
            <BossCharacter
              side="boss"
              bossId={boss.id}
              bossEmoji={boss.badgeEmoji}
              bossName={boss.name}
            />
            <h2 className="mt-4 font-[var(--font-display)] text-2xl font-extrabold tracking-wide text-[#FFD66B]">
              {boss.introTitle || '🐞 NULLBUG APPEARED!'}
            </h2>
            <p className="mt-2 text-sm font-bold italic text-[#F5D0FE]">
              &ldquo;{boss.introQuote || 'This little bug has corrupted the Code Crystal!'}&rdquo;
            </p>
            <p className="mt-2 text-xs font-extrabold text-[#DFCEFA]">
              {boss.introPrompt || 'Defeat NullBug by fixing the code.'}
            </p>
            <GameButton
              variant="primary"
              size="sm"
              onClick={() => setShowIntro(false)}
              className="mt-5 px-6 py-2 text-sm"
            >
              <span>⚔️ Start Battle!</span>
            </GameButton>
          </div>
        </div>
      )}

      <SolutionPanel
        isOpen={showSolution}
        onClose={() => setShowSolution(false)}
        onSeeItWork={handleSeeItWork}
        phase={phase}
      />

      <ZeroHeartsModal
        isOpen={showZeroHeartsModal && hearts <= 0}
        nextRefillLabel={nextHeartRefillLabel}
        onClose={() => setShowZeroHeartsModal(false)}
      />

      {defeatedNow && (
        <BossResult
          bossName={boss.name}
          xp={boss.rewards.xp}
          coins={boss.rewards.coins}
          stars={victoryMeta.stars}
          achievementTitle={boss.rewards.achievementTitle}
          alreadyDefeated={victoryMeta.alreadyDefeated}
          onContinue={() => {
            showToast({ type: 'success', message: '🎉 NullBug Defeated!' });
            navigate('/worlds');
          }}
        />
      )}
    </div>
  );
}
