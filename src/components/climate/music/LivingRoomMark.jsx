import React from 'react';

// ── THE MARK OF THE LIVING ROOM ────────────────────────────────────────────────
// Brian, 3 December: "you sure tuning fork symbol right bri". No, and it was my choice
// again. A tuning fork is what you calibrate an instrument with — a tool for getting a
// thing correct. This room is not about correctness; it is a room with people in it and
// music on, and a door left open.
//
// So the mark is the room itself: a wall with the door standing open, and the dust that
// has drifted out of it still turning in the air. The room is not shut and the music is
// not contained. Nothing else on the record uses this shape, and no platform has one.
//
// Ink is drawn in whatever colour it is standing in — the record's own hand. The dust
// carries the record's red, because the light coming out of that door is the signal.
// It breathes: the dust rises, dims, and comes back, the way dust does in a lit room.

const SIGNAL = '#e2602a';

const TONES = {
  ink: 'text-[#141210]',
  bone: 'text-[#efe7d6]',
  signal: 'text-[#e2602a]',
};

export default function LivingRoomMark({ size = 16, tone = 'ink', animate = true, className = '' }) {
  const calm =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moving = animate && !calm;
  const dust = tone === 'signal' ? 'currentColor' : SIGNAL;

  // Three grains leaving the doorway at different speeds, so it never pulses in unison.
  const grains = [
    { x: 11.1, y: 10.6, r: 1.15, rise: 3.4, dur: 4.6, delay: 0 },
    { x: 9.5, y: 8.2, r: 0.9, rise: 3.0, dur: 5.8, delay: 1.3 },
    { x: 12.7, y: 7.4, r: 1.35, rise: 3.2, dur: 5.1, delay: 2.6 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`${TONES[tone] || TONES.ink} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* the wall, with the door standing open in it */}
      <rect x="2" y="13" width="6.4" height="2.2" fill="currentColor" />
      <rect x="13.6" y="13" width="8.4" height="2.2" fill="currentColor" />
      <rect x="8.6" y="13" width="1.6" height="8" fill="currentColor" />
      <rect x="12.8" y="13" width="1.6" height="8" fill="currentColor" />
      <rect x="2" y="19.4" width="20" height="2.2" fill="currentColor" />

      {/* what has drifted out of the door and is still turning */}
      {grains.map((g, i) => (
        <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={dust}>
          {moving && (
            <>
              <animate
                attributeName="cy"
                values={`${g.y};${g.y - g.rise}`}
                dur={`${g.dur}s`}
                begin={`${g.delay}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.1;1;0"
                keyTimes="0;0.3;1"
                dur={`${g.dur}s`}
                begin={`${g.delay}s`}
                repeatCount="indefinite"
              />
            </>
          )}
        </circle>
      ))}
    </svg>
  );
}