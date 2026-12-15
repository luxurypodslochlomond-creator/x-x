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

// ── THE SHAPE OF THE MOUNTAIN ───────────────────────────────────────────────────
// Brian, 15 December: the three-chime came out laughing. He is right, and the reason is
// worth keeping: a short repeated motif that wobbles is exactly what a laugh is, and a
// horn that giggles is not a horn. So the cowboy chime is gone and the shape is the
// landscape in the painting instead — a horn sounded in a pass.
//
// Nothing here wobbles. Three voices, and each one arrives a beat later than the one
// before it and sits a little wider in the stereo field: the near ridge, the far ridge,
// then the summit last of all. So the horn starts narrow and opens out as it holds, the
// way the view does when the road crests. Each voice lifts a hair in pitch as it arrives
// — a rise, never a slide, because a slide is a whistle and a whistle is a toy.
const RIDGE = [
  { freq: 311.13, gain: 0.075, open: 0 }, // the near ridge
  { freq: 466.16, gain: 0.055, open: 0.24 }, // the far ridge
  { freq: 622.25, gain: 0.038, open: 0.46 }, // the summit, last to arrive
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

    // Longer than the chime's hold, because the mountain opens rather than falls away: the
    // summit voice only arrives at 0.46s, and the valley needs room to answer it twice.
    const HOLD = 1.45;
    const TAIL = 0.6;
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

    // ── THE MOUNTAIN, OVER THE TOP OF IT ─────────────────────────────────────
    // Each voice opens a beat after the one before it and a little wider out, so the horn
    // widens as it holds instead of sitting still. No vibrato anywhere: wobble is what made
    // it laugh, and a held note does not need one to sound like moving air — the pitch lift
    // on arrival does that on its own.
    RIDGE.forEach((note, pipe) => {
      const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (panner) {
        panner.pan.value = [-0.4, 0.35, 0.85][pipe];
        panner.connect(body);
      }

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.freq * 0.982, now + note.open);
      osc.frequency.exponentialRampToValueAtTime(note.freq, now + note.open + 0.34);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.setValueAtTime(0.0001, now + note.open);
      gain.gain.exponentialRampToValueAtTime(note.gain, now + note.open + 0.09);
      gain.gain.setValueAtTime(note.gain, now + HOLD * 0.86);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + HOLD + TAIL);

      osc.connect(gain);
      gain.connect(panner || body);
      osc.start(now);
      osc.stop(END);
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

    // ── THE VALLEY ANSWERING ─────────────────────────────────────────────────
    // Not a slap off a wall — this horn was sounded in a pass, so it comes back twice:
    // once from the far side, once from further again, later and softer each time and
    // thrown to opposite sides of the head. That is the surrounding areas, and it is the
    // half of the mountain's shape you only get to hear.
    const farTap = (time, pan, level, tone) => {
      const echo = ctx.createDelay(1.4);
      echo.delayTime.value = time;
      const damp = ctx.createBiquadFilter();
      damp.type = 'lowpass';
      damp.frequency.value = tone;
      const repeat = ctx.createGain();
      repeat.gain.value = 0.17;
      const side = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (side) side.pan.value = pan;
      const wet = ctx.createGain();
      wet.gain.value = level;

      glue.connect(echo);
      echo.connect(damp);
      damp.connect(repeat);
      repeat.connect(echo);
      damp.connect(side || wet);
      if (side) side.connect(wet);
      wet.connect(master);
    };
    farTap(0.34, -0.85, 0.2, 1250);
    farTap(0.72, 0.9, 0.11, 760);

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