import React, { useRef } from 'react';
import { ArrowRight, Play, RotateCcw, Terminal } from 'lucide-react';
import GameButton from '../common/GameButton';
import { CoinIcon } from '../common/GameIcon';
import { soundManager } from '../../utils/soundManager';

const KEYWORDS = new Set([
  'int',
  'let',
  'const',
  'var',
  'def',
  'function',
  'for',
  'while',
  'if',
  'else',
  'elif',
  'return',
  'in',
  'range',
  'repeat',
  'System',
  'out',
  'println',
  'print',
  'true',
  'false',
]);

const BUILTINS = new Set([
  'move_forward',
  'turn_left',
  'turn_right',
  'collect',
  'jump',
  'length',
]);

const TOKEN_REGEX =
  /(\/\/.*|#.*|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function highlightLine(line) {
  if (!line) return ' ';
  const parts = [];
  let lastIndex = 0;

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      parts.push(
        <span key={`p-${lastIndex}`} className="text-[#E6DCF8]">
          {line.slice(lastIndex, idx)}
        </span>
      );
    }

    const token = match[0];
    let cls = 'text-[#FFF7FA]';
    if (token.startsWith('//') || token.startsWith('#')) {
      cls = 'italic text-[#9480B8]';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      cls = 'text-[#FDE68A]';
    } else if (/^\d/.test(token)) {
      cls = 'text-[#FDBA74]';
    } else if (BUILTINS.has(token)) {
      cls = 'font-semibold text-[#7CE7C7]';
    } else if (KEYWORDS.has(token)) {
      cls = 'font-semibold text-[#FF8DC7]';
    }

    parts.push(
      <span key={`t-${idx}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = idx + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(
      <span key={`tail-${lastIndex}`} className="text-[#E6DCF8]">
        {line.slice(lastIndex)}
      </span>
    );
  }
  return parts;
}

export default function GameCodeEditor({
  code,
  onChange,
  onRunCode,
  onToggleHint,
  onOpenSolution,
  onReset,
  showHint = false,
  hintText,
  status = 'idle',
  attemptFeedback = '',
  heartLossMessage = '',
  outputLines = [],
  errorLine = null,
  hearts = 5,
  nextHeartRefillLabel = '',
  onOpenZeroHeartsModal,
  rewards = { xp: 50, coins: 20, stars: 3 },
  earnedStars = 3,
  isReplay = false,
  level = null,
  onNextLevel,
}) {
  const preRef = useRef(null);
  const textareaRef = useRef(null);

  const lines = code.split('\n');
  const lineCount = Math.max(5, lines.length);
  const outOfHearts = hearts <= 0;

  const syncScroll = (e) => {
    if (preRef.current) {
      preRef.current.scrollTop = e.target.scrollTop;
      preRef.current.scrollLeft = e.target.scrollLeft;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.target;
      const start = target.selectionStart ?? 0;
      const end = target.selectionEnd ?? 0;
      const next = `${code.slice(0, start)}  ${code.slice(end)}`;
      onChange(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const handleInsertBlock = (blockText) => {
    soundManager.play('click');
    const trimmed = code.replace(/\s+$/, '');
    const next = trimmed ? `${trimmed}\n${blockText}` : blockText;
    onChange(next);
  };

  const terminalTitle =
    level?.mode === 'code' || level?.mode === 'debug'
      ? 'codepuff-script'
      : 'pip-commands';

  return (
    <div className="flex flex-1 flex-col justify-between gap-3">
      {/* Dark Syntax-Highlighted Code Editor */}
      <div className="overflow-hidden rounded-2xl border-2 border-[#4B396B] bg-[#1F1A30] shadow-inner">
        {/* Terminal Header Strip */}
        <div className="flex items-center justify-between border-b border-[#34284C] bg-[#28203D] px-3.5 py-1.5 text-[11px] font-bold text-[#B8A5D9]">
          <div className="flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-[#FF8DC7]" />
            <span className="font-mono">{terminalTitle}</span>
          </div>
          <span className="rounded-full bg-[#362B52] px-2 py-0.5 text-[10px] font-extrabold text-[#DFD0FA]">
            {level?.concept || 'Coding'}
          </span>
        </div>

        {/* Line Numbers + Highlighted Overlay + Editable Textarea */}
        <div className="relative flex min-h-[154px] font-mono text-sm leading-6">
          <div
            aria-hidden="true"
            className="flex w-10 shrink-0 flex-col border-r border-[#34284C] bg-[#191428] py-3 text-right text-xs leading-6 text-[#7F6BA5] select-none"
          >
            {Array.from({ length: lineCount }, (_, idx) => {
              const lineNum = idx + 1;
              const isErr = status === 'error' && errorLine === lineNum;
              return (
                <span
                  key={lineNum}
                  className={`pr-2.5 ${isErr ? 'bg-[#FF4D79]/25 font-bold text-[#FF8DC7]' : ''}`}
                >
                  {lineNum}
                </span>
              );
            })}
          </div>

          <div className="relative flex-1 overflow-hidden">
            {/* Syntax-highlighted read-only layer */}
            <pre
              ref={preRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 m-0 overflow-hidden px-3.5 py-3 font-mono text-sm leading-6 whitespace-pre"
            >
              {lines.map((lineText, idx) => {
                const isErr = status === 'error' && errorLine === idx + 1;
                return (
                  <div
                    key={idx}
                    className={
                      isErr ? '-mx-3.5 bg-[#FF4D79]/18 px-3.5' : undefined
                    }
                  >
                    {highlightLine(lineText)}
                  </div>
                );
              })}
            </pre>

            {/* Real Editable Textarea */}
            <textarea
              ref={textareaRef}
              aria-label="Code editor"
              value={code}
              onChange={(e) => onChange(e.target.value)}
              onScroll={syncScroll}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              rows={Math.max(5, lines.length)}
              className="relative z-10 h-full min-h-[154px] w-full resize-none overflow-auto bg-transparent px-3.5 py-3 font-mono text-sm leading-6 whitespace-pre text-transparent caret-[#FF9DCA] selection:bg-[#EC549D]/35 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Optional Clickable Block Palette (for block-arrange challenges) */}
      {Array.isArray(level?.blocks) && level.blocks.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E6D8FA] bg-[#FAF6FF] px-3 py-2">
          <span className="mr-1 text-[11px] font-extrabold text-[#7D639B]">
            Blocks:
          </span>
          {level.blocks.map((blockText, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleInsertBlock(blockText)}
              className="cursor-pointer rounded-lg border border-[#D4BEF8] bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#45315D] transition-colors hover:border-[#EC549D] hover:bg-[#FFF2F8]"
            >
              {blockText}
            </button>
          ))}
        </div>
      )}

      {/* Strictly 4 Controls: Hint | Show Solution | Reset | Run Code */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundManager.play('click');
              onToggleHint();
            }}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold shadow-xs transition-all duration-150 active:translate-y-0.5 sm:min-h-[38px] sm:text-sm ${
              showHint
                ? 'border-[#E5B869] bg-[#FFF2CC] text-[#7A4E10]'
                : 'border-[#E6D8FA] bg-[#FFFDF9] text-[#5B3E82] hover:bg-[#F5EEFF]'
            }`}
          >
            <span>💡 Hint</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.play('click');
              onOpenSolution();
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#D7ECFC] bg-[#F2F9FF] px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#36629B] shadow-xs transition-all duration-150 hover:bg-[#E4F3FF] active:translate-y-0.5 sm:min-h-[38px] sm:text-sm"
          >
            <span>📖 Show Solution</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundManager.play('click');
              onReset?.();
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E6D8FA] bg-[#FFFDF9] px-3.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] shadow-xs transition-all duration-150 hover:border-[#F4B3D1] hover:bg-[#FFE6F1] hover:text-[#B82D6F] active:translate-y-0.5 sm:min-h-[38px] sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <GameButton
          variant="primary"
          size="md"
          silent
          onClick={onRunCode}
          disabled={status === 'running' || outOfHearts}
          className="min-h-[46px] w-full px-5 py-2.5 text-sm sm:w-auto sm:px-6 sm:text-base"
        >
          <Play className="h-4 w-4 fill-current" />
          <span>
            {status === 'running'
              ? 'Running...'
              : outOfHearts
                ? 'Resting (0 ❤️)'
                : 'Run Code'}
          </span>
        </GameButton>
      </div>

      {/* Hint Box (shown only when Hint button is toggled) */}
      {showHint && status !== 'success' && (
        <div className="rounded-2xl border-2 border-[#E9C98E] bg-[#FFF8E2] px-4 py-2 text-xs font-bold text-[#6A4A17]">
          <span className="mr-1 font-extrabold">💡 Hint:</span>
          {hintText}
        </div>
      )}

      {/* Dark Output Console (matches >_ Output in reference) */}
      <div
        aria-live="polite"
        className="overflow-hidden rounded-2xl border-2 border-[#4B396B] bg-[#1F1A30] text-xs shadow-inner"
      >
        <div className="flex items-center justify-between border-b border-[#34284C] bg-[#28203D] px-3.5 py-1 font-mono text-[11px] font-bold text-[#B8A5D9]">
          <span>&gt;_ Output</span>
          {status === 'error' && heartLossMessage && (
            <span className="text-[#FF8DC7]">{heartLossMessage}</span>
          )}
        </div>
        <div className="min-h-[54px] space-y-1 px-3.5 py-2.5 font-mono leading-relaxed">
          {status === 'error' ? (
            <>
              <p className="font-bold text-[#FF8DC7]">
                &gt; {attemptFeedback || 'Oops! Try again 💗'}
              </p>
            </>
          ) : outputLines.length > 0 ? (
            outputLines.map((line, i) => (
              <p
                key={i}
                className={
                  line.includes('Complete') || line.includes('⭐')
                    ? 'font-bold text-[#86EFAC]'
                    : 'text-[#C8F7DF]'
                }
              >
                &gt; {line}
              </p>
            ))
          ) : (
            <p className="text-[#8E7AB5]">
              &gt; Write your code above and click Run Code!
            </p>
          )}
        </div>
      </div>

      {/* Gentle Rest Notice when Out of Hearts */}
      {outOfHearts && status !== 'success' && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#E6D8FA] bg-[#F8F1FF] px-4 py-2 text-xs font-extrabold text-[#5B3E82]">
          <span>
            🐰 Pip needs a short rest — Next refill in{' '}
            <span className="tabular-nums text-[#B82D6F]">
              {nextHeartRefillLabel || '30:00'}
            </span>
          </span>
          {onOpenZeroHeartsModal && (
            <button
              type="button"
              onClick={onOpenZeroHeartsModal}
              className="cursor-pointer rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-2.5 py-0.5 text-[11px] font-extrabold text-[#B82D6F] hover:bg-[#FFD6E8]"
            >
              Options
            </button>
          )}
        </div>
      )}

      {/* Compact Success Overlay Banner */}
      {status === 'success' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#8ADBA3] bg-[#ECFFF2] px-4 py-3 shadow-sm">
          <div>
            <p className="font-[var(--font-display)] text-base font-bold text-[#1E6B3E]">
              {level?.isBoss
                ? '🎉 Bug Boss Defeated! 🎉 CodePuff Adventure Complete!'
                : level?.levelInWorld === level?.totalLevelsInWorld
                  ? `✨ Level Complete! 🎉 ${level.worldName} Complete!`
                  : '✨ Level Complete!'}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="rounded-full bg-[#FFE6F1] px-2.5 py-0.5 text-[#B82D6F]">
                {'⭐ '.repeat(Math.max(1, Math.min(3, earnedStars))).trim()}
              </span>
              {!isReplay ? (
                <>
                  <span className="rounded-full bg-[#DFF2FF] px-2.5 py-0.5 text-[#36629B]">
                    +{rewards.xp} XP
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7D6] px-2.5 py-0.5 text-[#8C581A]">
                    <CoinIcon className="h-3.5 w-3.5" />+{rewards.coins} Coins
                  </span>
                </>
              ) : (
                <span className="rounded-full bg-[#EDE4FA] px-2.5 py-0.5 text-[#5B3E82]">
                  Replay Cleared ✓
                </span>
              )}
            </div>
          </div>

          <GameButton
            variant="primary"
            size="sm"
            onClick={onNextLevel}
            className="px-4 py-2 text-sm"
          >
            <span>
              {level?.isBoss
                ? 'Battle NullBug Boss 👾'
                : level?.levelInWorld === level?.totalLevelsInWorld
                  ? 'Next World'
                  : 'Next Level'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </GameButton>
        </div>
      )}
    </div>
  );
}
