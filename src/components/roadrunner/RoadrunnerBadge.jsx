import React from 'react';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';
import RoadrunnerBird from './RoadrunnerBird';

// Not a maker's badge — a road, and the bird the thing is named after running down it.
// The ring used to be chrome, which is what a sticker looks like; it is a lit rim now,
// the same tube as the sign, because the badge sits on the same dark surface and should
// burn the same colour. The number came off the face: a fleet number is stencilled on
// the door of a cab, not printed inside the badge on the grille.
export default function RoadrunnerBadge({ size = 84 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Roadrunner badge">
      <defs>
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
        {/* the tube: a blur sitting under the shape that makes it, so the rim and the
            name read as gas rather than as ink */}
        <filter id="rrGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="100" cy="100" r="96" fill="#22262C" />
      <circle cx="100" cy="100" r="93" fill="none" stroke={RR.amber} strokeWidth="1.6" opacity="0.32" />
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
          <RoadrunnerBird color={RR.amber} />
        </g>
      </g>

      <g filter="url(#rrGlow)">
        <circle cx="100" cy="100" r="89" fill="none" stroke={RR.amber} strokeWidth="2.2" opacity="0.85" />
      </g>

      <text fill={RR.neonCore} fontFamily={mono} fontSize="15" fontWeight="800" letterSpacing="3.5" filter="url(#rrGlow)">
        <textPath href="#rrArc" startOffset="50%" textAnchor="middle">
          ROADRUNNER
        </textPath>
      </text>
    </svg>
  );
}