import React from 'react';

// The top of the page is the road the invoices are earned on: black night, the
// hills going past, the lights of something coming the other way, and tarmac
// running away from the cab. It fades into the page at the bottom, so it reads
// as the view out of the windscreen rather than a picture on a card.
export default function RoadrunnerNightRoad() {
  return (
    <svg
      viewBox="0 0 1200 240"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="rrSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B0C0E" />
          <stop offset="68%" stopColor="#12100C" />
          <stop offset="100%" stopColor="#1A1509" />
        </linearGradient>
        <radialGradient id="rrGlow" cx="50%" cy="52%" r="46%">
          <stop offset="0%" stopColor="#FFB020" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FFB020" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rrTarmac" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#33383F" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2B3037" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="rrFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="62%" stopColor="#0B0C0E" stopOpacity="0" />
          <stop offset="100%" stopColor="#0B0C0E" stopOpacity="1" />
        </linearGradient>
      </defs>

      <rect width="1200" height="240" fill="url(#rrSky)" />
      <rect width="1200" height="240" fill="url(#rrGlow)" />

      {/* Scotland going past, low and dark */}
      <path
        d="M0 132 L110 116 L230 138 L350 120 L470 142 L600 124 L730 144 L860 122 L980 140 L1100 118 L1200 136 L1200 240 L0 240 Z"
        fill="#0F1114"
        opacity="0.92"
      />

      {/* the road, running away from the cab */}
      <path d="M600 122 L960 240 L240 240 Z" fill="url(#rrTarmac)" />

      {/* the centre line, in perspective */}
      <rect x="599.4" y="126" width="1.2" height="6" fill="#FFB020" opacity="0.5" />
      <rect x="598.4" y="140" width="3.2" height="11" fill="#FFB020" opacity="0.46" />
      <rect x="596" y="160" width="8" height="19" fill="#FFB020" opacity="0.4" />
      <rect x="591" y="188" width="18" height="30" fill="#FFB020" opacity="0.34" />

      {/* something coming the other way */}
      <circle cx="568" cy="120" r="3" fill="#FFF6E2" opacity="0.85" />
      <circle cx="634" cy="120" r="3" fill="#FFF6E2" opacity="0.85" />
      <ellipse cx="600" cy="122" rx="70" ry="10" fill="#FFF6E2" opacity="0.1" />

      {/* headlights washing the tarmac */}
      <ellipse cx="600" cy="240" rx="250" ry="52" fill="#FFB020" opacity="0.08" />

      <rect width="1200" height="240" fill="url(#rrFade)" />
    </svg>
  );
}