import React from 'react';
import { hintClass } from '@/components/climate/submit/Field';

/* ── A QUESTION, AND NOTHING ELSE ────────────────────────────────────────────────
   Brian, 10 December, on the crisis sheet: "icons feel dated bro — or is it he who's
   dated haha."

   He is not the dated one. I had answered "it feels old" by drawing marks in the margin,
   which is a decoration on a form, not a change to the form. A small picture next to a
   label is still a label; a row of them is still a form with clip art down the side.

   So there is no mark. There is a question in the record's own voice, at a size a person
   can read without leaning in, and the line to answer it on. The only drawn mark left on
   this sheet is the camera plate, because that one is not decoration: it is the thing you
   press to point the phone at the world. */
export default function Ask({ ask, hint, children, className = '' }) {
  return (
    <div className={className}>
      <p className="text-[15px] font-bold tracking-[-0.01em] leading-snug text-[#141210]">{ask}</p>
      {children}
      {hint && <p className={hintClass}>{hint}</p>}
    </div>
  );
}