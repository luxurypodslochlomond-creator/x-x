import React from 'react';
import { Link } from 'react-router-dom';

// ── ONE DIAL, DRAWN RATHER THAN RENDERED ─────────────────────────────────────
// A Scania's dials are white on black glass with a red band at the end of the sweep. This one
// is drawn in the record's inks instead — ink line on bone, one red band, one red needle — so
// it belongs to the same hand as every other page of this book and does not look like a
// photograph of somebody else's dashboard pasted onto a ledger.
//
// No glow, no chrome, no gradient. The only colour is the thing you must not miss: the band
// the needle is walking toward. That is how an instrument reads at a glance in a cab, and it
// is also the least cheesy way to draw one.
//
// The dial is a door. The label under it is the number said in words, so nothing depends on
// reading a gauge — a man who has never read a gauge in his life can read the line.

const START = 135;
const SWEEP = 270;

const point = (angle, radius) => [
  60 + radius * Math.cos((angle * Math.PI) / 180),
  60 + radius * Math.sin((angle * Math.PI) / 180),
];

const arc = (from, to, radius) => {
  const [x1, y1] = point(from, radius);
  const [x2, y2] = point(to, radius);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${radius} ${radius} 0 ${large} 1 ${x2} ${y2}`;
};

const TICKS = Array.from({ length: 13 }, (_, index) => {
  const angle = START + (SWEEP * index) / 12;
  const major = index % 3 === 0;
  const [x1, y1] = point(angle, major ? 38 : 41);
  const [x2, y2] = point(angle, 46);
  return { x1, y1, x2, y2, major };
});

export default function BinnacleDial({ to, value = 0, figure, label, danger = 'end', tone = 'quiet' }) {
  const needle = START + SWEEP * Math.max(0, Math.min(1, Number(value) || 0));
  const bandFrom = danger === 'start' ? START : START + SWEEP * 0.82;
  const bandTo = danger === 'start' ? START + SWEEP * 0.18 : START + SWEEP;

  return (
    <Link to={to} className="rrb-dial" data-tone={tone}>
      <svg viewBox="0 0 120 120" className="rrb-dial-face" aria-hidden="true" focusable="false">
        <circle cx="60" cy="60" r="55" className="rrb-bezel" />
        <circle cx="60" cy="60" r="49" className="rrb-ground" />
        <path d={arc(START, START + SWEEP, 46)} className="rrb-track" />
        <path d={arc(bandFrom, bandTo, 46)} className="rrb-band" />
        {TICKS.map((tick, index) => (
          <line
            key={index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            className={tick.major ? 'rrb-tick is-major' : 'rrb-tick'}
          />
        ))}
        <line
          x1="60"
          y1="60"
          x2={point(needle, 34)[0]}
          y2={point(needle, 34)[1]}
          className="rrb-needle"
        />
        <circle cx="60" cy="60" r="4.6" className="rrb-hub" />
        <circle cx="60" cy="60" r="1.6" className="rrb-hub-pin" />
      </svg>
      <span className="rrb-dial-figure">{figure}</span>
      <span className="rrb-dial-label">{label}</span>
    </Link>
  );
}