import { useCallback, useRef } from 'react';

// A real air horn is not one note — it is two or three pipes sounded together,
// which is why it reads as a chord rather than a beep. This builds an Eb major
// triad, drops the pitch a hair as it lands, and lets a closing lowpass take the
// top off it, so it sounds like air through a trumpet and not like a synth.
// Everything is generated here: no sample, no file, nothing to license.
export default function useTruckHorn() {
  const ctxRef = useRef(null);

  return useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.34, now + 0.04);
    master.gain.setValueAtTime(0.34, now + 0.5);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 1.1;
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(850, now + 0.85);
    filter.connect(master);

    [311.1, 392.0, 466.2].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * 1.03, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.07);

      const gain = ctx.createGain();
      gain.gain.value = i === 0 ? 0.55 : 0.3;

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 0.95);
    });
  }, []);
}