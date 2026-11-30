import React from 'react';
import RecordAddPlate from '@/components/climate/RecordAddPlate';

// ── THE WAY IN, ASKED AT THE TOP ─────────────────────────────────────────────
// Janine, 30 November: "make more readily prominent how to add to the platform, crises and
// solutions." The plate was already a plate rather than small print, but it sat under the
// entries and below the pictures — a footnote to the record. A record that asks the world
// for its crises and its solutions has to ask at the top, in one line, before it shows
// anything else. So the band moved up under the four rooms, and it now says what it is for
// before it offers the four ways in. Nothing about the plate itself has changed.
export default function RecordAddBand({ onPick }) {
  return (
    <div className="record-home-entry-toolbar block px-4 lg:px-10 py-5 lg:py-6 bg-record-bone border-y border-[#1a1612]/15">
      <p className="text-[11px] font-black font-mono uppercase tracking-[0.18em] text-record-signal">
        Add to the record
      </p>
      <p className="mt-1.5 text-[15px] leading-snug text-record-ink max-w-2xl">
        Anyone can add a crisis or a solution — free, no account. Every entry carries a link
        to its source, so a reader can check it.
      </p>
      <div className="mt-3">
        <RecordAddPlate onPick={onPick} />
      </div>
      <p className="mt-2 text-[11.5px] font-mono leading-relaxed text-[#5a5246]">
        Got a link or an email to share? Add it above and we’ll help fill in the details.
      </p>
    </div>
  );
}