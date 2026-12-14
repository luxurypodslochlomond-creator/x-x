import React from 'react';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';

// The badge a trucker would actually put on the grille: a chrome ring, the name
// riding the arc, and the two figures that matter — V8, and 16.4 litres of it.
// Drawn rather than downloaded, so it stays crisp at any size and belongs to us.
export default function RoadrunnerBadge({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Roadrunner V8 16.4 badge">
      <defs>
        <linearGradient id="rrChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#B9C0C6" />
          <stop offset="47%" stopColor="#F7F9FA" />
          <stop offset="63%" stopColor="#7C8288" />
          <stop offset="100%" stopColor="#DDE1E4" />
        </linearGradient>
        <radialGradient id="rrGlow" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor={RR.amber} stopOpacity="0" />
          <stop offset="100%" stopColor={RR.amber} stopOpacity="0.45" />
        </radialGradient>
        <path id="rrArc" d="M 30,100 A 70,70 0 0 1 170,100" fill="none" />
      </defs>

      <circle cx="100" cy="100" r="96" fill="url(#rrChrome)" />
      <circle cx="100" cy="100" r="89" fill={RR.cab} />
      <circle cx="100" cy="100" r="89" fill="none" stroke={RR.amber} strokeWidth="2.5" opacity="0.9" />
      <circle cx="100" cy="100" r="76" fill="url(#rrGlow)" />

      <text fill="url(#rrChrome)" fontFamily={mono} fontSize="15" fontWeight="800" letterSpacing="3.5">
        <textPath href="#rrArc" startOffset="50%" textAnchor="middle">
          ROADRUNNER
        </textPath>
      </text>

      <text
        x="100"
        y="122"
        textAnchor="middle"
        fill="url(#rrChrome)"
        fontFamily={mono}
        fontSize="58"
        fontWeight="800"
        letterSpacing="1"
      >
        V8
      </text>

      <text
        x="100"
        y="150"
        textAnchor="middle"
        fill={RR.amber}
        fontFamily={mono}
        fontSize="15"
        fontWeight="700"
        letterSpacing="3"
      >
        16.4
      </text>
    </svg>
  );
}