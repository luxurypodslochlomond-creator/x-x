import { useCallback, useRef } from 'react';

// ── MEEP MEEP ──────────────────────────────────────────────────────────────────
// Brian, 15 December: "our honk, do you think should be sound of road runner beep beep haha".
//
// Yes — but not on the horn. The horn is already the real thing: five bells, air, a valve
// shutting, the yard ringing back (see useTruckHorn). Replacing that with a cartoon chirp
// would be taking a working motor out of the product to put a ringtone in.
//
// So the bird gets its own voice, and the bird is where you find it — tap it in the sign and
// it answers. Two calls, close together, which is what the bird actually says: meep — meep.
//
// Made, not sampled, like the horn. A sawtooth driven through two narrow bandpasses is the
// whole trick: the filters are the mouth and the nose, and the pitch climbs fast and falls
// back at the end of each call, which is what makes it read as a creature rather than a beep
// from a machine. No file, nothing to license, nothing that degrades.
//
// It is deliberately quiet. This is a bird on a sign, not a klaxon: it should make a man
// grin and not make him turn his phone over.

const CALLS = [
  { at: 0, from: 780, to: 1300, dur: 0.115 },
  { at: 0.185, from: 900, to: 1440, dur: 0.1 },
];

export default function useRoadrunnerBeep() {
  const ctxRef = useRef(null);
  const lastRef = useRef(0);

  return useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    // Same reason as the horn: iOS keeps Web Audio behind the ring/silent switch unless it
    // is told this is playback. A bird that only speaks with the ringer on does not speak.
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch {
      // Not offered yet. It still speaks.
    }

    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    if (now - lastRef.current < 0.5) return; // two calls, not a flock
    lastRef.current = now;

    const master = ctx.createGain();
    master.gain.value = 0.42;
    master.connect(ctx.destination);

    // takes the fizz off a sawtooth on a small speaker
    const air = ctx.createBiquadFilter();
    air.type = 'lowpass';
    air.frequency.value = 4200;
    air.connect(master);

    CALLS.forEach(({ at, from, to, dur }) => {
      const t0 = now + at;
      const t1 = t0 + dur;

      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(from, t0);
      osc.frequency.exponentialRampToValueAtTime(to, t0 + dur * 0.34);
      osc.frequency.exponentialRampToValueAtTime(from * 1.08, t1);

      // the mouth, and the nose: two narrow bands are what make it an animal
      const mouth = ctx.createBiquadFilter();
      mouth.type = 'bandpass';
      mouth.frequency.setValueAtTime(to * 1.05, t0);
      mouth.frequency.linearRampToValueAtTime(to * 1.3, t1);
      mouth.Q.value = 5.5;

      const nose = ctx.createBiquadFilter();
      nose.type = 'bandpass';
      nose.frequency.setValueAtTime(to * 2.1, t0);
      nose.frequency.linearRampToValueAtTime(to * 2.4, t1);
      nose.Q.value = 8;

      const throat = ctx.createGain();
      throat.gain.setValueAtTime(0.0001, t0);
      throat.gain.exponentialRampToValueAtTime(0.85, t0 + 0.008);
      throat.gain.setValueAtTime(0.85, t1 - 0.03);
      throat.gain.exponentialRampToValueAtTime(0.0001, t1);

      const noseGain = ctx.createGain();
      noseGain.gain.value = 0.32;

      osc.connect(mouth);
      osc.connect(nose);
      nose.connect(noseGain);
      mouth.connect(throat);
      noseGain.connect(throat);
      throat.connect(air);

      osc.start(t0);
      osc.stop(t1 + 0.02);

      // the tongue: a six-millisecond tick so the call starts rather than fades in
      const tick = ctx.createBufferSource();
      const length = Math.floor(ctx.sampleRate * 0.006);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length);
      }
      tick.buffer = buffer;
      const tickGain = ctx.createGain();
      tickGain.gain.value = 0.12;
      tick.connect(tickGain);
      tickGain.connect(air);
      tick.start(t0);
    });
  }, []);
}