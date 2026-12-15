import React from 'react';
import { RR } from './roadrunnerBrand';
import { LoadMark } from './RoadrunnerMarks';
import './roadrunner-working.css';

// ── WHAT THE BOOK LOOKS LIKE WHILE IT IS THINKING ─────────────────────────────
// One plate, used by every door that has to wait on the machine: the reading of a pile,
// the clerk, a single paper being asked a question. It is the same lit sign language as
// the buttons and the masthead, so waiting is part of the book rather than a blank space
// where the book stopped.
//
// The line and the note arrive already translated from the caller, because the callers
// are the ones that know the count ("all 5 papers"), and a second translation pass in
// here would only be a second place for the words to drift.
export default function RoadrunnerWorking({ line, note, mark: Mark = LoadMark }) {
  return (
    <div className="rr-working" role="status" aria-live="polite">
      <span className="rr-working-lamp">
        <Mark size={14} tone={RR.neon} />
      </span>
      <span className="rr-working-copy">
        <span className="rr-working-line">{line}</span>
        {note ? <span className="rr-working-note">{note}</span> : null}
      </span>
    </div>
  );
}