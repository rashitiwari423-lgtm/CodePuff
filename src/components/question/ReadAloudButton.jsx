import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useSound } from '../../hooks/useSound';
import { speakText, stopSpeech } from '../../utils/speechReader';

/**
 * Reusable speaker button that prevents duplicate overlapping speech
 * and shows a subtle speaking pulse while reading aloud.
 */
export default function ReadAloudButton({
  text,
  bgColor = '#8B5CF6',
  label = 'Read question aloud',
  size = 'md',
}) {
  const { playSound } = useSound();
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setIsSpeaking(false);
    return () => stopSpeech();
  }, [text]);

  const handleToggle = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    playSound('click');
    const started = speakText(text, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
    if (!started) {
      setIsSpeaking(false);
    }
  };

  const sizeClass = size === 'sm' ? 'h-10 w-10 rounded-xl' : 'h-11 w-11 rounded-2xl';

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      aria-pressed={isSpeaking}
      style={{ backgroundColor: bgColor }}
      className={`flex shrink-0 cursor-pointer items-center justify-center text-white shadow-xs transition-transform active:scale-95 ${sizeClass} ${
        isSpeaking ? 'animate-pulse ring-4 ring-white/55' : 'hover:brightness-105'
      }`}
    >
      <Volume2 className="h-5 w-5" />
    </button>
  );
}
