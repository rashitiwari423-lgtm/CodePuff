import { soundManager } from './soundManager';

export function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeech() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech errors gracefully
  }
}

/**
 * Speaks concise educational prompts via browser Web Speech API.
 * Respects global Sound On/Off preference and fails gracefully if unavailable.
 */
export function speakText(
  text,
  { onStart, onEnd, rate = 0.94, pitch = 1.08, ignoreMute = false } = {}
) {
  if (!text || (!ignoreMute && !soundManager.isEnabled())) {
    onEnd?.();
    return false;
  }

  if (!isSpeechSupported()) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.lang = 'en-US';

    const voices = window.speechSynthesis.getVoices?.() || [];
    const preferredVoice =
      voices.find((v) => v.lang?.startsWith('en') && v.localService) ||
      voices.find((v) => v.lang?.startsWith('en'));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}
