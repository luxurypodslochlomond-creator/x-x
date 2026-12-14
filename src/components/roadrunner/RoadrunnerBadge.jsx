import React from 'react';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';

// Not a maker's badge — a road, and the bird the thing is named after running down it.
// The name rides the chrome ring, the road runs away to the lights, and the roadrunner
// is caught in them mid-stride: long tail up, crest back, beak out, both feet off the
// ground. That is the only way a bird that outruns a car is ever drawn.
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
        <circle cx="100" cy="92" r="56" fill="url(#rrHorizon)" />

        {/* the road running away to the lights */}
        <path d="M 100 92 L 168 200 L 32 200 Z" fill="url(#rrBadgeTarmac)" />
        <rect x="99.4" y="95" width="1.2" height="5" fill={RR.amber} opacity="0.8" />
        <rect x="98.8" y="104" width="2.4" height="8" fill={RR.amber} opacity="0.74" />
        <rect x="97.6" y="118" width="4.8" height="13" fill={RR.amber} opacity="0.66" />
        <rect x="95.5" y="137" width="9" height="20" fill={RR.amber} opacity="0.58" />
        <rect x="92" y="163" width="16" height="30" fill={RR.amber} opacity="0.5" />

        {/* ── THE BIRD ── caught in the lights, both feet off the ground */}
        <g transform="translate(97 130) scale(0.86)">
          <g fill={RR.amber}>
            {/* tail, swept up behind it */}
            <path d="M-8 0 L-54 -30 L-46 -34 L-58 -33 L-47 -25 L-55 -20 L-10 6 Z" />
            {/* body */}
            <ellipse cx="4" cy="3" rx="24" ry="11" />
            {/* neck up into the head */}
            <path d="M17 -3 Q33 -18 35 -33 L46 -29 Q42 -9 25 7 Z" />
            <circle cx="39" cy="-35" r="7.4" />
            {/* crest */}
            <path d="M35 -41 L27 -55 L41 -45 Z" />
            {/* beak */}
            <path d="M45 -38 L69 -32 L45 -28 Z" />
          </g>
          {/* legs, mid-stride */}
          <g stroke={RR.amber} strokeWidth="3.2" strokeLinecap="round" fill="none">
            <path d="M5 12 L11 35 L23 39" />
            <path d="M1 12 L-4 33 L9 43" />
          </g>
        </g>
      </g>

      <circle cx="100" cy="100" r="89" fill="none" stroke={RR.amber} strokeWidth="2.5" opacity="0.9" />

      <text fill="url(#rrChrome)" fontFamily={mono} fontSize="15" fontWeight="800" letterSpacing="3.5">
        <textPath href="#rrArc" startOffset="50%" textAnchor="middle">
          ROADRUNNER
        </textPath>
      </text>

      <text x="100" y="70" textAnchor="middle" fill={RR.amber} fontFamily={mono} fontSize="11" fontWeight="700" letterSpacing="2.4">
        V8 · 16.4
      </text>
    </svg>
  );
}