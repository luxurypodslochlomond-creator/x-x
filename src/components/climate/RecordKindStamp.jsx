import React from 'react';
import stampFor from '@/components/climate/kindStamp';

// ── ONE WORD, ONE SHAPE, IN ALL THREE ROOMS ───────────────────────────────────
// Brian, 26 November: "now have colours bro need to put them on solutions etc on record page
// … looks all disjointed". He was looking at three different ways of saying the same thing:
// a solid green block on a solution, a solid red block on a crisis, and a small brown label
// on an action. Three shapes for one vocabulary reads as three vocabularies, and a reader
// has to learn the page instead of the record.
//
// So the record has one stamp, drawn once here and used everywhere a kind is named: the word
// in the kind's own ink, in the record's face, bold, upper case, tracked, underscored. The
// colour mass stays in the card's rule and the entry's bar, where it does structural work.
//
// The word and the ink now come from the one vocabulary in kindStamp.js, which the Wire's
// stamp reads too — so a crisis is printed with the same word in the same red whether it is
// met in a list, on a plate, on its own page or on the Wire.
export default function RecordKindStamp({ kind, className = '' }) {
  const { word, tone } = stampFor(kind);
  return (
    <span
      className={`inline-block border-b-2 border-current pb-0.5 font-heading text-[11px] font-extrabold uppercase leading-none tracking-[0.16em] ${tone} ${className}`.trim()}
    >
      {word}
    </span>
  );
}