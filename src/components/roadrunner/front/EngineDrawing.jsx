import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';

// ── THE ENGINE, CUT OPEN ─────────────────────────────────────────────────────
// Brian, 29 December: "mind v8 16 litre Scania for inspiration… engineering needs visually
// coolasfuck on front door." He is right that a drawing of a lorry is not the most
// impressive thing in a lorry. The most impressive thing in a lorry is the engine, and it
// is impressive for a reason that has nothing to do with styling: it is a 16.4 litre V8
// with a 90° vee, and you can see why it pulls by looking at it.
//
// So this is a transverse section — the engine cut across its length, which is the only
// view that shows the vee. Two banks, one bore each in section with the piston in it, both
// rods down to the crank, the sump under it, and the three sections behind ghosted in, so
// the drawing says eight cylinders without a single label.
//
// Nothing here is a mood. Every line is a part: block, head, cam cover, bore, piston,
// gudgeon pin, rod, crank, counterweight, sump, drain plug, injector. The amber is spent on
// the two things that are actually hot — the injector and the combustion space it fires
// into — and on nothing else, which is the whole reason it reads as a machine rather than
// as a poster.
const C = { x: 380, y: 360 };

const BODY = { fill: 'none', stroke: RR.bone, strokeWidth: 2.4, strokeLinejoin: 'round', strokeLinecap: 'round' };
const CUT = { fill: 'none', stroke: RR.bone, strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' };
const HAIR = { fill: 'none', stroke: RR.faint, strokeWidth: 1.2 };
const LIT = { fill: 'none', stroke: RR.bone, strokeWidth: 3.2, strokeLinecap: 'round', opacity: 0.55 };
const HOT = { fill: 'none', stroke: RR.amber, strokeWidth: 2.2, strokeLinecap: 'round' };

// One bank, drawn in its own frame: the crank sits at the frame's origin and the bank runs
// up its negative y. Rotating that frame ±45° is what makes the vee, and it is also why
// every part of a bank can be written once.
const Bank = ({ side, plain }) => (
  <g transform={`translate(${C.x} ${C.y}) rotate(${side === 'left' ? -45 : 45})`}>
    {/* the block, and the machined outer face lit along its length */}
    <path d="M-56 -50 L-56 -292 Q-56 -304 -44 -304 L44 -304 Q56 -304 56 -292 L56 -50" {...BODY} />
    <path d="M-56 -76 L-56 -286" {...LIT} />

    {/* the head, and the cam cover on top of it */}
    <rect x="-62" y="-350" width="124" height="48" rx="5" {...BODY} />
    <rect x="-50" y="-384" width="100" height="34" rx="12" {...BODY} />
    <path d="M-50 -368 L50 -368" {...HAIR} />

    {plain ? null : (
      <>
        {/* the bore, cut open, with the piston sitting in it */}
        <circle cx="0" cy="-212" r="46" {...CUT} />
        <path d="M-38 -236 L38 -236 L38 -196 Q38 -188 30 -188 L-30 -188 Q-38 -188 -38 -196 Z" {...CUT} />
        <circle cx="0" cy="-210" r="7" {...CUT} />
        {/* the rod, down to the crank */}
        <path d="M0 -203 L0 -46" {...CUT} />
        {/* the injector, and the space it fires into */}
        <path d="M0 -384 L0 -350" {...HOT} />
        <path d="M-13 -344 L13 -344" {...HOT} />
        {/* head bolts */}
        <circle cx="-50" cy="-326" r="3.2" fill={RR.faint} />
        <circle cx="50" cy="-326" r="3.2" fill={RR.faint} />
      </>
    )}
  </g>
);

export default function EngineDrawing({ running }) {
  return (
    <svg viewBox="0 0 760 540" role="img" aria-label="A 16.4 litre V8, cut across the vee" style={{ display: 'block', width: '100%', height: 'auto' }}>
      {/* ── THE THREE SECTIONS BEHIND ──
          A cutaway of a long engine shows the sections it passes through. These are the
          other three cylinders of the bank, ghosted, which is how the drawing says eight
          without printing a number on itself. */}
      {[1, 2, 3].map((depth) => (
        <g key={`g${depth}`} opacity={0.3 - depth * 0.06} transform={`translate(${depth * 15} ${depth * -11})`}>
          <Bank side="left" plain />
          <Bank side="right" plain />
        </g>
      ))}

      {/* ── THE CRANKCASE ── */}
      <circle cx={C.x} cy={C.y} r="62" {...BODY} />
      <circle cx={C.x} cy={C.y} r="34" {...CUT} />
      <path d={`M${C.x - 62} ${C.y} A62 62 0 0 1 ${C.x + 62} ${C.y}`} {...HAIR} />
      <circle cx={C.x} cy={C.y} r="9" fill={running ? RR.amber : RR.faint} />

      {/* ── THE SUMP ── */}
      <path
        d={`M${C.x - 58} ${C.y + 52} L${C.x - 40} ${C.y + 128} Q${C.x - 37} ${C.y + 142} ${C.x - 22} ${C.y + 142} L${C.x + 22} ${C.y + 142} Q${C.x + 37} ${C.y + 142} ${C.x + 40} ${C.y + 128} L${C.x + 58} ${C.y + 52}`}
        {...BODY}
      />
      <path d={`M${C.x - 30} ${C.y + 128} L${C.x + 30} ${C.y + 128}`} {...HAIR} />
      <circle cx={C.x} cy={C.y + 136} r="4" fill={RR.faint} />

      {/* ── THE VEE ── */}
      <Bank side="left" />
      <Bank side="right" />

      {/* ── THE VALLEY ──
          The two banks leave a gap between them, and the fuel rail is what sits in it. One
          line each side, no more: the valley is the one place a real engine looks empty. */}
      <path d={`M${C.x - 44} ${C.y - 128} L${C.x - 16} ${C.y - 96}`} {...HAIR} />
      <path d={`M${C.x + 44} ${C.y - 128} L${C.x + 16} ${C.y - 96}`} {...HAIR} />
    </svg>
  );
}