import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';

// ── THE MOTOR, DRAWN AS IT IS ────────────────────────────────────────────────
// The plate opened with a painting of the truck in front of a mountain. Brian, 29
// December: "make pairing of truck beyond Renoir and Degas… not about the alps". He is
// right, and for the reason a draughtsman would give: a painted Alpine backdrop is a
// mood borrowed from a gallery wall, and this book is about a machine that has to work
// on a Tuesday. A tractor unit does not need a mountain behind it to be worth looking at.
//
// So she is drawn the way a machine is specified: a true side elevation, one weight of
// line, the wheelbase dimensioned underneath it, and the only colour on the plate spent
// on the one number the book is named after. Nothing here is brushwork, so nothing here
// can go out of fashion, and nothing is guessed — the proportions are those of a 6x2
// bobtail unit: tall flat-floor cab, stack behind it, tank and battery box on the frame,
// twin rear axles under a covered guard.
//
// The weights are set for the size this actually prints at: the plate is 580 wide at
// most, so the elevation renders at roughly half its viewBox and a one-pixel line is
// two units. Anything thinner disappears on a laptop that is not a retina screen.

const MAIN = { fill: 'none', stroke: RR.bone, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const SOFT = { fill: 'none', stroke: RR.bone, strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
const HAIR = { fill: 'none', stroke: RR.faint, strokeWidth: 1.1 };
const DIM = { fill: 'none', stroke: RR.faint, strokeWidth: 0.9 };
const MARK = { fill: 'none', stroke: RR.amber, strokeWidth: 1.6 };

const label = (accent = false) => ({
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 16,
  fontWeight: accent ? 700 : 500,
  letterSpacing: '0.14em',
  fill: accent ? RR.amber : RR.faint,
});

const GROUND = 266;
const AXLES = [300, 380, 486];

export default function MotorDrawing({ running }) {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-hidden="true" focusable="false" style={{ display: 'block', width: '100%', height: 'auto' }}>
      {/* the drawing ground: one line, and the ticks a drawing sits on */}
      <line x1="64" y1={GROUND} x2="624" y2={GROUND} {...HAIR} />
      {Array.from({ length: 31 }, (_, i) => {
        const x = 64 + i * 18.6;
        return <line key={`g${i}`} x1={x} y1={GROUND} x2={x - 6} y2={GROUND + 6} {...DIM} />;
      })}

      {/* ── THE ROAD WHEELS ── */}
      {AXLES.map((cx) => (
        <g key={`w${cx}`}>
          <circle cx={cx} cy={224} r="42" {...MAIN} />
          <circle cx={cx} cy={224} r="29" {...HAIR} />
          <circle cx={cx} cy={224} r="7" {...SOFT} />
          {Array.from({ length: 6 }, (_, i) => {
            const a = (Math.PI / 3) * i;
            return (
              <circle
                key={`l${cx}-${i}`}
                cx={cx + Math.cos(a) * 15}
                cy={224 + Math.sin(a) * 15}
                r="2.4"
                fill={RR.faint}
              />
            );
          })}
        </g>
      ))}

      {/* ── THE FRAME ── */}
      <line x1="118" y1="194" x2="438" y2="194" {...MAIN} />
      <line x1="118" y1="204" x2="438" y2="204" {...MAIN} />
      <line x1="118" y1="186" x2="118" y2="214" {...SOFT} />
      {[152, 200, 248].map((x) => (
        <line key={`c${x}`} x1={x} y1="194" x2={x} y2="204" {...HAIR} />
      ))}

      {/* the covered guard over the twin rear axles */}
      <path d="M252 196 L256 178 L424 178 L428 196" {...SOFT} />
      <line x1="258" y1="186" x2="422" y2="186" {...HAIR} />

      {/* tank and battery box on the frame — the only two boxes on a tractor unit */}
      <rect x="140" y="204" width="104" height="32" rx="12" {...SOFT} />
      <line x1="168" y1="204" x2="168" y2="236" {...HAIR} />
      <line x1="216" y1="204" x2="216" y2="236" {...HAIR} />
      <rect x="256" y="206" width="40" height="22" rx="2" {...HAIR} />

      {/* ── THE STACK, BEHIND THE CAB ── */}
      <rect x="418" y="74" width="10" height="122" rx="2" {...SOFT} />
      <line x1="421" y1="80" x2="421" y2="190" {...HAIR} />
      <line x1="428" y1="120" x2="436" y2="120" {...HAIR} />
      <line x1="428" y1="170" x2="436" y2="170" {...HAIR} />

      {/* ── THE CAB ──
          One silhouette, open along the bottom so the steer arch can cut it: back wall,
          roof, a roof deflector, then the raked front face and the bumper under it. */}
      <path d="M436 196 L436 100 L448 92 L580 92 L600 108 L606 150 L606 196" {...MAIN} />
      <path d="M440 92 L440 74 L522 74 L588 92" {...SOFT} />
      <line x1="440" y1="83" x2="520" y2="83" {...HAIR} />

      <line x1="436" y1="196" x2="441" y2="196" {...MAIN} />
      <line x1="531" y1="196" x2="606" y2="196" {...MAIN} />
      <path d="M441 196 A45 27 0 0 1 531 196" {...MAIN} />

      {/* side window, with one reflection so it reads as glass and not as a hole */}
      <path d="M452 104 L566 104 L570 140 L450 140 Z" {...SOFT} />
      <line x1="472" y1="138" x2="518" y2="106" {...HAIR} />

      {/* the door, its handle, and the front edge */}
      <line x1="446" y1="144" x2="572" y2="144" {...HAIR} />
      <line x1="572" y1="144" x2="572" y2="194" {...HAIR} />
      <rect x="546" y="152" width="18" height="4" rx="2" {...HAIR} />

      {/* the grille, seen edge-on at the front of the cab */}
      <line x1="596" y1="112" x2="596" y2="190" {...HAIR} />
      {Array.from({ length: 9 }, (_, i) => {
        const y = 118 + i * 8;
        return <line key={`gr${i}`} x1="596" y1={y} x2="606" y2={y} {...DIM} />;
      })}

      {/* the lamp — lit only while her recording is turning */}
      <rect
        x="591"
        y="166"
        width="14"
        height="14"
        rx="2"
        fill={running ? RR.amber : 'none'}
        fillOpacity={running ? 0.9 : 0}
        stroke={running ? RR.amber : RR.bone}
        strokeWidth="1.6"
      />

      {/* bumper, visor and mirror */}
      <rect x="560" y="196" width="50" height="12" rx="2" {...SOFT} />
      <line x1="598" y1="104" x2="613" y2="104" {...HAIR} />
      <path d="M604 108 L623 104 L623 116" {...HAIR} />

      {/* ── THE MEASURE ──
          One dimension, because one is the truth: the wheelbase is what makes her the
          machine she is, and it is the only figure on the plate that is drawn rather
          than typed. */}
      <line x1="300" y1={GROUND + 4} x2="300" y2="284" {...DIM} />
      <line x1="486" y1={GROUND + 4} x2="486" y2="284" {...DIM} />
      <line x1="300" y1="280" x2="486" y2="280" {...DIM} />
      <line x1="300" y1="276" x2="300" y2="284" {...DIM} />
      <line x1="486" y1="276" x2="486" y2="284" {...DIM} />
      <text x="393" y="276" textAnchor="middle" style={label()}>3 700 MM</text>

      {/* the one number the book is named after */}
      <text x="384" y="68" textAnchor="end" style={label(true)}>16.4 V8</text>
      <path d="M388 72 L418 84" {...MARK} strokeWidth="1.2" />
    </svg>
  );
}