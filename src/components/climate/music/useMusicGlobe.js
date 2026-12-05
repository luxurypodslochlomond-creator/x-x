import { useEffect } from 'react';

// ── THE READING, DRAWN IN INK ───────────────────────────────────────────────────
// The picture on a track was thirteen thousand points of light in a shell of their own:
// beautiful, and a thing you watch rather than a thing the music made. Brian, 5 December:
// "the music visual needs coolasfuck as well" — and the caption under it has been
// promising "a reading of this sound, on this device" the whole time.
//
// So it is a reading now, drawn the way this record draws anything: in ink, by hand. Three
// voices of the sound, each on its own line of the frame — the low end laid heaviest in
// paper, the middle in bone, the top in the record's own yellow — written across the field
// by a pen that only moves while the master plays. Where the music strikes, the record's
// red is laid down as a tick. The past is washed back toward the ink each frame, so what
// you see is the last few seconds of it, dimming, the way a place remembers.
//
// Nothing is faked: no analyser, no line. On Original audio the field stays quiet, because
// a drawing that moves without hearing anything is a lie about the music. And there is no
// ring, no bar chart and no ball in it — it is the sound, written.
//
// The colours are the record's tokens, written out as triplets because a canvas cannot read
// a CSS variable: --record-ink, --record-paper, --record-bone, --record-signal, and the
// record's bright mark for the strike.

const INK = '20, 18, 16';
const PAPER = '244, 239, 228';
const BONE = '239, 231, 214';
const SIGNAL = '255, 212, 71';
const MARK = '226, 96, 42';

const VOICES = [
  { from: 32, to: 250, at: 0.30, reach: 0.155, rgb: PAPER, alpha: 0.94, weight: 2.9 },
  { from: 250, to: 2000, at: 0.54, reach: 0.125, rgb: BONE, alpha: 0.70, weight: 2.0 },
  { from: 2000, to: 16000, at: 0.78, reach: 0.105, rgb: SIGNAL, alpha: 0.92, weight: 1.4 },
];

const at = (hz, nyquist, bins) => Math.min(bins - 1, Math.max(0, Math.round((hz / nyquist) * bins)));

export default function useMusicGlobe({ trailRef, graphRef, playingRef }) {
  useEffect(() => {
    const canvas = trailRef.current;
    const ink = canvas ? canvas.getContext('2d') : null;
    if (!canvas || !ink) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 639px)').matches;
    let visible = true;
    let width = 0;
    let height = 0;
    let scale = 1;

    const pens = VOICES.map(() => ({ x: 0, y: 0, live: false }));

    // ── the quiet line: what the frame holds when nothing is playing ──
    // One hand-drawn line, sagging a little, so an empty field is a line waiting for the
    // sound rather than a black rectangle with a play button on it.
    const resting = () => {
      const middle = height * 0.5;
      const step = Math.max(6, width / 110);
      ink.strokeStyle = `rgba(${PAPER}, .16)`;
      ink.lineWidth = Math.max(1, height * 0.0035);
      ink.lineCap = 'round';
      ink.beginPath();
      ink.moveTo(0, middle);
      for (let x = step; x <= width; x += step) {
        const t = x / width;
        ink.lineTo(x, middle + Math.sin(t * 6.4) * height * 0.005 + Math.sin(t * 2.1 + 1.3) * height * 0.012);
      }
      ink.stroke();
    };

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      scale = Math.min(window.devicePixelRatio || 1, mobile ? 2 : 2);
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      width = canvas.width;
      height = canvas.height;
      ink.setTransform(1, 0, 0, 1, 0, 0);
      ink.fillStyle = `rgb(${INK})`;
      ink.fillRect(0, 0, width, height);
      resting();
      pens.forEach((pen) => { pen.live = false; });
    };
    resize();
    window.addEventListener('resize', resize);

    // ── what the sound is doing, read from the master as it plays ──
    let raw = null;
    let before = null;
    let spans = null;

    const hear = (graph) => {
      const { analyser, ctx: context } = graph;
      const bins = analyser.frequencyBinCount;
      if (!raw || raw.length !== bins) {
        raw = new Uint8Array(bins);
        before = new Uint8Array(bins);
        const nyquist = (context && context.sampleRate ? context.sampleRate : 44100) / 2;
        spans = VOICES.map((voice) => {
          const start = at(voice.from, nyquist, bins);
          return [start, Math.max(start + 1, at(voice.to, nyquist, bins))];
        });
      }
      analyser.getByteFrequencyData(raw);

      const values = spans.map(([start, end]) => {
        let total = 0;
        for (let i = start; i < end; i += 1) total += raw[i];
        return total / ((end - start) * 255);
      });

      // how much the spectrum has just risen — the measure a strike is found from
      let risen = 0;
      for (let i = 0; i < bins; i += 1) {
        const change = raw[i] - before[i];
        if (change > 0) risen += change;
        before[i] = raw[i];
      }

      return {
        values,
        loud: (values[0] + values[1] + values[2]) / 3,
        risen: risen / (bins * 255),
      };
    };

    let penX = 0;
    let level = 0;
    let beat = 0;
    let habitual = 0.05;
    let lastOnset = -1;
    let elapsed = 0;
    let previous = performance.now();
    let frame = 0;

    const loop = (now) => {
      frame = 0;
      if (!visible || document.hidden || !width || !height) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - previous) / 1000));
      previous = now;
      elapsed += dt;

      const graph = graphRef.current;
      const hearing = Boolean(graph && playingRef.current);

      // the wash: the past goes back toward the ink, slowly. A quiet passage keeps its
      // memory; a loud one clears faster, because there is more of it to read.
      ink.globalAlpha = hearing ? 0.055 + 0.13 * level : 0.05;
      ink.fillStyle = `rgb(${INK})`;
      ink.fillRect(0, 0, width, height);
      ink.globalAlpha = 1;

      if (hearing) {
        const heard = hear(graph);

        habitual += (heard.risen - habitual) * 0.05;
        // a rise that clears what this piece has been doing lately is a strike; a rise that
        // merely matches it is the music carrying on
        if (heard.risen > habitual * 1.55 + 0.012 && elapsed - lastOnset > 0.13) {
          lastOnset = elapsed;
          beat = 1;
        }
        level += (heard.loud - level) * (heard.loud > level ? 0.5 : 0.1);

        penX += dt * width * (0.048 + 0.06 * level);
        if (penX >= width) {
          // the page turns: the pen starts at the left again and the field is washed once,
          // hard, so a long track never silts up into a black square
          penX = 0;
          pens.forEach((pen) => { pen.live = false; });
          ink.globalAlpha = 0.22;
          ink.fillStyle = `rgb(${INK})`;
          ink.fillRect(0, 0, width, height);
          ink.globalAlpha = 1;
        }

        VOICES.forEach((voice, index) => {
          const value = heard.values[index];
          const wobble = Math.sin(elapsed * 0.6 + index * 2.2) * height * 0.004;
          const y = height * voice.at - value * height * voice.reach + wobble;
          const pen = pens[index];

          if (pen.live) {
            ink.beginPath();
            ink.moveTo(pen.x, pen.y);
            ink.lineTo(penX, y);
            // the wet edge first: the same line, wider and fainter, under the stroke, so
            // the mark has the weight of ink rather than the thinness of a chart
            ink.strokeStyle = `rgba(${voice.rgb}, ${voice.alpha * 0.12})`;
            ink.lineWidth = Math.max(1, voice.weight * scale * (0.5 + 1.6 * value) * 3.2);
            ink.stroke();
            ink.strokeStyle = `rgba(${voice.rgb}, ${voice.alpha})`;
            ink.lineWidth = Math.max(1, voice.weight * scale * (0.5 + 1.6 * value + 0.5 * beat));
            ink.stroke();
          }
          pen.x = penX;
          pen.y = y;
          pen.live = true;

          // the strike: the record's red, laid where the music hit
          if (beat > 0.55) {
            ink.strokeStyle = `rgba(${MARK}, ${0.35 + 0.5 * beat})`;
            ink.lineWidth = Math.max(1, 1.5 * scale);
            ink.beginPath();
            ink.moveTo(penX, y - height * 0.018);
            ink.lineTo(penX, y + height * (0.03 + 0.05 * value));
            ink.stroke();
          }
        });
      } else {
        level += (0 - level) * 0.05;
        penX = 0;
        pens.forEach((pen) => { pen.live = false; });
        resting();
      }

      // and let go of the strike slowly, so nothing ever snaps
      beat *= Math.pow(0.02, dt);

      if (!reducedMotion.matches) frame = requestAnimationFrame(loop);
    };

    const schedule = () => {
      if (frame || !visible || document.hidden) return;
      previous = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const visibility = () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
      else schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) { cancelAnimationFrame(frame); frame = 0; }
      else schedule();
    });
    const dimensions = new ResizeObserver(() => { resize(); schedule(); });
    observer.observe(canvas);
    dimensions.observe(canvas);
    document.addEventListener('visibilitychange', visibility);
    reducedMotion.addEventListener('change', schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      dimensions.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      reducedMotion.removeEventListener('change', schedule);
      window.removeEventListener('resize', resize);
    };
  }, [trailRef, graphRef, playingRef]);
}