import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';

// ── THE OTHER HALF OF THE PAIRING ────────────────────────────────────────────
// The motor is one drawing. This is the second, and it is the reason the motor is worth
// drawing at all: the line a job runs on. Written, signed, sent, cleared — four stations
// on one line, drawn in the same hand as the elevation beside it, with the scale a
// drawing sits on underneath.
//
// It carries no figures and no claim about anybody's work, because this is the front of
// the book and there is no work yet. It is a diagram of the promise the rest of the
// product has to keep: one job, one line, and the last station is the money.
//
// Its panel is the narrower half of the pairing, so every weight here is set a little
// heavier than the elevation's to land at the same optical thickness on a screen.

const STATIONS = [
  { x: 70, word: 'job', under: 'written' },
  { x: 196, word: 'paper', under: 'signed' },
  { x: 322, word: 'ticket', under: 'sent' },
  { x: 448, word: 'paid', under: 'cleared' },
];

const BASE = 210;
const LINE = 150;

const label = (accent = false) => ({
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 22,
  fontWeight: accent ? 700 : 500,
  letterSpacing: '0.18em',
  fill: accent ? RR.amber : RR.faint,
});

const small = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 16,
  letterSpacing: '0.12em',
  fill: RR.faint,
};

export default function LineDrawing() {
  return (
    <svg viewBox="0 0 520 300" role="img" aria-hidden="true" focusable="false" style={{ display: 'block', width: '100%', height: 'auto' }}>
      {/* the line the work runs on */}
      <line x1="56" y1={LINE} x2="448" y2={LINE} stroke={RR.bone} strokeWidth="2.2" />
      <path
        d="M448 150 L492 150 M482 140 L492 150 L482 160"
        fill="none"
        stroke={RR.bone}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* the scale underneath — every station drops to it, which is what makes this a
          drawing rather than a row of dots */}
      <line x1="24" y1={BASE} x2="496" y2={BASE} stroke={RR.faint} strokeWidth="1.1" />
      {Array.from({ length: 40 }, (_, i) => {
        const x = 24 + i * 12.1;
        const major = i % 5 === 0;
        return (
          <line
            key={`t${i}`}
            x1={x}
            y1={BASE}
            x2={x}
            y2={BASE + (major ? 9 : 4)}
            stroke={RR.faint}
            strokeWidth="1"
          />
        );
      })}

      {STATIONS.map((station, index) => {
        const last = index === STATIONS.length - 1;
        return (
          <g key={station.word}>
            <line x1={station.x} y1="134" x2={station.x} y2="166" stroke={last ? RR.amber : RR.bone} strokeWidth="2.4" />
            <line x1={station.x} y1="166" x2={station.x} y2={BASE} stroke={RR.faint} strokeWidth="1" />
            <circle
              cx={station.x}
              cy={LINE}
              r="6"
              fill={last ? RR.amber : 'rgb(var(--rr-ui-cab))'}
              stroke={last ? RR.amber : RR.bone}
              strokeWidth="2"
            />
            {last ? (
              <circle cx={station.x} cy={LINE} r="14" fill="none" stroke={RR.amber} strokeWidth="1" opacity="0.5" />
            ) : null}
            <text x={station.x} y="120" textAnchor="middle" style={label(last)}>
              {station.word.toUpperCase()}
            </text>
            <text x={station.x} y="186" textAnchor="middle" style={small}>
              {station.under.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}