import React from 'react';
import { Link } from 'react-router-dom';
import '@/components/climate/map/map-band-head.css';

/* ── WHY THIS PLATE IS ON THE RECORD ────────────────────────────────────────────────
   The map page showed a world with marks on it and never said what it was for. A reader
   arriving cold had to work out the argument from the legend. So the page says it, in
   three beats, in the record's own colours.

   ── A LECTURE IS A THING THAT HAPPENS TO SOMEBODY ───────────────────────────────
   Brian, 27 December: "it feels a bit lecture like to me in places bro… needs to be
   radical activism bro". He was right, and the fault was not the length. Three
   declarative sentences in a row — this is so, this is so, this is so — put a reader in a
   seat with their hands in their lap. A record that argues for the world and then hands
   out conclusions has stopped being a tool and become a pamphlet.

   So each beat still makes its claim, and every beat now ends where the reader's hand can
   go: open a mark and the origin is on the entry itself; the two observations are held
   apart on purpose and the plate says so; an entry with no place is counted, and anyone
   can say where one is. The band closes on the two things a reader can actually take —
   the open door for a new entry, and the whole record, seals included, with no ranking
   and nothing for sale. That is the radical part, and it is not a slogan: it is that
   nothing on this page has to be believed, because every mark opens the thing it claims.

   ── THE NUMBERS ARE MARKS ───────────────────────────────────────────────────────
   It was numbered 01, 02, 03 — a lecture's slides — over three grey paragraphs. Each
   number is a drawn mark now, in the same ink, ring, dot and tally the plate above uses:
   a world with one place lit on it; two places held apart with the line broken between
   them; an empty ring beside a tally. Nothing here is decoration and nothing is fetched.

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
    body: 'Every published entry that names a place stands on this plate. Open a mark and the origin is printed on the entry itself — the body, the date, and the name of whoever signed it, or that nobody has.',
  },
  {
    mark: 'apart',
    line: 'Two observations, never one.',
    body: 'Where it happened and where it was read are held apart, and the plate refuses to join them. Media draws that line every day; a line between a crisis and a reader’s town is an invention wearing a finding’s clothes.',
  },
  {
    mark: 'counted',
    line: 'What is not here is counted, not guessed.',
    body: 'An entry with no place stays off the plate and stays in the count. Nothing is dropped onto a likely country to make the world look fuller. If you know where one is, say so.',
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
      <p className="record-map-why-closing">
        No ranking, nothing for sale. Every mark here opens the thing it claims, and the
        whole record can be taken and checked without asking us.
      </p>
      <div className="record-map-why-doors">
        <Link to="/ClimateAdding">Send an entry in</Link>
        <Link to="/ClimateTakeAway">Take the whole record</Link>
      </div>
    </section>
  );
}