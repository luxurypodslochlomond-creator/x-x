import React from 'react';
import { hintClass } from '@/components/climate/submit/Field';

/* ── A QUESTION, ASKED IN THE RECORD'S HAND ──────────────────────────────────────
   Brian, 10 December, reading a crisis sheet on his phone: "feels really long and old bro
   not coolasfuck marks symbols bro it's scary haha not easy."

   He was right about the cause, and the cause was one line of styling. Every question on
   the sheet wore the same ten-pixel uppercase grey label — WHERE IS IT? — which is the
   typography of a customs form, and a column of them reads as paperwork however warm the
   paper underneath is. A mark in the margin says the same thing without raising its voice,
   and it says it in the hand the doors, the rail and the wall already use: one ink stroke,
   one red accent, drawn rather than iconified.

   Nothing about the answers changed, and nothing about where they are stored. Only what is
   asked, and how it looks when it asks. */

const INK = '#141210';
const RED = '#b3261e';

const MARKS = {
  // Where it is: a pin, with a red centre where it is.
  place: (
    <>
      <path d="M11 3.2c-3.1 0-5.6 2.4-5.6 5.4 0 4 5.6 8.2 5.6 8.2s5.6-4.2 5.6-8.2c0-3-2.5-5.4-5.6-5.4z" />
      <circle cx="11" cy="8.5" r="1.7" fill={RED} stroke="none" />
    </>
  ),
  // Show it: a camera, red lens.
  show: (
    <>
      <path d="M3 7.6h3.4l1.4-2h6.4l1.4 2H19v9.2H3z" />
      <circle cx="11" cy="12" r="2.9" fill={RED} stroke="none" />
    </>
  ),
  // Name it: a nib over a ruled line.
  name: (
    <>
      <path d="M4 17.6h14" />
      <path d="M13.2 3.9l3 3-6.6 6.6-3.9.9.9-3.9z" />
      <circle cx="7" cy="12.6" r="1.1" fill={RED} stroke="none" />
    </>
  ),
  // Say it: two marks of speech, the second in the record's red.
  say: (
    <>
      <path d="M4.5 6.5h5.2v4.6H7.4l-1.6 2.3V11H4.5z" />
      <path d="M12.6 6.5h5.2v4.6h-2.3l-1.6 2.3V11h-1.3z" stroke={RED} />
    </>
  ),
  // Who says so: a link, one half red — the half that is theirs.
  source: (
    <>
      <path d="M9.4 12.6a3.4 3.4 0 004.8 0l2.2-2.2a3.4 3.4 0 00-4.8-4.8l-1 1" />
      <path d="M12.6 9.4a3.4 3.4 0 00-4.8 0l-2.2 2.2a3.4 3.4 0 004.8 4.8l1-1" stroke={RED} />
    </>
  ),
  // Which subject: a filed stamp.
  subject: (
    <>
      <path d="M4 4.5h14v13H4z" />
      <path d="M7 8.2h8M7 11.4h8M7 14.6h4.6" />
      <circle cx="15.4" cy="14.6" r="1.1" fill={RED} stroke="none" />
    </>
  ),
};

export function QuestionMark({ of = 'place', size = 17, className = '' }) {
  return (
    <svg
      viewBox="0 0 22 22"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: '0 0 auto' }}
    >
      {MARKS[of] || MARKS.place}
    </svg>
  );
}

/* The ask, the line to write on, and — only where it earns its place — one sentence of
   help underneath. The answers line up under the question rather than under the mark, so
   the marks read as a margin and not as bullets. */
export default function MarkedQuestion({ mark, ask, hint, children }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <QuestionMark of={mark} />
        <span className="text-[14px] font-bold tracking-[-0.01em] text-[#141210]">{ask}</span>
      </div>
      <div className="pl-[25px]">{children}</div>
      {hint && <p className={`${hintClass} pl-[25px]`}>{hint}</p>}
    </div>
  );
}