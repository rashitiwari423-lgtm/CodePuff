import React, { useRef } from 'react';
import { Terminal } from 'lucide-react';

const KEYWORDS = new Set([
  'int',
  'let',
  'const',
  'if',
  'else',
  'for',
  'return',
  'System',
  'out',
  'println',
]);

const TOKEN_REGEX =
  /(\/\/.*|#.*|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function highlightSegment(text) {
  const parts = [];
  let lastIndex = 0;

  for (const match of text.matchAll(TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      parts.push(
        <span key={`p-${lastIndex}`} className="text-[#E6DCF8]">
          {text.slice(lastIndex, idx)}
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

  if (lastIndex < text.length) {
    parts.push(
      <span key={`tail-${lastIndex}`} className="text-[#E6DCF8]">
        {text.slice(lastIndex)}
      </span>
    );
  }
  return parts;
}

function renderHighlightedCode(code, bugToken) {
  if (!bugToken) return highlightSegment(code);

  const escapeReg = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = /^[a-zA-Z_]\w*$/.test(bugToken)
    ? new RegExp(`\\b(${escapeReg(bugToken)})\\b`)
    : new RegExp(`(${escapeReg(bugToken)})`);

  const match = pattern.exec(code);
  if (!match) return highlightSegment(code);

  const before = code.slice(0, match.index);
  const hit = match[1];
  const after = code.slice(match.index + hit.length);

  return (
    <>
      {highlightSegment(before)}
      <mark className="rounded border border-[#F87171]/70 bg-[#EF4444]/30 px-0.5 text-[#FFE4E6] underline decoration-wavy decoration-[#FCA5A5]">
        {hit}
      </mark>
      {highlightSegment(after)}
    </>
  );
}

/**
 * Dark syntax-highlighted debug code editor highlighting the buggy token cleanly.
 */
export default function CodeEditor({
  code,
  onChange,
  bugToken = '',
  languageLabel = 'java',
  ariaLabel = 'Boss code editor',
}) {
  const preRef = useRef(null);
  const lines = code.split('\n');
  const lineCount = Math.max(5, lines.length);

  const syncScroll = (e) => {
    if (preRef.current) {
      preRef.current.scrollTop = e.target.scrollTop;
      preRef.current.scrollLeft = e.target.scrollLeft;
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[#4B396B] bg-[#1F1A30] shadow-inner">
      {/* Dark Window Header Bar */}
      <div className="flex items-center justify-between border-b border-[#34284C] bg-[#28203D] px-3.5 py-1.5 text-[11px] font-bold text-[#B8A5D9]">
        <div className="flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-[#FF8DC7]" />
          <span className="font-mono lowercase">{languageLabel}</span>
        </div>
        <span className="rounded-full bg-[#362B52] px-2 py-0.5 text-[10px] font-extrabold text-[#FCA5A5]">
          Bug Highlighted
        </span>
      </div>

      {/* Line Numbers + Editable Highlight-Overlay Code Area */}
      <div className="relative flex min-h-[168px] font-mono text-sm leading-6">
        <div
          aria-hidden="true"
          className="flex w-10 shrink-0 flex-col border-r border-[#34284C] bg-[#191428] py-3 text-right text-xs leading-6 text-[#7F6BA5] select-none"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <span key={idx} className="pr-2.5">
              {idx + 1}
            </span>
          ))}
        </div>

        <div className="relative flex-1 overflow-hidden">
          <pre
            ref={preRef}
            aria-hidden="true"
            className="pointer-events-none m-0 h-full overflow-hidden px-3.5 py-3 font-mono text-sm leading-6 whitespace-pre"
          >
            {renderHighlightedCode(code, bugToken)}
          </pre>

          <textarea
            aria-label={ariaLabel}
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onScroll={syncScroll}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            rows={lineCount}
            className="absolute inset-0 z-10 h-full w-full resize-none overflow-auto bg-transparent px-3.5 py-3 font-mono text-sm leading-6 whitespace-pre text-transparent caret-[#FF9DCA] selection:bg-[#EC549D]/35 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
