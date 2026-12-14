import { useCallback, useRef } from 'react';

// A real air horn is not a note. It is a chord of pipes fed off one compressor, and the
// chord is minor — which is the whole reason it sounds like a warning and not a tune.
// These are the pipes of a Nathan five-chime: D sharp minor, 311 · 370 · 415 · 466.
//
// Every part of it is here because the real thing has it: the pitch sags as the pressure
// settles, the throat of the horn takes the top off, the air blats as the valve snaps
// open, the valve thumps as it shuts, and it rings off the buildings because it happened
// somewhere. All generated — no sample, no file, nothing to license, and it comes out of
// the page rather than the earpiece, so it works with the phone on silent.
const PIPES = [311.13, 369.99, 415.3, 466.16];

export default function useTruckHorn() {
  const ctxRef = useRef(null);
  const lastRef = useRef(0);

  return useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    if (now - lastRef.current < 0.7) return; // one blast, not a stutter
    lastRef.current = now;

    const HOLD = 0.95;
    const TAIL = 0.42;
    const END = now + HOLD + TAIL;

    // ── THE VALVE ────────────────────────────────────────────────────────────
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.8, now + 0.01);
    master.gain.setValueAtTime(0.8, now + HOLD);
    master.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + TAIL);
    master.connect(ctx.destination);

    // loud without clipping the phone speaker
    const glue = ctx.createDynamicsCompressor();
    glue.threshold.value = -16;
    glue.knee.value = 10;
    glue.ratio.value = 7;
    glue.attack.value = 0.003;
    glue.release.value = 0.22;
    glue.connect(master);

    // the brass: a soft clip is what gives a horn its edge
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(2048);
    for (let i = 0; i < 2048; i += 1) {
      const x = (i / 2047) * 2 - 1;
      curve[i] = Math.tanh(x * 2.4);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    shaper.connect(glue);

    // the throat of the horn, closing as the air runs out
    const body = ctx.createBiquadFilter();
    body.type = 'lowpass';
    body.Q.value = 1.8;
    body.frequency.setValueAtTime(3200, now);
    body.frequency.exponentialRampToValueAtTime(1400, now + HOLD);
    body.connect(shaper);

    // ── THE PIPES ────────────────────────────────────────────────────────────
    PIPES.forEach((freq, pipe) => {
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.value = (pipe - 1.5) * 0.26;
        panner.connect(body);
      }

      [-4, 4].forEach((cents) => {
        const detuned = freq * Math.pow(2, cents / 1200);
        const osc = ctx.createOscillator();
        osc.type = pipe === 0 ? 'sawtooth' : 'square';
        osc.frequency.setValueAtTime(detuned * 1.06, now);
        osc.frequency.exponentialRampToValueAtTime(detuned, now + 0.07);
        osc.frequency.linearRampToValueAtTime(detuned * 0.994, now + HOLD);

        const gain = ctx.createGain();
        gain.gain.value = (pipe === 0 ? 0.3 : 0.17) / 2;

        osc.connect(gain);
        gain.connect(panner || body);
        osc.start(now);
        osc.stop(END);
      });
    });

    // the chest — the part you feel rather than hear
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(77.8, now);
    const subGain = ctx.createGain();
    subGain.gain.value = 0.16;
    sub.connect(subGain);
    subGain.connect(glue);
    sub.start(now);
    sub.stop(END);

    // ── THE AIR ──────────────────────────────────────────────────────────────
    const length = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 1.7);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const breath = ctx.createBiquadFilter();
    breath.type = 'bandpass';
    breath.Q.value = 1.1;
    breath.frequency.setValueAtTime(700, now);
    breath.frequency.exponentialRampToValueAtTime(2800, now + 0.1);

    const breathGain = ctx.createGain();
    breathGain.gain.value = 0.34;

    source.connect(breath);
    breath.connect(breathGain);
    breathGain.connect(shaper);
    source.start(now);

    // ── THE YARD ─────────────────────────────────────────────────────────────
    // a short slap off the buildings, so it sounds like it happened somewhere
    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.115;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.3;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1500;
    const wet = ctx.createGain();
    wet.gain.value = 0.28;

    glue.connect(delay);
    delay.connect(damp);
    damp.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(master);

    // ── THE VALVE SHUTTING ───────────────────────────────────────────────────
    const thump = ctx.createOscillator();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(95, now + HOLD);
    thump.frequency.exponentialRampToValueAtTime(38, now + HOLD + 0.16);

    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.setValueAtTime(0.0001, now + HOLD);
    thumpGain.gain.exponentialRampToValueAtTime(0.22, now + HOLD + 0.012);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + 0.2);

    thump.connect(thumpGain);
    thumpGain.connect(master);
    thump.start(now);
    thump.stop(END + 0.1);
  }, []);
}