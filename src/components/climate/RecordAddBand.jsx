import React from 'react';
import RecordAddPlate from '@/components/climate/RecordAddPlate';

// ── THE WAY IN, ASKED AT THE TOP ─────────────────────────────────────────────
// Janine, 30 November: "make more readily prominent how to add to the platform, crises and
// solutions." The plate was already a plate rather than small print, but it sat under the
// entries and below the pictures — a footnote to the record. A record that asks the world
// for its crises and its solutions has to ask at the top, in one line, before it shows
// anything else.
//
// ── AND IT DID NOT SHOW UP ON HER LAPTOP ──────────────────────────────────────
// Janine, 1 December: "The section asking to Add is good. The yellow lettering does not
// show up well enough on my laptop. Perhaps you can make that important section stand out
// more with strong background color."
//
// She was exactly right, and the cause was the palette rather than the type: the record's
// yellow is 255 212 71, which is a lovely mark on ink and almost nothing on warm paper. This
// band was setting that yellow on bone at eleven pixels, so on a laptop in daylight the one
// sentence asking the world for its crises was the faintest thing on the page.
//
// So the band is ink now — the same deep near-black the governance section wears — and the
// yellow sits on it where it belongs, at a size a reader can find without hunting. The four
// ways in are paper plates laid on the ink, each ruled in its own room's colour, so the
// section is unmistakably a different place on the page: the record asking, rather than the
// record reporting. Nothing about what it does has changed, and no door has moved.
export default function RecordAddBand({ onPick, onWire }) {
  return (
    <div className="record-add-band record-home-entry-toolbar block px-4 lg:px-10 py-5 lg:py-6 border-y border-record-ink">
      <p className="text-[12px] font-black font-mono uppercase tracking-[0.18em] text-record-signal">
        Add to the record
      </p>
      <p className="record-add-intro mt-1.5 text-[15px] leading-snug text-record-paper max-w-2xl">
        What is at risk, what works, or something people can join. Share what you know — no account needed.
      </p>
      <div className="mt-3">
        <RecordAddPlate onPick={onPick} onWire={onWire} tone="dark" />
      </div>
    </div>
  );
}