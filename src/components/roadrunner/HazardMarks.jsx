import React from 'react';

// ── FIVE MARKS DRAWN FOR THE PLATE, NOT BORROWED ─────────────────────────────
// The hazards plate had an exclamation mark on it, four times over. That is a symbol off a
// shelf: the same one on a fuse box, a battery charger and a bag of screws, and it says
// "something" rather than saying which something. A man at a border is not being warned that
// there is danger in general, he is being told which of four things will stop the wagon, so
// each of the four now carries its own drawn mark, in the same hand as the rest of the yard.
//
// One stroke weight, one cap, one 24-unit box, no fill: the marks read at 22 pixels on a phone
// held in one hand, and they still read as drawings when they are blown up on a desk.
const STROKE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const frame = (size, color, children) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    style={{ color, display: 'block' }}
  >
    <g {...STROKE}>{children}</g>
  </svg>
);

// The T1 — a border post with its barrier up. The load's permission to move, drawn as the
// thing that physically has to lift before a wagon goes anywhere.
const GateMark = ({ size = 22, color = 'currentColor' }) => frame(size, color, (
  <>
    <path d="M3.2 20.6h17.6" />
    <path d="M6.6 20.6V6.4" />
    <circle cx="6.6" cy="4.6" r="1.15" />
    <path d="M6.6 8.8 19.6 5.2" />
    <path d="M12.6 7.1 11.5 9.9" />
    <path d="M6.6 12.4h2.4" />
    <path d="M6.6 16h2.4" />
  </>
));

// The CMR — the sheet with the corner turned down and a stamp landing on it. The note that
// proves the load was carried, drawn as the two marks a border and a customer actually make.
const NoteMark = ({ size = 22, color = 'currentColor' }) => frame(size, color, (
  <>
    <path d="M5.8 3.6h8.1l4.9 4.8v11.9H5.8z" />
    <path d="M13.9 3.6v4.8h4.9" />
    <path d="M8.6 12.4h3.5" />
    <path d="M8.6 15.1h2.6" />
    <circle cx="15.4" cy="15.6" r="3.15" />
    <path d="M14.1 15.6h2.6" />
  </>
));

// The ADR — the orange diamond on the wagon, with the class mark inside it. The one of the
// four that changes the law rather than the paperwork.
const PlateMark = ({ size = 22, color = 'currentColor' }) => frame(size, color, (
  <>
    <path d="M12 3.2 20.8 12 12 20.8 3.2 12z" />
    <path d="M12 8.4 15.6 12 12 15.6 8.4 12z" />
    <path d="M12 10.1v3.8" />
    <path d="M10.1 12h3.8" />
  </>
));

// The hours — a tacho dial with its needle past the line. Nobody at the border asks; the
// roadside does, and it reads this off your own dial rather than off anything of ours.
const DialMark = ({ size = 22, color = 'currentColor' }) => frame(size, color, (
  <>
    <circle cx="12" cy="12.4" r="7.7" />
    <path d="M12 12.4 15.7 8.3" />
    <circle cx="12" cy="12.4" r="0.85" fill="currentColor" stroke="none" />
    <path d="M12 4.7v1.5" />
    <path d="M19.7 12.4h-1.5" />
    <path d="M12 20.1v-1.5" />
    <path d="M4.3 12.4h1.5" />
  </>
));

// The tunnel — the mouth of it in the rock, with one lamp burning over the bore. Gill's mark:
// a gate you can see through, which is exactly why a man drives at it believing there is
// nothing to clear. The lamp is the whole point of the drawing — somebody is in there, and
// they decide when you go.
const TunnelMark = ({ size = 22, color = 'currentColor' }) => frame(size, color, (
  <>
    <path d="M2.6 20.6h18.8" />
    <path d="M6.2 20.6V11.6a5.8 5.8 0 0 1 11.6 0v9" />
    <path d="M9.4 20.6v-8.8a2.6 2.6 0 0 1 5.2 0v8.8" />
    <circle cx="12" cy="8.2" r="0.85" fill="currentColor" stroke="none" />
  </>
));

export const HAZARD_MARKS = {
  gate: GateMark,
  note: NoteMark,
  plate: PlateMark,
  tunnel: TunnelMark,
  dial: DialMark,
};

export default HAZARD_MARKS;