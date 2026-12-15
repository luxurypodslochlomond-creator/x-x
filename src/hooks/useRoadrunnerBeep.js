import { useCallback, useRef } from 'react';

// ── THE MOTOR ANSWERS ──────────────────────────────────────────────────────────
// Brian, 15 December: the tap on the bird made a chirp, and the chirp was the one
// thing on the yard that read as a ringtone rather than a motor. Then: "V8 16 litre,
// real deal, zero loss."
//
// ── ZERO LOSS, SAID PLAINLY ────────────────────────────────────────────────────
// Nothing here is a recording. It is the engine, built out of oscillators and noise
// every time the mark is tapped: no sample, no file, no compression, nothing to
// license and nothing that can degrade. A recording of a Scania would be a lossy
// copy of one; this is not a copy of anything, so there is no loss to have.
//
// ── WHAT MAKES IT THAT ENGINE RATHER THAN A NOISE ──────────────────────────────
// A 16.4-litre diesel V8 fires four times for every turn of the crank, so 600 rpm
// at idle is forty firing pulses a second — 40 Hz, which is why you feel one of
// these in your chest before you hear it. A boot of throttle takes it to about
// 1,200 rpm, and the note climbs with it.
//
// Three things sit on top of that note, and each of them is what your ear uses to
// say "lorry" instead of "car":
//   · the exhaust box, opening as the pedal goes down and closing as it settles;
//   · the injector clatter, a hard tick on every firing — the sound a diesel makes
//     that no amount of low drone will imitate;
//   · the two banks never exactly in step with each other, which is the lope. An
//     engine that was perfectly even would hum, and this one never does.
//
// A phone cannot move air at 40 Hz — see useTruckHorn for the whole argument — so
// the weight is carried by the harmonics above the fundamental, driven hard enough
// to saturate. The ear puts back the note the speaker cannot make.
const IDLE = 40; // firing pulses per second at idle
const BLIP = 78; // ...and at the top of the throttle blip

export default function useRoadrunnerBeep() {
  const ctxRef = useRef(null);
  const lastRef = useRef(null);

  return useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error('This browser cannot play this sound.');

    // iOS keeps Web Audio behind the ring/silent switch unless it is told this is
    // playback. A motor that only runs with the ringer on does not run.
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch {
      // Not offered yet. It still runs.
    }

    if (!ctxRef.current || ctxRef.current.state === 'closed') ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    // Resume from this tap and wait for playback before scheduling any sound.
    if (ctx.state !== 'running') await ctx.resume();
    if (ctx.state !== 'running') throw new Error('Sound could not start. Tap again to retry.');

    const now = ctx.currentTime;
    // A fresh audio clock starts at zero: only compare against a real previous tap.
    if (lastRef.current !== null && now - lastRef.current < 0.9) return;
    lastRef.current = now;

    const END = now + 1.35;

    // ── THE VALVE ──────────────────────────────────────────────────────────────
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.62, now + 0.03);
    master.gain.setValueAtTime(0.62, now + 1.0);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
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
      curve[i] = Math.tanh(x * 2.8);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    shaper.connect(limiter);

    // the exhaust box: opens on the throttle and closes back down as it settles
    const box = ctx.createBiquadFilter();
    box.type = 'lowpass';
    box.Q.value = 1.1;
    box.frequency.setValueAtTime(420, now);
    box.frequency.linearRampToValueAtTime(2000, now + 0.2);
    box.frequency.linearRampToValueAtTime(1100, now + 0.6);
    box.frequency.exponentialRampToValueAtTime(360, now + 1.15);
    box.connect(shaper);

    // ── THE LOPE ───────────────────────────────────────────────────────────────
    // The firing itself, as an amplitude. This is the uneven beat of a big V8 and
    // the one thing that separates it from a synth drone.
    const pulse = ctx.createGain();
    pulse.gain.value = 0.55;
    pulse.connect(box);

    const fire = ctx.createOscillator();
    fire.type = 'sine';
    fire.frequency.setValueAtTime(IDLE, now);
    fire.frequency.exponentialRampToValueAtTime(BLIP, now + 0.2);
    fire.frequency.setValueAtTime(BLIP, now + 0.5);
    fire.frequency.exponentialRampToValueAtTime(IDLE, now + 1.05);

    const depth = ctx.createGain();
    depth.gain.value = 0.45;
    fire.connect(depth);
    depth.connect(pulse.gain);
    fire.start(now);
    fire.stop(END);

    // ── THE BANKS ──────────────────────────────────────────────────────────────
    // Two banks, and neither sits exactly on the other: a few cents apart is the
    // difference between a motor and a tone generator.
    const HARMONICS = [
      { mult: 1, gain: 0.34, type: 'sawtooth', detune: -7 },
      { mult: 2, gain: 0.2, type: 'sawtooth', detune: 7 },
      { mult: 3, gain: 0.13, type: 'square', detune: -4 },
      { mult: 4, gain: 0.09, type: 'sawtooth', detune: 5 },
      { mult: 6, gain: 0.055, type: 'sawtooth', detune: -9 },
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
      osc.frequency.exponentialRampToValueAtTime(low * 1.02, now + 1.05);

      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g);
      g.connect(pulse);
      osc.start(now);
      osc.stop(END);
    });

    // ── THE INJECTORS ──────────────────────────────────────────────────────────
    // A hard tick on every firing, written into one buffer rather than fired forty
    // times: the tick is the sound a diesel makes that a drone never will, and the
    // revs are baked into it so it climbs and settles with the note underneath.
    const rate = ctx.sampleRate;
    const CLATTER = 1.05;
    const length = Math.floor(rate * CLATTER);
    const clatter = ctx.createBuffer(1, length, rate);
    const samples = clatter.getChannelData(0);
    let phase = 0;
    for (let i = 0; i < length; i += 1) {
      const t = i / rate;
      const revs = t < 0.2 ? 1 + (t / 0.2) * 1.9 : t < 0.55 ? 2.9 : Math.max(1, 2.9 - ((t - 0.55) / 0.5) * 1.9);
      phase += (IDLE * revs) / rate;
      const frac = phase % 1;
      // a sharp tick that has gone by the time the next firing lands
      const tick = Math.exp(-frac * 9);
      // and a fade at the very end so the buffer stops rather than clicks
      const out = t > CLATTER - 0.12 ? (CLATTER - t) / 0.12 : 1;
      samples[i] = (Math.random() * 2 - 1) * tick * out;
    }

    const ticks = ctx.createBufferSource();
    ticks.buffer = clatter;

    const ticksBand = ctx.createBiquadFilter();
    ticksBand.type = 'bandpass';
    ticksBand.Q.value = 0.8;
    ticksBand.frequency.value = 1900;

    const ticksGain = ctx.createGain();
    ticksGain.gain.value = 0.13;

    ticks.connect(ticksBand);
    ticksBand.connect(ticksGain);
    ticksGain.connect(shaper);
    ticks.start(now);

    // ── THE CRACK OF THROTTLE ──────────────────────────────────────────────────
    // air and exhaust leaving the pipe as the pedal goes down, before the note
    // underneath has caught up
    const crackLength = Math.floor(rate * 0.3);
    const crack = ctx.createBuffer(1, crackLength, rate);
    const crackSamples = crack.getChannelData(0);
    for (let i = 0; i < crackLength; i += 1) {
      crackSamples[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / crackLength, 2.2);
    }

    const rasp = ctx.createBufferSource();
    rasp.buffer = crack;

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