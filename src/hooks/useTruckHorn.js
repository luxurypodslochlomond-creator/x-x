import { useCallback, useRef } from 'react';

// A real air horn is not a note, it is a chord of pipes fed off one compressor.
// Three of them, each doubled a few cents apart, so the sound beats and shimmers
// instead of sitting still like a synth. There is a blat of air at the front, the
// pitch sags as the pressure settles, the top gets taken off by the horn's own
// throat, and the valve shuts with a soft thump underneath the tail.
// All generated here — no sample, no file, nothing to license.
export default function useTruckHorn() {
  const ctxRef = useRef(null);

  return useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const HOLD = 0.62;
    const END = now + HOLD + 0.22;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.3, now + 0.012);
    master.gain.setValueAtTime(0.3, now + HOLD);
    master.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + 0.18);
    master.connect(ctx.destination);

    // driven, not polite: a soft clip is what gives a horn its edge
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i += 1) {
      const x = (i / 1023) * 2 - 1;
      curve[i] = Math.tanh(x * 1.8);
    }
    shaper.curve = curve;
    shaper.connect(master);

    // the throat of the horn: a resonant lowpass that closes as the air runs out
    const body = ctx.createBiquadFilter();
    body.type = 'lowpass';
    body.Q.value = 2.2;
    body.frequency.setValueAtTime(2400, now);
    body.frequency.exponentialRampToValueAtTime(1100, now + HOLD + 0.1);
    body.connect(shaper);

    // Eb major, the chord a triple-chime horn is tuned to, each pipe doubled
    [311.13, 392.0, 466.16].forEach((freq, pipe) => {
      [-3, 3].forEach((cents) => {
        const detuned = freq * Math.pow(2, cents / 1200);

        const osc = ctx.createOscillator();
        osc.type = pipe === 0 ? 'sawtooth' : 'square';
        osc.frequency.setValueAtTime(detuned * 1.04, now);
        osc.frequency.exponentialRampToValueAtTime(detuned, now + 0.08);
        osc.frequency.linearRampToValueAtTime(detuned * 0.995, now + HOLD);

        const gain = ctx.createGain();
        gain.gain.value = (pipe === 0 ? 0.5 : 0.26) / 2;

        osc.connect(gain);
        gain.connect(body);
        osc.start(now);
        osc.stop(END);
      });
    });

    // the blat: a breath of filtered noise as the valve snaps open
    const noiseLength = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, noiseLength, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < noiseLength; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / noiseLength);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const breath = ctx.createBiquadFilter();
    breath.type = 'bandpass';
    breath.frequency.value = 1350;
    breath.Q.value = 0.9;

    const breathGain = ctx.createGain();
    breathGain.gain.value = 0.22;

    source.connect(breath);
    breath.connect(breathGain);
    breathGain.connect(shaper);
    source.start(now);

    // the valve shutting, a low thump under the tail
    const thump = ctx.createOscillator();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(90, now + HOLD);
    thump.frequency.exponentialRampToValueAtTime(42, now + HOLD + 0.12);

    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.setValueAtTime(0.0001, now + HOLD);
    thumpGain.gain.exponentialRampToValueAtTime(0.16, now + HOLD + 0.01);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + 0.16);

    thump.connect(thumpGain);
    thumpGain.connect(master);
    thump.start(now);
    thump.stop(END);
  }, []);
}