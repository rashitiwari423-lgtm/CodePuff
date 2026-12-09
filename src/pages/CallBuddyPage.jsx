import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Heart, Mic, MicOff, Phone, PhoneOff, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../hooks/useSound';
import { getThemeBuddy } from '../data/buddiesData';
import { resolveCallMood } from '../data/characterMoods';
import { BuddyCharacter, BuddyPortrait } from '../components/characters/BuddyCharacter';
import PdfDesktopHeader from '../components/layout/PdfDesktopHeader';
import ThemeSceneGround from '../components/themes/ThemeSceneGround';
import AudioWaveform from '../components/call/AudioWaveform';
import { speakText, stopSpeech } from '../utils/speechReader';
import {
  evaluateVoiceResponse,
  isSpeechRecognitionSupported,
  resolveVoicePromptsForLesson,
  startVoiceListener,
} from '../utils/voiceBuddy';

function formatCallTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

const THEME_CALL_STYLES = {
  bunny: { bg: '#2B1E4A', dockBg: '#3D2A63', accent: '#EC4899', wave: '#F472B6' },
  hero: { bg: '#16204A', dockBg: '#23306B', accent: '#E11D48', wave: '#60A5FA' },
  unicorn: { bg: '#341B52', dockBg: '#4A2872', accent: '#A855F7', wave: '#F472B6' },
  space: { bg: '#13173D', dockBg: '#21275E', accent: '#6366F1', wave: '#38BDF8' },
  ocean: { bg: '#0E2B44', dockBg: '#164266', accent: '#06B6D4', wave: '#2DD4BF' },
};

function VisualAidStrip({ visual }) {
  if (!visual) return null;

  if (visual.kind === 'addMissing') {
    return (
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-[#FAF7FE] px-3 py-2.5 text-[#231D3F]">
        {Array.from({ length: visual.leftCount || 3 }, (_, i) => (
          <span key={i} className="text-2xl leading-none select-none md:text-3xl">
            {visual.emoji || '🍎'}
          </span>
        ))}
        <span className="font-[var(--font-display)] text-lg font-extrabold text-[#94A3B8]">+</span>
        <span className="flex h-9 w-11 items-center justify-center rounded-xl border-2 border-dashed border-[#EC4899] bg-[#FFF5FA] font-[var(--font-display)] text-base font-extrabold text-[#EC4899]">
          ?
        </span>
      </div>
    );
  }

  return null;
}

/**
 * Phase 5: Interactive Call Buddy & Voice Learning Screen
 * Supports the state machine:
 * idle -> calling -> connected -> buddySpeaking -> listening -> processing -> correct | wrong -> ended
 * plus theme-specific Buddy visuals (PDF Pages 5 & 19-24).
 */
export default function CallBuddyPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const lessonParam = searchParams.get('lesson') || '';

  const { user, profile } = useAuth();
  const { themeId, theme, activeBuddyId, activeBuddy } = useTheme();
  const { playSound } = useSound();

  const themeBuddy = getThemeBuddy(themeId);
  const callBuddyName = activeBuddy?.name || themeBuddy.name;
  const callPalette = THEME_CALL_STYLES[themeId] || THEME_CALL_STYLES.bunny;
  const prompts = useMemo(() => resolveVoicePromptsForLesson(lessonParam), [lessonParam]);

  // Call State Machine
  const [callState, setCallState] = useState('calling'); // 'idle' | 'calling' | 'connected' | 'buddySpeaking' | 'listening' | 'processing' | 'correct' | 'wrong' | 'ended'
  const [seconds, setSeconds] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [speakerMuted, setSpeakerMuted] = useState(false);
  const [promptIdx, setPromptIdx] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);
  const [rightAnswers, setRightAnswers] = useState(0);
  const [spokenDisplay, setSpokenDisplay] = useState('');
  const [friendlyNotice, setFriendlyNotice] = useState('');

  const recognitionRef = useRef(null);
  const timersRef = useRef([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const stopActiveMic = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore cleanup errors
    }
    recognitionRef.current = null;
  }, []);

  const activePrompt = prompts[promptIdx % prompts.length];

  // Live call duration timer
  useEffect(() => {
    if (callState === 'ended' || callState === 'idle') return undefined;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [callState]);

  // Trigger Buddy Speaking cleanly whenever entering connected / prompt changes
  const startBuddySpeaking = useCallback(
    (promptObj) => {
      clearAllTimers();
      stopActiveMic();
      stopSpeech();
      setFriendlyNotice('');
      setSpokenDisplay('');
      setCallState('buddySpeaking');

      const speechLine = `Hi! I'm ${callBuddyName}! ${promptObj.question}`;
      let movedToListen = false;
      const moveToListening = () => {
        if (movedToListen) return;
        movedToListen = true;
        setCallState((prev) => (prev === 'buddySpeaking' ? 'listening' : prev));
      };

      if (!speakerMuted) {
        const started = speakText(speechLine, {
          ignoreMute: true,
          onEnd: () => moveToListening(),
        });
        // Fallback safety in case browser TTS doesn't fire onend promptly
        timersRef.current.push(
          window.setTimeout(moveToListening, started ? 2600 : 1200)
        );
      } else {
        timersRef.current.push(window.setTimeout(moveToListening, 1100));
      }
    },
    [callBuddyName, clearAllTimers, speakerMuted, stopActiveMic]
  );

  // Brief connecting transition: calling -> connected -> buddySpeaking -> listening
  useEffect(() => {
    if (callState !== 'calling') return undefined;
    const id = window.setTimeout(() => {
      setCallState('connected');
    }, 600);
    return () => window.clearTimeout(id);
  }, [callState]);

  useEffect(() => {
    if (callState !== 'connected') return undefined;
    const id = window.setTimeout(() => {
      startBuddySpeaking(activePrompt);
    }, 180);
    return () => window.clearTimeout(id);
  }, [callState, activePrompt, startBuddySpeaking]);

  // Global unmount cleanup
  useEffect(() => {
    return () => {
      clearAllTimers();
      stopActiveMic();
      stopSpeech();
    };
  }, [clearAllTimers, stopActiveMic]);

  const handleAnswerNow = () => {
    if (callState !== 'calling' && callState !== 'idle') return;
    playSound('click');
    setCallState('connected');
    startBuddySpeaking(activePrompt);
  };

  const evaluateSpokenInput = (transcript, alternatives = []) => {
    clearAllTimers();
    stopActiveMic();
    setCallState('processing');
    setSpokenDisplay(transcript);

    timersRef.current.push(
      window.setTimeout(() => {
        const { matched } = evaluateVoiceResponse(activePrompt, transcript, alternatives);
        if (matched) {
          playSound('correct');
          setCallState('correct');
          setStarsEarned((s) => s + 10);
          setRightAnswers((c) => c + 1);
          setFriendlyNotice('');
          if (!speakerMuted) {
            speakText(activePrompt.praise, { ignoreMute: true });
          }
        } else {
          playSound('wrong');
          setCallState('wrong');
          setFriendlyNotice(
            `Almost! Let's try once more. 💛 ${activePrompt.hint || ''}`
          );
          if (!speakerMuted) {
            speakText("Almost! Let's try once more!", { ignoreMute: true });
          }
        }
      }, 240)
    );
  };

  const handleMicTap = () => {
    playSound('click');
    if (callState === 'processing') return;

    // Stop active mic capture on second tap
    if (recognitionRef.current) {
      stopActiveMic();
      setCallState('listening');
      return;
    }

    stopSpeech();
    setFriendlyNotice('');

    if (!isSpeechRecognitionSupported()) {
      setCaptionsOn(true);
      setCallState('listening');
      setFriendlyNotice(
        `Tap one of the quick voice answers below to reply to ${callBuddyName}! 🎙️`
      );
      return;
    }

    setCallState('listening');
    setFriendlyNotice('Listening... speak your answer now! 🎙️');

    recognitionRef.current = startVoiceListener({
      onResult: (transcript, alternatives) => {
        recognitionRef.current = null;
        evaluateSpokenInput(transcript, alternatives);
      },
      onError: (reason) => {
        recognitionRef.current = null;
        setCaptionsOn(true);
        setCallState('listening');
        if (reason === 'permission_denied') {
          setFriendlyNotice(
            "Let's turn on the microphone so I can hear you! 🎙️ (Or tap an answer below)"
          );
        } else {
          setFriendlyNotice(
            "Oops! I couldn't catch that. Let's try the microphone again or tap below! 🎙️"
          );
        }
      },
      onEnd: () => {
        recognitionRef.current = null;
      },
    });
  };

  const handleReplayQuestion = () => {
    playSound('click');
    startBuddySpeaking(activePrompt);
  };

  const handleNextQuestion = () => {
    playSound('click');
    const nextIdx = (promptIdx + 1) % prompts.length;
    setPromptIdx(nextIdx);
    startBuddySpeaking(prompts[nextIdx]);
  };

  const handleEndCall = () => {
    playSound('click');
    clearAllTimers();
    stopActiveMic();
    stopSpeech();
    setCallState('ended');
  };

  const handleRestartCall = () => {
    playSound('click');
    setSeconds(0);
    setPromptIdx(0);
    setSpokenDisplay('');
    setFriendlyNotice('');
    setCallState('calling');
  };

  const handleExitBack = () => {
    playSound('click');
    clearAllTimers();
    stopActiveMic();
    stopSpeech();
    if (lessonParam) {
      navigate(`/round/${lessonParam}`);
    } else if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  // Centralized Phase 8 Mood Engine -> Call State resolution (PDF Page 24)
  const buddyMood = resolveCallMood(callState);

  const isSpeakingWave = callState === 'buddySpeaking';
  const isListeningWave = Boolean(recognitionRef.current) || callState === 'processing';
  const heartsCount = user ? profile?.hearts ?? 5 : 5;

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden text-white transition-colors duration-300"
      style={{ backgroundColor: callPalette.bg }}
    >
      {/* Subtle Theme Scenery Backdrop */}
      <ThemeSceneGround themeId={theme.id} showHills showCastle={false} />

      {/* Desktop Nav (>= 768px) */}
      <PdfDesktopHeader />

      {/* =================================================================
          PRE-CALL CONNECTING / ENDED OVERLAY CARDS (Matches Phase 5 Panels 1, 2)
         ================================================================= */}
      {callState === 'calling' && (
        <main className="relative z-20 mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center justify-center gap-6 px-5 py-10 text-center md:max-w-[780px]">
          <div className="relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="animate-ping absolute h-44 w-44 rounded-full opacity-25"
              style={{ backgroundColor: callPalette.accent }}
            />
            <BuddyPortrait
              buddyId={activeBuddyId}
              mood="happy"
              className="relative z-10 h-40 w-40 rounded-full border-4 border-white/80 shadow-2xl md:h-48 md:w-48"
              ariaLabel={`${callBuddyName} calling`}
            />
          </div>

          <div>
            <h1 className="font-[var(--font-display)] text-3xl font-extrabold text-white">
              {callBuddyName} is calling...
            </h1>
            <p className="mt-1.5 text-sm font-bold text-white/80 md:text-base">
              Ready for a fun learning chat?
            </p>
          </div>

          <AudioWaveform active color={callPalette.wave} label="Connecting audio" />

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handleExitBack}
              aria-label="Decline call"
              className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-[#F43F5E] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
            >
              <PhoneOff className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={handleAnswerNow}
              aria-label="Answer call"
              className="flex h-18 w-18 cursor-pointer items-center justify-center rounded-full bg-[#22C55E] text-white shadow-[0_0_0_8px_rgba(34,197,94,0.28)] transition-transform hover:scale-105 active:scale-95"
            >
              <Phone className="h-8 w-8" />
            </button>
          </div>
        </main>
      )}

      {callState === 'ended' && (
        <main className="relative z-20 mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center justify-center px-5 py-10">
          <div
            data-theme-isolated="true"
            className="flex w-full flex-col items-center gap-4 rounded-[2.25rem] bg-white p-7 text-center text-[#231D3F] shadow-2xl"
          >
            <BuddyCharacter
              buddyId={activeBuddyId}
              mood="proud"
              className="h-auto w-[138px]"
            />
            <h1 className="font-[var(--font-display)] text-2xl font-extrabold">
              Great chat with {callBuddyName}!
            </h1>
            <p className="text-sm font-bold text-[#6E5C89]">
              You solved {rightAnswers} voice {rightAnswers === 1 ? 'question' : 'questions'} and earned +{starsEarned} ★!
            </p>
            <div className="mt-2 flex w-full flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleRestartCall}
                style={{ backgroundColor: callPalette.accent }}
                className="flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 font-[var(--font-display)] text-base font-extrabold text-white shadow-md transition-transform active:scale-95"
              >
                <Phone className="h-4 w-4" />
                <span>Call {callBuddyName} Again</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex min-h-[50px] flex-1 cursor-pointer items-center justify-center rounded-full border-2 border-[#E5DDF5] bg-[#FAF7FE] px-5 py-2.5 font-[var(--font-display)] text-base font-extrabold text-[#231D3F]"
              >
                Go Home
              </button>
            </div>
          </div>
        </main>
      )}

      {/* =================================================================
          ACTIVE CALL SCREEN (buddySpeaking | listening | processing | correct | wrong)
         ================================================================= */}
      {callState !== 'calling' && callState !== 'ended' && (
        <div className="relative z-10 mx-auto flex w-full max-w-[430px] flex-1 flex-col justify-between gap-4 px-4 pt-4 pb-6 md:my-auto md:max-w-[980px] md:flex-none md:gap-6 md:rounded-[2.5rem] md:border-2 md:border-white/12 md:bg-white/8 md:p-7 md:shadow-2xl md:backdrop-blur-md">
          {/* Top Bar: Back | Live Call Pill | CC & Hearts */}
          <header data-theme-isolated="true" className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleExitBack}
              aria-label="Back"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#231D3F] shadow-sm transition-transform active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={2.6} />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full bg-white/16 px-4 py-1.5 backdrop-blur-xs">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#22C55E]" />
              <span className="font-[var(--font-display)] text-sm font-extrabold text-white tabular-nums">
                {callBuddyName} &bull; {formatCallTime(seconds)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setCaptionsOn((v) => !v);
                }}
                aria-pressed={captionsOn}
                className={`cursor-pointer rounded-full px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold transition-colors ${
                  captionsOn ? 'bg-white text-[#231D3F]' : 'bg-white/16 text-white'
                }`}
              >
                CC
              </button>
              <span className="hidden items-center gap-1 rounded-full bg-white/16 px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold md:inline-flex">
                <Heart className="h-3.5 w-3.5 fill-[#F43F5E] text-[#F43F5E]" />
                <span>{heartsCount}</span>
              </span>
            </div>
          </header>

          {/* Responsive Call Body: Portrait on Mobile, 2-Col Spacious Stage on Desktop */}
          <div className="flex flex-1 flex-col items-center justify-center gap-4 md:grid md:grid-cols-12 md:items-center md:gap-8">
            {/* LEFT / TOP: Large Expressive Buddy in Theme Atmosphere */}
            <div className="relative flex flex-col items-center justify-center md:col-span-5">
              <div
                className={`relative flex items-center justify-center rounded-[2.25rem] border-3 border-white/25 bg-white/10 p-5 shadow-xl transition-transform ${
                  isSpeakingWave ? 'animate-puff-talking-bob' : ''
                }`}
              >
                <BuddyCharacter
                  buddyId={activeBuddyId}
                  mood={buddyMood}
                  className="h-auto w-[156px] drop-shadow-lg md:w-[216px]"
                  ariaLabel={`${callBuddyName} feeling ${buddyMood}`}
                />
                {starsEarned > 0 && (
                  <span className="absolute -top-3 -right-2 inline-flex items-center gap-1 rounded-full bg-[#FEF08A] px-3 py-1 font-[var(--font-display)] text-xs font-extrabold text-[#92400E] shadow-md">
                    <Sparkles className="h-3.5 w-3.5" /> +{starsEarned} ★
                  </span>
                )}
              </div>

              <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/16 px-3.5 py-1 font-[var(--font-display)] text-xs font-extrabold tracking-wide text-white/95">
                {callState === 'connected' && `${callBuddyName} connected!`}
                {callState === 'buddySpeaking' && `${callBuddyName} is talking...`}
                {callState === 'listening' && 'Your turn! Tap the mic and answer.'}
                {callState === 'processing' && 'Checking your answer...'}
                {callState === 'correct' && `${callBuddyName} is cheering!`}
                {callState === 'wrong' && "Almost! Let's try once more!"}
              </span>
            </div>

            {/* RIGHT / MIDDLE: Question Dialogue, Visual Aid, Mic & Feedback */}
            <div
              data-theme-isolated="true"
              className="flex w-full flex-col gap-3.5 md:col-span-7"
            >
              {/* Speech Bubble Question Card + Replay Button */}
              {captionsOn && (
                <div className="rounded-[1.75rem] bg-white p-4 text-[#231D3F] shadow-xl md:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-[var(--font-display)] text-base font-extrabold leading-snug md:text-lg">
                      {activePrompt.question}
                    </p>
                    <button
                      type="button"
                      onClick={handleReplayQuestion}
                      aria-label="Replay question"
                      style={{ backgroundColor: callPalette.accent }}
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl text-white shadow-xs transition-transform active:scale-95"
                    >
                      <RotateCcw className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <VisualAidStrip visual={activePrompt.visual} />

                  {/* Accessible Quick Spoken Reply Chips */}
                  {callState !== 'correct' && (
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      {(activePrompt.quickChoices || []).map((choice) => (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => evaluateSpokenInput(choice)}
                          className="min-h-[40px] cursor-pointer rounded-full border-2 border-[#E5DDF5] bg-[#FAF7FE] px-4 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#231D3F] transition-transform hover:border-[#EC4899] active:scale-95 md:text-sm"
                        >
                          &ldquo;{choice}&rdquo;
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Friendly Notice (Permission denied / retry / listening hint) */}
              {friendlyNotice && (
                <div
                  role="status"
                  className={`rounded-2xl px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-extrabold shadow-xs ${
                    callState === 'wrong'
                      ? 'bg-[#FFF1F2] text-[#BE123C]'
                      : 'bg-white/95 text-[#231D3F]'
                  }`}
                >
                  {friendlyNotice}
                </div>
              )}

              {/* Correct Feedback + Next Button (Panel 5 & Desktop Bottom Right) */}
              {callState === 'correct' && (
                <div className="animate-puff-item-pop flex flex-col gap-3 rounded-[1.75rem] bg-white p-4 text-[#231D3F] shadow-xl">
                  <div className="flex items-center justify-center gap-2 rounded-2xl bg-[#DCFCE7] px-4 py-2.5 font-[var(--font-display)] text-sm font-extrabold text-[#15803D]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#22C55E] text-white">
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <span>
                      {spokenDisplay ? `You said "${spokenDisplay}" — ` : ''}
                      {activePrompt.praise}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    style={{ backgroundColor: callPalette.accent }}
                    className="min-h-[52px] w-full cursor-pointer rounded-full px-6 py-3 font-[var(--font-display)] text-lg font-extrabold text-white shadow-md transition-transform hover:brightness-105 active:scale-95"
                  >
                    Next &rarr;
                  </button>
                </div>
              )}

              {/* Audio Waveform + Call Action Dock */}
              <div
                className="flex flex-col gap-3 rounded-[2rem] px-5 py-4 shadow-xl"
                style={{ backgroundColor: callPalette.dockBg }}
              >
                <AudioWaveform
                  active={isSpeakingWave || isListeningWave}
                  color={callPalette.wave}
                  label={isSpeakingWave ? 'Buddy speaking wave' : 'Microphone wave'}
                />

                <div className="flex items-center justify-around">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      const nextMute = !speakerMuted;
                      setSpeakerMuted(nextMute);
                      if (nextMute) stopSpeech();
                    }}
                    aria-label={speakerMuted ? 'Unmute Buddy voice' : 'Mute Buddy voice'}
                    aria-pressed={speakerMuted}
                    className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-white/16 text-white transition-transform hover:bg-white/25 active:scale-95"
                  >
                    {speakerMuted ? (
                      <VolumeX className="h-6 w-6" />
                    ) : (
                      <Volume2 className="h-6 w-6" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleMicTap}
                    aria-label={
                      recognitionRef.current ? 'Stop microphone' : 'Tap to answer'
                    }
                    className={`flex h-20 w-20 cursor-pointer items-center justify-center rounded-full text-white transition-transform active:scale-95 ${
                      recognitionRef.current
                        ? 'animate-pulse bg-[#EC4899] shadow-[0_0_0_8px_rgba(236,72,153,0.34)] ring-4 ring-white'
                        : 'bg-[#22C55E] shadow-[0_0_0_8px_rgba(34,197,94,0.28)] hover:scale-105'
                    }`}
                  >
                    {recognitionRef.current ? (
                      <MicOff className="h-9 w-9" strokeWidth={2.5} />
                    ) : (
                      <Mic className="h-9 w-9" strokeWidth={2.5} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleEndCall}
                    aria-label="End call"
                    className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-[#F43F5E] text-white shadow-md transition-transform hover:brightness-105 active:scale-95"
                  >
                    <PhoneOff className="h-6 w-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
