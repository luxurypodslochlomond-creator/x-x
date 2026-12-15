import { useCallback, useRef } from 'react';

// ── THE MOTOR ANSWERS, NOT A BIRD ──────────────────────────────────────────────
// Brian, 15 December: the tap on the bird made a chirp, and the chirp was the one
// thing on the yard that sounded like a ringtone instead of a motor. "V8 engine
// rumble." So the mark answers with the thing the painting is of.
//
// The engine decides every number in this file, because it is a real one: a
// 16.4-litre diesel V8 fires four times for every turn of the crank, so 600 rpm at
// idle is forty firing pulses a second — that throb is the lope, and 40 Hz is why
// you feel a Scania in your chest before you hear it. A boot of throttle takes it
// to about 1,200 rpm, which is 78.
//
// A phone cannot move air at 40 Hz — see useTruckHorn for the whole argument — so
// the weight is carried by the harmonics above the fundamental, driven hard enough
// to saturate. The ear puts back the note the speaker cannot make.
//
// Made, not sampled, like the horn: nothing to license, nothing that degrades, and
// what leaves the speaker was made a microsecond earlier.
const IDLE = 40; // firing pulses per second at idle
const BLIP = 78; // ...and at the top of the throttle blip

export default function useRoadrunnerBeep() {
  const ctxRef = useRef(null);
  const lastRef = useRef(0);

  return useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    // Same reason as the horn: iOS keeps Web Audio behind the ring/silent switch
    // unless it is told this is playback. A motor that only runs with the ringer on
    // does not run.
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch {
      // Not offered yet. It still runs.
    }

    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    if (now - lastRef.current < 0.9) return; // one boot of throttle, not a queue
    lastRef.current = now;

    const END = now + 1.25;

    // ── THE VALVE ──────────────────────────────────────────────────────────────
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.6, now + 0.03);
    master.gain.setValueAtTime(0.6, now + 0.95);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
    master.connect(ctx.destination);

    // loud without tearing the speaker
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -14;
    limiter.knee.value = 6;
    limiter.ratio.value = 10;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.2;
    limiter.connect(master);

    // a hard clip is what gives a diesel its edge, and it is also what manufactures
    // the harmonics that make the low end read on a phone
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(2048);
    for (let i = 0; i < 2048; i += 1) {
      const x = (i / 2047) * 2 - 1;
      curve[i] = Math.tanh(x * 2.6);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    shaper.connect(limiter);

    // the exhaust box: opens on the throttle and closes back down as it settles
    const box = ctx.createBiquadFilter();
    box.type = 'lowpass';
    box.Q.value = 1.1;
    box.frequency.setValueAtTime(420, now);
    box.frequency.linearRampToValueAtTime(1900, now + 0.2);
    box.frequency.linearRampToValueAtTime(1100, now + 0.6);
    box.frequency.exponentialRampToValueAtTime(380, now + 1.1);
    box.connect(shaper);

    // ── THE LOPE ───────────────────────────────────────────────────────────────
    // The firing itself, as an amplitude: this is the uneven beat of a big V8 and
    // the one thing that separates it from a synth drone.
    const pulse = ctx.createGain();
    pulse.gain.value = 0.55;
    pulse.connect(box);

    const fire = ctx.createOscillator();
    fire.type = 'sine';
    fire.frequency.setValueAtTime(IDLE, now);
    fire.frequency.exponentialRampToValueAtTime(BLIP, now + 0.2);
    fire.frequency.setValueAtTime(BLIP, now + 0.5);
    fire.frequency.exponentialRampToValueAtTime(IDLE, now + 1.0);

    const depth = ctx.createGain();
    depth.gain.value = 0.45;
    fire.connect(depth);
    depth.connect(pulse.gain);
    fire.start(now);
    fire.stop(END);

    // ── THE BANKS ──────────────────────────────────────────────────────────────
    // Two banks of four, and neither sits exactly on the other: a few cents apart is
    // the difference between a motor and a tone generator.
    const HARMONICS = [
      { mult: 1, gain: 0.34, type: 'sawtooth', detune: -6 },
      { mult: 2, gain: 0.2, type: 'sawtooth', detune: 7 },
      { mult: 3, gain: 0.13, type: 'square', detune: -4 },
      { mult: 4, gain: 0.09, type: 'sawtooth', detune: 5 },
      { mult: 6, gain: 0.055, type: 'sawtooth', detune: -8 },
      { mult: 8, gain: 0.035, type: 'square', detune: 3 },
    ];

    HARMONICS.forEach(({ mult, gain, type, detune }) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.detune.value = detune;
      const low = IDLE * mult;
      const high = BLIP * mult;
      osc.frequency.setValueAtTime(low, now);
      osc.frequency.exponentialRampToValueAtTime(high, now + 0.2);
      osc.frequency.setValueAtTime(high, now + 0.5);
      osc.frequency.exponentialRampToValueAtTime(low * 1.02, now + 1.0);

      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g);
      g.connect(pulse);
      osc.start(now);
      osc.stop(END);
    });

    // ── THE CRACK OF THROTTLE ──────────────────────────────────────────────────
    // air and exhaust leaving the pipe as the pedal goes down, before the note
    // underneath has caught up
    const length = Math.floor(ctx.sampleRate * 0.3);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.2);
    }

    const rasp = ctx.createBufferSource();
    rasp.buffer = buffer;

    const raspBand = ctx.createBiquadFilter();
    raspBand.type = 'bandpass';
    raspBand.Q.value = 1.4;
    raspBand.frequency.setValueAtTime(700, now);
    raspBand.frequency.exponentialRampToValueAtTime(1800, now + 0.22);

    const raspGain = ctx.createGain();
    raspGain.gain.value = 0.3;

    rasp.connect(raspBand);
    raspBand.connect(raspGain);
    raspGain.connect(shaper);
    rasp.start(now + 0.02);
  }, []);
}