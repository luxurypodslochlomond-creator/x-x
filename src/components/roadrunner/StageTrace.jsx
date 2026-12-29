import React from 'react';

// ── THE MONEY'S ROUTE, NOT A TRAFFIC LIGHT ───────────────────────────────────
// Brian, 29 December, third time of asking: "traffic lights are old looking still… how do
// we make coolasfuck future for the right reasons". He is right, and the fault was never
// the shading of the lens. A traffic light is somebody else's verdict — three bulbs in a
// box telling you to stop, wait or go. Nothing on this book is a verdict, and the three
// bulbs were also a lie of omission: they said which ticks were on, never how far the
// money had actually got, so a man reading a row had to work that out for himself.
//
// So a job is not a lamp any more. It is a length of road with three stages on it — the
// paper, the price, the money — and the rail fills as each one is cleared. What is left to
// do is the one segment still breathing, and it breathes only while something is genuinely
// waiting on him. When the money lands, the rail goes still and full: the only reward this
// product gives is that the movement stops.
//
// Three reasons this is the right way round and not a novelty:
//   · it answers the question he actually asks — how far along is this, and where is it
//     stuck — inside the width of a thumbnail;
//   · the gap is drawn rather than implied, so a job held up on a paper looks held up
//     instead of merely not-green;
//   · it is one object at every size, so the row, the sheet and the book read alike.
//
// No percentage, no score and no guessing: three segments, because there are three things
// that actually hold a haulier's money up, and the rail is a reading of his own ticks.
const TONE = {
  red: 'rgb(var(--rr-trace-red))',
  amber: 'rgb(var(--rr-trace-amber))',
  green: 'rgb(var(--rr-trace-green))',
  off: 'rgb(var(--rr-ui-ink) / 0.22)',
};

const STAGE = {
  running: { done: 0, tone: 'red' },
  pod: { done: 1, tone: 'amber' },
  invoiced: { done: 2, tone: 'amber' },
  paid: { done: 3, tone: 'green' },
};

const SEGMENTS = 3;

export default function StageTrace({ stage, done, tone, width = 36, height = 3, label }) {
  const preset = stage ? STAGE[stage] || STAGE.running : null;
  const filled = preset ? preset.done : Math.max(0, Math.min(SEGMENTS, done ?? 0));
  const key = preset ? preset.tone : tone;
  const ink = TONE[key] || TONE.red;
  // A ticket that has not left the yard is not waiting on anybody, so nothing on it moves.
  const waiting = key !== 'off' && filled < SEGMENTS;

  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 3, width, flexShrink: 0 }}
    >
      {Array.from({ length: SEGMENTS }, (_, i) => {
        const isDone = i < filled;
        const isNext = waiting && i === filled;
        return (
          <span
            key={i}
            className={isNext ? 'rr-trace-wait' : undefined}
            style={{
              flex: 1,
              height,
              borderRadius: 1,
              background: isDone || isNext ? ink : 'rgb(var(--rr-ui-ink) / 0.16)',
              opacity: isNext ? 0.42 : 1,
            }}
          />
        );
      })}
    </span>
  );
}