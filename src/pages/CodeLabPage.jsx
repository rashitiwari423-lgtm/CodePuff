import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import GameButton from '../components/common/GameButton';
import CodeEditor from '../components/boss/CodeEditor';
import { runBeginnerProgram } from '../utils/codeInterpreter';
import { useSound } from '../hooks/useSound';

const PRESETS = [
  {
    id: 'hello',
    label: '✨ Pip Says Hi',
    code: `String name = "Pip";\nint stars = 5;\nSystem.out.println("Hi from " + name);\nSystem.out.println(stars + 3);`,
  },
  {
    id: 'loop',
    label: '🔄 Star Loop',
    code: `int total = 0;\nfor (int i = 0; i < 4; i++) {\n    total = total + 2;\n}\nSystem.out.println(total);`,
  },
  {
    id: 'func',
    label: '🪄 Magic Spell',
    code: `int doublePower(int n) {\n    return n * 2;\n}\nSystem.out.println(doublePower(7));`,
  },
];

export default function CodeLabPage() {
  const { playSound } = useSound();
  const [code, setCode] = useState(PRESETS[0].code);
  const [outputs, setOutputs] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRun = () => {
    playSound('click');
    const res = runBeginnerProgram(code);
    if (res.ok) {
      playSound('correct');
      setOutputs(res.outputs);
      setErrorMsg('');
    } else {
      playSound('wrong');
      setOutputs([]);
      setErrorMsg(res.error || 'Check your syntax!');
    }
  };

  return (
    <GameShell>
      <div className="mx-auto flex w-full max-w-[1160px] flex-1 flex-col gap-4 px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-[var(--font-display)] text-2xl font-bold text-[#45315D]">
              🧪 Code Lab
            </h1>
            <p className="text-xs font-bold text-[#7D639B] sm:text-sm">
              Experiment safely with variables, loops, and functions!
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
              languageLabel="Java / Python"
              ariaLabel="Code Lab editor"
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
                <span>Run Code</span>
              </GameButton>
            </div>
          </div>

          <div className="flex flex-col rounded-[2rem] border-2 border-[#DFCEFA] bg-[#FFFDF9] p-5 shadow-sm lg:col-span-5">
            <h2 className="font-[var(--font-display)] text-base font-bold text-[#45315D]">
              ✨ Lab Output
            </h2>
            <div className="mt-3 flex-1 rounded-2xl border border-[#EDE4FA] bg-[#FAF8FE] p-4 font-mono text-sm text-[#45315D]">
              {errorMsg ? (
                <p className="font-sans text-xs font-extrabold text-[#B82D6F]">
                  {errorMsg}
                </p>
              ) : outputs.length > 0 ? (
                <ul className="space-y-1.5">
                  {outputs.map((line, idx) => (
                    <li key={idx} className="rounded-lg bg-white px-2.5 py-1 shadow-2xs">
                      &gt; {line}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-sans text-xs font-bold text-[#8D74AE]">
                  Click Run Code to see your output here!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </GameShell>
  );
}
