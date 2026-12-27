import React from 'react';
import MapSignalMark from '@/components/climate/MapSignalMark';

/* ── THE LINE THAT STOOD IN FOR A LEGEND ───────────────────────────────────────────
   Brian, 27 December: "this paragraph choose a mark below — the map is above and
   paragraphs don't work for me on mobile bro".

   Both halves were true. The sentence began "Choose a mark or a place below" while the
   plate it was talking about stood directly above it on a phone, so the first word was
   wrong; and the rest of it was sixty words of prose explaining four marks, in the one
   place on the page a reader looks for a key. Prose is how a manual explains a legend.
   A legend explains itself with the marks.

   So the four facts are four marks now — the ring, the page, the lamp — each beside the
   three or four words that say what it means, and one short line above them for the only
   thing a reader has to do. Same facts, nothing dropped, a third of the height, and it can
   be read at a glance on a phone at a bus stop.

   The marks are the plate's own: the ring is the ring the plate draws around a mark that
   holds several entries, the page is the drawing's own mark, and the lamp is the light the
   plate puts on a place that opened the record. Nothing here is a new symbol. */

function RingMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="record-map-symbol" focusable="false">
      <circle cx="10" cy="10" r="7.6" fill="none" stroke="rgb(var(--record-ink) / .55)" strokeWidth="1.3" />
      <circle cx="10" cy="10" r="3.4" fill="none" stroke="rgb(var(--record-ink) / .55)" strokeWidth="1.1" />
    </svg>
  );
}

function LampMark() {
  return (
    <svg aria-hidden="true" data-kind="reader" viewBox="0 0 20 20" className="record-map-symbol record-map-symbol--lamp" focusable="false">
      <circle cx="10" cy="10" r="8.4" fill="none" stroke="rgb(var(--record-signal) / .7)" strokeWidth="1.3" />
      <circle cx="10" cy="10" r="4.2" fill="rgb(var(--record-map-reader))" />
    </svg>
  );
}

export default function MapHelpMarks() {
  return (
    <div className="record-map-help-marks">
      <p className="record-map-help-act">Tap a mark. Its entry opens here.</p>
      <ul className="record-map-legend">
        <li>
          <RingMark />
          <span>A ring: several entries share one approximate place</span>
        </li>
        <li>
          <MapSignalMark kind="cartoon" />
          <span>A page: a drawing, stood where it was made</span>
        </li>
        <li>
          <LampMark />
          <span>A lamp: a place that opened the record</span>
        </li>
      </ul>
    </div>
  );
}