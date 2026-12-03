import React from 'react';
import '@/components/climate/map/map-band-head.css';

/* ── WHY THIS PLATE IS ON THE RECORD ────────────────────────────────────────────────
   The map page showed a world with marks on it and never said what it was for. A reader
   arriving cold — or a cartoonist being shown it the night before a workshop — had to
   work out the argument from the legend.

   So the page says it, in three beats, in the record's own colours: the yellow plate, the
   red rule, the ink and the paper. Each beat is a claim the plate itself can be checked
   against, and none of them is a boast about reach.

   ── AND IT IS PRINTED, NOT WHISPERED ────────────────────────────────────────────
   The three beats were ten-pixel mono numerals over thirteen-pixel grey paragraphs, on a
   page whose top is a world held at ink. Read against the plate above, the argument for
   the plate was the quietest thing on it. The marks are set at reading size now, each
   claim in the record's display face, each reason in its reading voice, all three hung
   off the same ink rule — the shape the record uses when it means something.

   Kept as its own file because it is one thought, and because the numbers in the plate
   above it will change every week while this will not. */
const BEATS = [
  {
    mark: '01',
    line: 'A record nobody can find is a rumour.',
    body: 'Every published entry that names a place stands on this plate, so a reader sees the whole world the record is standing in rather than one newsroom’s corner of it.',
  },
  {
    mark: '02',
    line: 'Two observations, never one.',
    body: 'Where something happened is not where it was read. The plate holds both and joins neither, because a line drawn between them would be an invention dressed as a finding.',
  },
  {
    mark: '03',
    line: 'What is not here is counted, not guessed.',
    body: 'An entry with no place it can honestly be put is left off the plate and still counted in the record. Nothing is dropped onto a likely country to make the world look fuller.',
  },
];

export default function WhyThisPlate() {
  return (
    <section aria-labelledby="why-plate-title" className="record-map-why">
      <p className="record-map-bandhead-eyebrow">Why this plate is on the record</p>
      <h2 id="why-plate-title">
        A map is the one page where the record can be checked against the world.
      </h2>
      <div className="record-map-why-grid">
        {BEATS.map((beat) => (
          <div key={beat.mark} className="record-map-why-beat">
            <p className="record-map-why-mark">{beat.mark}</p>
            <p className="record-map-why-line">{beat.line}</p>
            <p className="record-map-why-body">{beat.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}