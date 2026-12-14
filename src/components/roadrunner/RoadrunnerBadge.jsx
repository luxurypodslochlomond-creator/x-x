import React from 'react';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';

// Not a maker's badge — a road. The name rides the chrome ring, a road runs away
// into the middle of it, and the lights are on at the far end. The V8 is a small
// line underneath rather than the whole point, because the job is the run.
export default function RoadrunnerBadge({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Roadrunner badge">
      <defs>
        <linearGradient id="rrChrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#B9C0C6" />
          <stop offset="47%" stopColor="#F7F9FA" />
          <stop offset="63%" stopColor="#7C8288" />
          <stop offset="100%" stopColor="#DDE1E4" />
        </linearGradient>
        <radialGradient id="rrHorizon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={RR.amber} stopOpacity="0.55" />
          <stop offset="100%" stopColor={RR.amber} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rrBadgeTarmac" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A4048" />
          <stop offset="100%" stopColor="#1A1D21" />
        </linearGradient>
        <clipPath id="rrInner">
          <circle cx="100" cy="100" r="89" />
        </clipPath>
        <path id="rrArc" d="M 30,100 A 70,70 0 0 1 170,100" fill="none" />
      </defs>

      <circle cx="100" cy="100" r="96" fill="url(#rrChrome)" />
      <circle cx="100" cy="100" r="89" fill={RR.cab} />

      <g clipPath="url(#rrInner)">
        <circle cx="100" cy="96" r="58" fill="url(#rrHorizon)" />
        {/* the road running away to the lights */}
        <path d="M 100 96 L 168 200 L 32 200 Z" fill="url(#rrBadgeTarmac)" />
        {/* centre line, in perspective */}
        <rect x="99.4" y="99" width="1.2" height="5" fill={RR.amber} opacity="0.8" />
        <rect x="98.8" y="108" width="2.4" height="8" fill={RR.amber} opacity="0.74" />
        <rect x="97.6" y="122" width="4.8" height="13" fill={RR.amber} opacity="0.66" />
        <rect x="95.5" y="141" width="9" height="20" fill={RR.amber} opacity="0.58" />
        <rect x="92" y="167" width="16" height="30" fill={RR.amber} opacity="0.5" />
        {/* the far lights, waiting */}
        <circle cx="100" cy="95" r="2.2" fill={RR.amber} />
      </g>

      <circle cx="100" cy="100" r="89" fill="none" stroke={RR.amber} strokeWidth="2.5" opacity="0.9" />

      <text fill="url(#rrChrome)" fontFamily={mono} fontSize="15" fontWeight="800" letterSpacing="3.5">
        <textPath href="#rrArc" startOffset="50%" textAnchor="middle">
          ROADRUNNER
        </textPath>
      </text>

      <text x="100" y="74" textAnchor="middle" fill={RR.amber} fontFamily={mono} fontSize="11" fontWeight="700" letterSpacing="2.4">
        V8 · 16.4
      </text>
    </svg>
  );
}