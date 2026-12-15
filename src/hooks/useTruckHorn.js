import { useCallback, useRef } from 'react';

// ── A HORN, NOT A BEEP ──────────────────────────────────────────────────────────
// Brian, 15 December: "can our honk be real — low bass but loud, zero loss, coolasfuck".
// Half of that is already true, half of it is physics, and it is worth writing down which
// is which so nobody goes hunting in this file for the missing half.
//
// ZERO LOSS: true, and it always was. This is not a recording of a horn — it is the horn,
// made out of oscillators and air every time the button is pressed. No sample, no file, no
// compression, nothing to license and nothing that can degrade over time. What leaves the
// speaker was made a microsecond earlier, so there is no loss to have.
//
// LOW BASS: a phone cannot do it, and no code will make it. The driver in the bottom of a
// handset is the size of a fingernail; it cannot move the air a 40 Hz wave needs. Pushing
// real sub-bass at it makes the cone flail, the limiter duck everything else, and the horn
// come out quieter and muddier than before. So the low end is done the way a cinema does
// it — the ear is handed the harmonics of a deep note and the brain supplies the missing
// fundamental. A 55 Hz horn implied by 110 · 165 · 220 · 275, driven hard enough to
// saturate, is heard as a horn far bigger than the speaker in your hand. That is not a
// trick played on the listener; it is how hearing works, and it is why a bass line reads
// on a phone at all.
//
// The rest is the real thing's own anatomy, kept because it is what separates an air horn
// from a synth patch: five bells with the bottom one an octave below the chime (a Nathan is
// built exactly that way), the pitch sagging as the pressure settles, the throat closing as
// the air runs out, the valve snapping open and thumping shut, and the yard ringing back at
// you because it happened somewhere.
const BELLS = [
  { freq: 155.56, gain: 0.3, type: 'sawtooth' }, // the bottom bell — the one you feel
  { freq: 311.13, gain: 0.21, type: 'sawtooth' }, // the chime
  { freq: 369.99, gain: 0.15, type: 'square' },
  { freq: 415.3, gain: 0.13, type: 'square' },
  { freq: 466.16, gain: 0.11, type: 'square' },
];

// ── THE COWBOY IS IN IT TOO ─────────────────────────────────────────────────────
// Brian, 15 December: the horn should carry the cowboy as well as the motor. There is no
// audio file in this book and there never was one to include — every sound here is made in
// the browser at the moment the button is pressed, so nothing is sampled, nothing is
// licensed, and nothing can be withdrawn or degraded later. So the cowboy is a shape rather
// than a file: a three-chime minor triad, the chord a Western whistle and a big air horn
// both use, held long and allowed to fall away mournfully over the V8 underneath it. The
// slow vibrato is what stops it reading as a synth patch — it is the sound of air still
// moving through a bell, not a note being held.
const CHIME = [
  { freq: 415.3, gain: 0.1 },
  { freq: 493.88, gain: 0.085 },
  { freq: 622.25, gain: 0.07 },
];

// The fundamental the speaker cannot make, said with the harmonics it can.
const BASS = [
  { freq: 110.0, gain: 0.26 },
  { freq: 165.0, gain: 0.16 },
  { freq: 220.0, gain: 0.11 },
  { freq: 275.0, gain: 0.07 },
];

export default function useTruckHorn() {
  const ctxRef = useRef(null);
  const lastRef = useRef(null);

  return useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error('This browser cannot play this sound.');

    // iOS keeps Web Audio behind the ring/silent switch unless it is told this is playback.
    // Where the browser offers that switch, ask for it: a horn that only works with the
    // ringer on is a horn that does not work.
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch {
      // Not offered, or not allowed yet. The horn still plays.
    }

    if (!ctxRef.current || ctxRef.current.state === 'closed') ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state !== 'running') await ctx.resume();
    if (ctx.state !== 'running') throw new Error('Sound could not start. Tap again to retry.');

    const now = ctx.currentTime;
    // Never discard the first press just because the new audio clock is near zero.
    if (lastRef.current !== null && now - lastRef.current < 0.7) return;
    lastRef.current = now;

    const HOLD = 1.25;
    const TAIL = 0.42;
    const END = now + HOLD + TAIL;

    // ── THE VALVE ────────────────────────────────────────────────────────────
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.86, now + 0.012);
    master.gain.setValueAtTime(0.86, now + HOLD);
    master.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + TAIL);

    // Nothing below here is worth sending to a phone: it cannot make it, and the excursion
    // it costs is taken straight out of the part you can hear. So the very bottom is cut and
    // the weight is left to the harmonics above it.
    const floor = ctx.createBiquadFilter();
    floor.type = 'highpass';
    floor.frequency.value = 88;
    floor.Q.value = 0.7;
    floor.connect(master);
    master.connect(ctx.destination);

    // loud without tearing the speaker — a limiter, not a squash
    const glue = ctx.createDynamicsCompressor();
    glue.threshold.value = -12;
    glue.knee.value = 6;
    glue.ratio.value = 12;
    glue.attack.value = 0.002;
    glue.release.value = 0.16;
    glue.connect(floor);

    // the brass: a hard clip is what gives a horn its edge, and it is also what manufactures
    // the harmonics that make the low end read
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(2048);
    for (let i = 0; i < 2048; i += 1) {
      const x = (i / 2047) * 2 - 1;
      curve[i] = Math.tanh(x * 3.1);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    shaper.connect(glue);

    // the throat of the horn, closing as the air runs out
    const body = ctx.createBiquadFilter();
    body.type = 'lowpass';
    body.Q.value = 1.6;
    body.frequency.setValueAtTime(3600, now);
    body.frequency.exponentialRampToValueAtTime(1300, now + HOLD);
    body.connect(shaper);

    // ── THE BELLS ────────────────────────────────────────────────────────────
    BELLS.forEach((bell, pipe) => {
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.value = (pipe - 2) * 0.2;
        panner.connect(body);
      }

      [-5, 5].forEach((cents) => {
        const detuned = bell.freq * Math.pow(2, cents / 1200);
        const osc = ctx.createOscillator();
        osc.type = bell.type;
        osc.frequency.setValueAtTime(detuned * 1.07, now);
        osc.frequency.exponentialRampToValueAtTime(detuned, now + 0.08);
        osc.frequency.linearRampToValueAtTime(detuned * 0.99, now + HOLD);

        const gain = ctx.createGain();
        gain.gain.value = bell.gain / 2;

        osc.connect(gain);
        gain.connect(panner || body);
        osc.start(now);
        osc.stop(END);
      });
    });

    // ── THE COWBOY, OVER THE TOP OF IT ───────────────────────────────────────
    // Three bells held long and let go, the way a whistle is sounded across a valley and
    // then runs out of air. The vibrato is slow and shallow because a fast one is a synth
    // and a slow one is breath.
    CHIME.forEach((note, pipe) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.freq * 1.02, now);
      osc.frequency.exponentialRampToValueAtTime(note.freq * 0.93, END);

      const vibrato = ctx.createOscillator();
      vibrato.type = 'sine';
      vibrato.frequency.value = 5.2 + pipe * 0.13;
      const depth = ctx.createGain();
      depth.gain.value = note.freq * 0.011;
      vibrato.connect(depth);
      depth.connect(osc.frequency);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(note.gain, now + 0.06);
      gain.gain.setValueAtTime(note.gain, now + HOLD * 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + TAIL);

      osc.connect(gain);
      gain.connect(body);
      osc.start(now);
      osc.stop(END);
      vibrato.start(now);
      vibrato.stop(END);
    });

    // ── THE WEIGHT ───────────────────────────────────────────────────────────
    // Fed straight into the shaper rather than through the throat, because the clip is what
    // turns a set of quiet sines into something the ear reads as a much lower note.
    BASS.forEach((note) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq * 1.04, now);
      osc.frequency.exponentialRampToValueAtTime(note.freq, now + 0.09);
      osc.frequency.linearRampToValueAtTime(note.freq * 0.985, now + HOLD);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(note.gain, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + TAIL * 0.6);

      osc.connect(gain);
      gain.connect(shaper);
      osc.start(now);
      osc.stop(END);
    });

    // ── THE AIR ──────────────────────────────────────────────────────────────
    const length = Math.floor(ctx.sampleRate * 0.16);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 1.5);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const breath = ctx.createBiquadFilter();
    breath.type = 'bandpass';
    breath.Q.value = 0.9;
    breath.frequency.setValueAtTime(600, now);
    breath.frequency.exponentialRampToValueAtTime(2600, now + 0.12);

    const breathGain = ctx.createGain();
    breathGain.gain.value = 0.4;

    source.connect(breath);
    breath.connect(breathGain);
    breathGain.connect(shaper);
    source.start(now);

    // ── THE YARD ─────────────────────────────────────────────────────────────
    // a short slap off the buildings, so it sounds like it happened somewhere
    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.115;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.26;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1400;
    const wet = ctx.createGain();
    wet.gain.value = 0.24;

    glue.connect(delay);
    delay.connect(damp);
    damp.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(master);

    // ── THE VALVE SHUTTING ───────────────────────────────────────────────────
    const thump = ctx.createOscillator();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(110, now + HOLD);
    thump.frequency.exponentialRampToValueAtTime(48, now + HOLD + 0.16);

    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.setValueAtTime(0.0001, now + HOLD);
    thumpGain.gain.exponentialRampToValueAtTime(0.2, now + HOLD + 0.012);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + 0.2);

    thump.connect(thumpGain);
    thumpGain.connect(master);
    thump.start(now);
    thump.stop(END + 0.1);
  }, []);
}