import React from 'react';

// ── ONE SENTENCE, AND THE WORK UNDER IT ────────────────────────────────────────
// Brian, 3 December: "can you have a look at the room bro and make it simpler … anyone
// coming in as a keeper should be blown away with our simplicity."
//
// The top of this room carried five things before the first decision: who you are, a
// refresh, the count said as a sentence, the count said again as a status, who else holds
// the keys, and a button to invite somebody — which is a job that already lives behind the
// People door. A person arriving to do one thing had to read the whole desk first.
//
// So: one line saying who you are, one sentence saying what is waiting, and a refresh that
// stays quiet until it is needed. The keys and the invitations are on the door they belong
// to. Nothing else has moved — every figure the room knew, it still knows.
export default function RoomOverview({ who, headline, total, counted, failed, onRefresh }) {
  // What the number means, said in the markup so the colour can follow it: waiting carries
  // the record's signal red, a clear room stays quiet, and a count that failed is neither.
  const state = failed ? 'failed' : !counted ? 'counting' : total === 0 ? 'clear' : 'waiting';

  return (
    <div className="room-overview">
      <div className="flex items-baseline justify-between gap-3">
        <p
          className="room-identity text-[10.5px] uppercase leading-none tracking-[0.16em] text-record-muted"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {who.isKeeper ? 'Custodian' : 'Witness'}
          {who.name ? ` · ${who.name}` : ''}
        </p>
        <button
          type="button"
          onClick={onRefresh}
          aria-label="Ask the record again"
          className="room-refresh min-h-[32px] text-[11px] uppercase tracking-[0.12em] text-record-muted transition-colors active:text-record-red"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Refresh
        </button>
      </div>

      <h1 data-state={state} className="room-title mt-3 text-[26px] leading-[1.22] text-record-ink">
        {headline}
      </h1>
    </div>
  );
}