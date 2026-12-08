/**
 * Lightweight CodePuff Sound Manager.
 * Uses soft synthesized game tones via Web Audio API by default, with optional
 * placeholder asset paths so custom audio files can be dropped into /public/sounds/.
 */

const STORAGE_KEY = 'codepuff_sound_enabled';

export const SOUND_ASSETS = {
  click: null, // placeholder e.g. '/sounds/click.mp3'
  correct: null, // placeholder e.g. '/sounds/correct.mp3'
  wrong: null, // placeholder e.g. '/sounds/wrong.mp3'
  levelComplete: null, // placeholder e.g. '/sounds/level-complete.mp3'
  achievement: null, // placeholder e.g. '/sounds/achievement.mp3'
  coin: null, // placeholder e.g. '/sounds/coin.mp3'
  purchase: null, // placeholder e.g. '/sounds/purchase.mp3'
  dailyReward: null, // placeholder e.g. '/sounds/daily-reward.mp3'
  heartLost: null, // placeholder e.g. '/sounds/heart-lost.mp3'
};

class SoundManager {
  constructor() {
    this.enabled = this.readInitialPreference();
    this.listeners = new Set();
    this.audioCtx = null;
    this.audioCache = new Map();
  }

  readInitialPreference() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'false') return false;
      if (saved === 'true') return true;
    } catch {
      // Ignore storage access issues
    }
    return true;
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(nextEnabled) {
    this.enabled = Boolean(nextEnabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(this.enabled));
    } catch {
      // Ignore storage access issues
    }
    this.listeners.forEach((cb) => {
      try {
        cb(this.enabled);
      } catch {
        // Ignore subscriber error
      }
    });
    if (this.enabled) {
      this.play('click');
    }
    return this.enabled;
  }

  toggle() {
    return this.setEnabled(!this.enabled);
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  getAudioContext() {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!this.audioCtx) {
      this.audioCtx = new Ctx();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  playTone(freq, { delay = 0, duration = 0.11, gain = 0.045, type = 'sine', endFreq } = {}) {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }

    vol.gain.setValueAtTime(0.0001, start);
    vol.gain.linearRampToValueAtTime(gain, start + 0.015);
    vol.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(vol);
    vol.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  playSynthesized(name) {
    switch (name) {
      case 'click':
        this.playTone(620, { duration: 0.055, gain: 0.032, endFreq: 760 });
        break;
      case 'correct':
        this.playTone(523.25, { delay: 0, duration: 0.11, gain: 0.045 });
        this.playTone(659.25, { delay: 0.08, duration: 0.14, gain: 0.05 });
        break;
      case 'wrong':
        this.playTone(340, { delay: 0, duration: 0.12, gain: 0.04, type: 'triangle', endFreq: 270 });
        break;
      case 'heartLost':
        this.playTone(392, { delay: 0, duration: 0.11, gain: 0.04, endFreq: 311 });
        break;
      case 'coin':
        this.playTone(880, { delay: 0, duration: 0.08, gain: 0.04 });
        this.playTone(1174.66, { delay: 0.06, duration: 0.14, gain: 0.045 });
        break;
      case 'purchase':
        this.playTone(587.33, { delay: 0, duration: 0.09, gain: 0.045 });
        this.playTone(783.99, { delay: 0.07, duration: 0.1, gain: 0.045 });
        this.playTone(1046.5, { delay: 0.14, duration: 0.16, gain: 0.05 });
        break;
      case 'dailyReward':
        this.playTone(523.25, { delay: 0, duration: 0.09, gain: 0.045 });
        this.playTone(659.25, { delay: 0.08, duration: 0.09, gain: 0.045 });
        this.playTone(783.99, { delay: 0.16, duration: 0.11, gain: 0.05 });
        this.playTone(1046.5, { delay: 0.25, duration: 0.2, gain: 0.05 });
        break;
      case 'levelComplete':
        this.playTone(523.25, { delay: 0, duration: 0.1, gain: 0.045 });
        this.playTone(659.25, { delay: 0.09, duration: 0.1, gain: 0.045 });
        this.playTone(783.99, { delay: 0.18, duration: 0.12, gain: 0.05 });
        this.playTone(1046.5, { delay: 0.28, duration: 0.22, gain: 0.055 });
        break;
      case 'achievement':
        this.playTone(659.25, { delay: 0, duration: 0.1, gain: 0.045 });
        this.playTone(783.99, { delay: 0.09, duration: 0.1, gain: 0.045 });
        this.playTone(987.77, { delay: 0.18, duration: 0.12, gain: 0.05 });
        this.playTone(1318.5, { delay: 0.28, duration: 0.22, gain: 0.055 });
        break;
      case 'sparkle':
        this.playTone(987.77, { delay: 0, duration: 0.08, gain: 0.035 });
        this.playTone(1318.5, { delay: 0.06, duration: 0.1, gain: 0.04 });
        this.playTone(1567.98, { delay: 0.12, duration: 0.14, gain: 0.04 });
        break;
      case 'cat':
        // Cute rising-falling "meow" tone
        this.playTone(540, { delay: 0, duration: 0.14, gain: 0.045, endFreq: 760 });
        this.playTone(740, { delay: 0.12, duration: 0.2, gain: 0.04, endFreq: 480 });
        break;
      case 'dog':
        // Playful double "woof" bark
        this.playTone(280, { delay: 0, duration: 0.09, gain: 0.05, type: 'triangle', endFreq: 190 });
        this.playTone(310, { delay: 0.14, duration: 0.11, gain: 0.05, type: 'triangle', endFreq: 180 });
        break;
      case 'cow':
        // Warm low "moo"
        this.playTone(150, { delay: 0, duration: 0.36, gain: 0.045, type: 'triangle', endFreq: 125 });
        break;
      case 'sheep':
        // Gentle double "baa"
        this.playTone(330, { delay: 0, duration: 0.12, gain: 0.04, type: 'triangle', endFreq: 360 });
        this.playTone(320, { delay: 0.14, duration: 0.18, gain: 0.04, type: 'triangle', endFreq: 290 });
        break;
      case 'frog':
        // Cute pond "ribbit" chirp
        this.playTone(210, { delay: 0, duration: 0.08, gain: 0.045, endFreq: 420 });
        this.playTone(230, { delay: 0.12, duration: 0.1, gain: 0.045, endFreq: 480 });
        break;
      case 'plantGrow':
        // Gentle rising chime as seed blooms into flower
        this.playTone(440, { delay: 0, duration: 0.1, gain: 0.035 });
        this.playTone(554.37, { delay: 0.09, duration: 0.1, gain: 0.04 });
        this.playTone(659.25, { delay: 0.18, duration: 0.12, gain: 0.045 });
        this.playTone(880, { delay: 0.27, duration: 0.18, gain: 0.05 });
        break;
      default:
        break;
    }
  }

  play(name) {
    if (!this.enabled) return;

    const assetPath = SOUND_ASSETS[name];
    if (assetPath && typeof Audio !== 'undefined') {
      try {
        let audio = this.audioCache.get(assetPath);
        if (!audio) {
          audio = new Audio(assetPath);
          audio.volume = 0.28;
          this.audioCache.set(assetPath, audio);
        }
        audio.currentTime = 0;
        const promise = audio.play();
        if (promise?.catch) {
          promise.catch(() => this.playSynthesized(name));
        }
        return;
      } catch {
        // Fallback to synthesized chime
      }
    }

    try {
      this.playSynthesized(name);
    } catch {
      // Ignore audio failures when headless/blocked before gesture
    }
  }
}

export const soundManager = new SoundManager();
