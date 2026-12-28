// Kurze, leise WebAudio-Signale. Der AudioContext entsteht erst durch eine Nutzeraktion.
export function createSoundPlayer() {
  let context = null;

  function getContext() {
    if (context) return context;
    const AudioContextClass = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    if (!AudioContextClass) return null;
    try {
      context = new AudioContextClass();
      return context;
    } catch {
      return null;
    }
  }

  function tone(ctx, { frequency, start, duration, volume = 0.06, type = 'sine' }) {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  return {
    play(kind = 'correct') {
      const ctx = getContext();
      if (!ctx) return false;
      try {
        if (ctx.state === 'suspended') void ctx.resume();
        const now = ctx.currentTime + 0.01;
        if (kind === 'correct') {
          tone(ctx, { frequency: 659.25, start: now, duration: 0.12 });
          tone(ctx, { frequency: 880, start: now + 0.09, duration: 0.16 });
        } else if (kind === 'incorrect') {
          tone(ctx, { frequency: 233.08, start: now, duration: 0.2, volume: 0.045, type: 'triangle' });
        } else if (kind === 'milestone') {
          tone(ctx, { frequency: 523.25, start: now, duration: 0.12 });
          tone(ctx, { frequency: 659.25, start: now + 0.09, duration: 0.12 });
          tone(ctx, { frequency: 783.99, start: now + 0.18, duration: 0.2 });
        }
        return true;
      } catch {
        return false;
      }
    }
  };
}
