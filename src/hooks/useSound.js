import { useCallback, useEffect, useState } from 'react';
import { soundManager } from '../utils/soundManager';

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(() => soundManager.isEnabled());

  useEffect(() => {
    return soundManager.subscribe(setSoundEnabled);
  }, []);

  const toggleSound = useCallback(() => {
    return soundManager.toggle();
  }, []);

  const playSound = useCallback((name) => {
    soundManager.play(name);
  }, []);

  return {
    soundEnabled,
    toggleSound,
    playSound,
  };
}
