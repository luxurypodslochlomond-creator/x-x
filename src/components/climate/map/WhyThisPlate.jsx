import React from 'react';
import '@/components/climate/map/map-band-head.css';

/* ── WHY THIS PLATE IS ON THE RECORD ────────────────────────────────────────────────
   The map page showed a world with marks on it and never said what it was for. A reader
   arriving cold — or a cartoonist being shown it the night before a workshop — had to
   work out the argument from the legend.

   So the page says it, in three beats, in the record's own colours: the yellow plate, the
   red rule, the ink and the paper. Each beat is a claim the plate itself can be checked
   against, and none of them is a boast about reach.

   ── THREE NUMBERS BECAME THREE MARKS ────────────────────────────────────────────
   Brian, 27 December: "when read rest of page there's lots of copy and balance off and no
   coolasfuck custom marks / symbols bro". He was looking at this band and he was right
   twice over.

   It was numbered 01, 02, 03 — a lecture's slides, not the record's hand — and each number
   sat over twenty-five words of grey prose. Three paragraphs of similar weight stacked
   under a world is what "lots of copy, balance off" means: nothing in the band could be
   read at a glance, so all of it had to be read in full.

   Every number is a drawn mark now, in the same ink, ring, dot, dash and tally the plate
   above uses, and each mark carries its own claim without a caption: a world with one
   place lit on it; two places held apart with the line broken between them; an empty ring
   beside a tally. The claims are unchanged, the reasons are half the words, and the band
   can be read in a glance or in full.

   Kept as its own file because it is one thought, and because the numbers in the plate
   above it will change every week while this will not. */

/* The three marks, drawn here rather than fetched: a ring, two dots, a tally. Same inks
   the rest of the record draws with, so this band cannot drift away from the plate. */
const MARKS = {
  found: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.4" fill="none" stroke="rgb(var(--record-ink) / .28)" strokeWidth="1.2" />
      <circle cx="16.2" cy="7.8" r="2.9" fill="rgb(var(--record-red))" />
    </svg>
  ),
  apart: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="5.6" cy="12" r="2.7" fill="rgb(var(--record-red))" />
      <circle cx="18.4" cy="12" r="2.7" fill="rgb(var(--record-botanical))" />
      <path
        d="M9.7 12h1.5M12.8 12h1.5"
        stroke="rgb(var(--record-ink) / .5)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  ),
  counted: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="7.8" cy="12" r="5.1" fill="none" stroke="rgb(var(--record-ink) / .45)" strokeWidth="1.2" strokeDasharray="2 1.8" />
      <path
        d="M15.8 8.6v6.8M18.4 8.6v6.8M21 8.6v6.8"
        stroke="rgb(var(--record-ink) / .78)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  ),
};

const BEATS = [
  {
    mark: 'found',
    line: 'A record nobody can find is a rumour.',
    body: 'Every published entry that names a place stands on this plate — the whole world the record is standing in, not one newsroom’s corner of it.',
  },
  {
    mark: 'apart',
    line: 'Two observations, never one.',
    body: 'Where it happened is not where it was read. Both are held; neither is joined, because a line between them would be an invention.',
  },
  {
    mark: 'counted',
    line: 'What is not here is counted, not guessed.',
    body: 'An entry with no place stays off the plate and stays counted. Nothing is dropped onto a likely country to make the world look fuller.',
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
            <p className="record-map-why-mark">{MARKS[beat.mark]}</p>
            <p className="record-map-why-line">{beat.line}</p>
            <p className="record-map-why-body">{beat.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}