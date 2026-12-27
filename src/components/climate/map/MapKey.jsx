import React from 'react';
import MapSignalMark from '@/components/climate/MapSignalMark';

const KINDS = [
  ['crisis', 'Crises'],
  ['solution', 'Solutions'],
  ['action', 'Actions'],
  ['wire', 'Wire'],
  ['cartoon', 'Cartoons'],
];

/* ── TWO BUTTONS WERE WEARING THE SAME RED DOT ───────────────────────────────────
   Brian, 10 December: "why maps hard to uderstand in places bro". Here is a place, and it
   is not a small one. The key had a "Crises" filter drawn as a solid red dot, and eight
   buttons later a "Where the harm is counted" filter drawn with the very same mark — so
   the legend taught a reader that this dot means a crisis and then used it to mean a
   number somebody else counted. The record's own rule is that a mark never means two
   things at once, and the key was breaking it in the row where a reader learns the marks.
   A counted figure now wears a ring with nothing solid in the middle: a figure is a
   measurement, not a thing that happened. */
function CountMark() {
  return (
    <svg aria-hidden="true" data-kind="crisis" viewBox="0 0 20 20" className="record-map-symbol" focusable="false">
      {/* A ring and a pip, drawn in paper rather than in the crisis red: the tile beneath it
          floods red when it is chosen, and a red ring on a red tile is no mark at all. Paper
          reads on the black key at rest and on its own red when pressed, so the counted
          figure stays a counted figure in both states. */}
      <circle cx="10" cy="10" r="7.2" fill="none" stroke="rgb(var(--record-paper))" strokeWidth="2" />
      <circle cx="10" cy="10" r="1.6" fill="rgb(var(--record-paper))" />
    </svg>
  );
}

/* A lit place is not a sixth kind of entry, so it does not take a sixth categorical
   colour: it takes the lamp — a warm core inside the record's amber halo — the same
   light the plate already draws on every place the record has been read. */
function LampMark() {
  return (
    <svg aria-hidden="true" data-kind="reader" viewBox="0 0 20 20" className="record-map-symbol record-map-symbol--lamp" focusable="false">
      <circle cx="10" cy="10" r="8.6" fill="none" stroke="rgb(var(--record-signal) / .6)" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="4.6" fill="var(--map-signal, rgb(var(--record-map-reader)))" />
      <circle cx="10" cy="10" r="9.4" fill="none" stroke="rgb(var(--record-ink) / .4)" strokeWidth="0.8" />
    </svg>
  );
}

/* The tile for the whole plate. The plate is not a sixth kind of entry — it is every kind
   at once — so it takes no sixth pigment and no fifth shape: four marks together, which is
   the same crowd the record already uses when it means many hands. */
function AllMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="record-map-symbol" focusable="false">
      {/* Paper dots with an ink edge, so the crowd still reads when the tile beneath it is
          flooded to paper — the one ground where a paper mark would otherwise vanish. */}
      <circle cx="6.4" cy="6.4" r="2.1" fill="rgb(var(--record-paper))" stroke="rgb(var(--record-ink))" strokeWidth="0.8" />
      <circle cx="13.6" cy="6.4" r="2.1" fill="rgb(var(--record-paper))" stroke="rgb(var(--record-ink))" strokeWidth="0.8" />
      <circle cx="6.4" cy="13.6" r="2.1" fill="rgb(var(--record-paper))" stroke="rgb(var(--record-ink))" strokeWidth="0.8" />
      <circle cx="13.6" cy="13.6" r="2.1" fill="rgb(var(--record-paper))" stroke="rgb(var(--record-ink))" strokeWidth="0.8" />
    </svg>
  );
}

/* ── THE KEY IS A LEGEND, NOT A TOOLBAR ─────────────────────────────────────────
   Each mark used to carry a tally beside its name — Crises 3, Solutions 4 — which turned
   one line of legend into a row of counters, and made the plate underneath look like a
   dashboard with a map in it. The counts are still here: the sentence says how much of
   the record has a place, and pressing a mark opens that place's own line. A legend only
   has to say what the marks mean. */
export default function MapKey({ mode, onMode, only, onOnly, counts, placed, total, lights, loading, isError, newestArrival, harmCountries }) {
  const showing = counts.crisis + counts.solution + counts.action + counts.wire + counts.cartoon;
  const sentence = mode === 'harm'
    ? `${harmCountries} ${harmCountries === 1 ? 'country' : 'countries'} where the founder’s page counts a figure`
    : isError
    ? 'Entries could not be loaded'
    : loading
      ? 'Setting the entries…'
      : mode === 'readership'
        ? `${lights.length} ${lights.length === 1 ? 'place' : 'places'} where an entry was opened`
        : only
          ? `${placed} of ${showing} placed · ${only === 'cartoon' ? 'drawings' : only}`
          : showing < total
            ? `${placed} of ${total} entries placed`
            : `${placed} ${placed === 1 ? 'entry' : 'entries'} placed`;

  return (
    <div className="record-map-key">
      <p className="record-map-key-count">
        {sentence}
        {!loading && !isError && newestArrival && mode === 'entries' && (
          <span className="record-map-key-newest">Newest standing here arrived {newestArrival}.</span>
        )}
      </p>

      <div className="record-map-key-keys" role="group" aria-label="Choose what the plate shows">
        <button
          type="button"
          aria-pressed={mode === 'entries' && !only}
          aria-label="Every entry on the plate"
          title="Every entry on the plate"
          onClick={() => { onMode('entries'); onOnly(null); }}
          className="record-map-key-mode"
        >
          <AllMark />
          <span className="record-map-key-word">Entries</span>
        </button>
        {KINDS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            data-kind={key}
            aria-pressed={mode === 'entries' && only === key}
            aria-label={label}
            title={label}
            onClick={() => { onMode('entries'); onOnly(only === key ? null : key); }}
            className="record-map-key-kind"
          >
            <MapSignalMark kind={key} className="record-map-key-symbol" />
            <span className="record-map-key-word">{label}</span>
          </button>
        ))}
        <button
          type="button"
          data-kind="reader"
          aria-pressed={mode === 'readership'}
          aria-label="Where it was opened"
          title="Where it was opened"
          onClick={() => { onMode(mode === 'readership' ? 'entries' : 'readership'); onOnly(null); }}
          className="record-map-key-kind record-map-key-reader"
        >
          <LampMark />
          <span className="record-map-key-word">Where it was opened</span>
          {/* ── "READINGS" WAS THE LAST TAROT WORD ON THE RECORD ────────────────────
              Brian, 27 November: "in map etc 'readings' does that sound a bit tarot card to
              you bro?" It does. A reading is what a fortune-teller gives you; this is a count
              of times an entry was opened, and the plate says so plainly underneath. The
              stored value and the mode's own name are untouched — only the word a reader
              sees has changed. */}
          {/* ── AND "TIMES OPENED" STILL SOUNDED LIKE A SCOREBOARD ──────────────────
              Brian, 27 November, one line later: "sure times opened right bro sounds like
              counting and social media extraction". Right again, and it is the same fault
              one layer down: a heading built round a number reads as a metric, and a metric
              is what a platform takes off people. The subject of this layer was never the
              number — it is the place. So the place leads now, and the count follows it. */}
        </button>
        {/* ── THE THIRD READING, ON THE SAME PLATE ────────────────────────────────
            The founder's figures had a world of their own under this one, which made the
            map page two maps. They are a reading of the same world, so they are a choice
            in this key, in the founder's own red — and the sentence above says what they
            are, so nobody mistakes a counted figure for an entry the record wrote. */}
        <button
          type="button"
          data-kind="crisis"
          aria-pressed={mode === 'harm'}
          aria-label="Where the harm is counted"
          title="Where the harm is counted"
          onClick={() => { onMode(mode === 'harm' ? 'entries' : 'harm'); onOnly(null); }}
          className="record-map-key-kind record-map-key-reader"
        >
          <CountMark />
          <span className="record-map-key-word">Where the harm is counted</span>
        </button>
      </div>
    </div>
  );
}