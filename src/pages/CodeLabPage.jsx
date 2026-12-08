import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import GameButton from '../components/common/GameButton';
import CodeEditor from '../components/boss/CodeEditor';
import { runBeginnerProgram } from '../utils/codeInterpreter';
import { useSound } from '../hooks/useSound';

const PRESETS = [
  {
    id: 'walk-jump',
    label: '✨ Walk & Jump',
    code: `MOVE\nMOVE\nJUMP`,
  },
  {
    id: 'repeat',
    label: '🔄 Repeat Steps',
    code: `REPEAT 3\n  MOVE\n  JUMP`,
  },
  {
    id: 'turn-explore',
    label: '🌟 Turn & Explore',
    code: `MOVE\nTURN\nMOVE\nJUMP`,
  },
];

const COMMAND_OUTPUT = {
  MOVE: '🐰 Pip moved forward 1 step!',
  TURN: '↪️ Pip turned to face a new way!',
  JUMP: '✨ Pip jumped up high!',
};

function runMagicLabCommands(raw) {
  const lines = (raw || '')
    .split('\n')
    .map((line) => line.replace(/#.*$/, '').trimEnd())
    .filter((line) => line.trim().length > 0);

  if (lines.length === 0) {
    return { ok: false, error: 'Try typing MOVE, TURN, JUMP, or REPEAT 2!' };
  }

  const outputs = [];
  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();
    const upper = trimmed.toUpperCase();

    if (COMMAND_OUTPUT[upper]) {
      outputs.push(COMMAND_OUTPUT[upper]);
      continue;
    }

    const repeatMatch = upper.match(/^REPEAT\s+(\d+)$/);
    if (repeatMatch) {
      const count = Math.min(10, Math.max(1, Number(repeatMatch[1])));
      const block = [];
      let j = i + 1;
      while (j < lines.length && /^\s+/.test(lines[j])) {
        const inner = lines[j].trim().toUpperCase();
        if (!COMMAND_OUTPUT[inner]) {
          return {
            ok: false,
            error: `Inside REPEAT, use MOVE, TURN, or JUMP (found "${lines[j].trim()}").`,
          };
        }
        block.push(inner);
        j += 1;
      }
      if (block.length === 0) {
        return {
          ok: false,
          error: 'Put indented MOVE, TURN, or JUMP steps right under REPEAT!',
        };
      }
      outputs.push(`🔄 Repeating ${count} times:`);
      for (let k = 0; k < count; k += 1) {
        block.forEach((cmd) => outputs.push(`  ${COMMAND_OUTPUT[cmd]}`));
      }
      i = j - 1;
      continue;
    }

    return { ok: false, fallback: true };
  }

  return { ok: true, outputs };
}

export default function CodeLabPage() {
  const { playSound } = useSound();
  const [code, setCode] = useState(PRESETS[0].code);
  const [outputs, setOutputs] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRun = () => {
    playSound('click');
    const simpleRes = runMagicLabCommands(code);
    if (simpleRes.ok) {
      playSound('correct');
      setOutputs(simpleRes.outputs);
      setErrorMsg('');
      return;
    }
    if (!simpleRes.fallback) {
      playSound('wrong');
      setOutputs([]);
      setErrorMsg(simpleRes.error);
      return;
    }

    const res = runBeginnerProgram(code);
    if (res.ok) {
      playSound('correct');
      setOutputs(res.outputs);
      setErrorMsg('');
    } else {
      playSound('wrong');
      setOutputs([]);
      setErrorMsg('Try simple commands: MOVE, TURN, JUMP, or REPEAT!');
    }
  };

  return (
    <GameShell>
      <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-4 px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]">
              💻 Magic Code Lab
            </h1>
            <p className="text-xs font-bold text-[#7D639B] sm:text-sm">
              Give Pip simple commands and solve magical challenges!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setCode(preset.code);
                  setOutputs([]);
                  setErrorMsg('');
                }}
                className="cursor-pointer rounded-full border border-[#DFCEFA] bg-[#FFFDF9] px-3 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] shadow-2xs transition-colors hover:bg-[#FAF5FF]"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-[2rem] border-2 border-[#DFCEFA] bg-[#FFFDF9] p-5 shadow-sm lg:col-span-7">
            <CodeEditor
              code={code}
              onChange={setCode}
              languageLabel="MOVE • TURN • JUMP • REPEAT"
              ariaLabel="Magic Code Lab commands"
            />

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setCode('');
                  setOutputs([]);
                  setErrorMsg('');
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFCEFA] bg-[#FAF6FF] px-3.5 py-2 font-[var(--font-display)] text-xs font-bold text-[#6E5693] hover:bg-[#F1E8FF]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>

              <GameButton variant="primary" size="md" silent onClick={handleRun}>
                <Play className="h-4 w-4 fill-current" />
                <span>Run Commands</span>
              </GameButton>
            </div>
          </div>

          <div className="flex flex-col rounded-[2rem] border-2 border-[#DFCEFA] bg-[#FFFDF9] p-5 shadow-sm lg:col-span-5">
            <h2 className="font-[var(--font-display)] text-base font-bold text-[#45315D]">
              ✨ Pip&apos;s Magic Steps
            </h2>
            <div className="mt-3 flex-1 rounded-2xl border border-[#EDE4FA] bg-[#FAF6FF] p-4 font-mono text-sm text-[#45315D]">
              {errorMsg ? (
                <p className="font-sans text-xs font-extrabold text-[#B82D6F]">
                  {errorMsg}
                </p>
              ) : outputs.length > 0 ? (
                <ul className="space-y-1.5">
                  {outputs.map((line, idx) => (
                    <li key={idx} className="rounded-lg bg-white px-2.5 py-1 shadow-2xs">
                      {line}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-sans text-xs font-bold text-[#8D74AE]">
                  Click Run Commands to watch Pip follow your steps!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
