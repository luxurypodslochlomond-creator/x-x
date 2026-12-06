import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import CopyLine from '@/components/climate/CopyLine';
import useKeeper from '@/components/climate/useKeeper';
import { NOTE_TO_JANINE, ORIGIN_URL, REQUEST_FULL, REQUEST_PARAGRAPHS } from '@/components/climate/reef/requestText';
import '@/components/climate/reef/reef-page.css';

// ── JANINE'S EXAMPLE, DONE IN ONE PLACE ────────────────────────────────────────
// Her email of 3 December was one link and five instructions: follow up, research the
// details, quote as appropriate, request permission for photographs, link the platform,
// state its purpose, share the mantra. This page is the whole of it, because a thread is
// where work goes missing and a page is not.
//
// The entry is read from the record when the page opens, so what she reads here is the
// entry itself and never a second copy of it that could drift.
const ASKS = [
  'Followed up and researched: the entry is built from the Foundation’s own words, not from memory.',
  'Quoted directly and sparingly, with the Foundation named as the origin and their page linked.',
  'Permission for a photograph asked for, and the credit line with it.',
  'The request links the platform, states its purpose, and carries the mantra.',
];

const STILL_OPEN = [
  ['Their own photographs', 'Asked for, not given. A freely licensed photograph, credited to the hand that made it, stands on the entry until they say yes to one of theirs.'],
  ['A second origin', 'The entry says “one origin” out loud until an independent source is actually named.'],
  ['A name on it', 'A custodian signs the entry. A machine has no name to sign with, so it waits.'],
  ['Her two decisions', 'Whether this is the entry she wants, and whether cartoons should be lodged against a crisis like this one.'],
];

export default function ClimateReef() {
  const [entry, setEntry] = useState(null);
  // Who may read the note to her: a custodian of the record, or whoever keeps it. Asked of the
  // record itself, so a keeper who is not an administrator of the building still opens it.
  const isKeeper = useKeeper();
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    base44.auth.me().then((u) => setIsAdmin(u?.role === 'admin')).catch(() => {});
  }, []);
  const canReadNote = isKeeper || isAdmin;

  useEffect(() => {
    let live = true;
    base44.entities.ClimateSolution
      .filter({ source_url: ORIGIN_URL }, { sort: '-created_date', limit: 1 })
      .then(({ items }) => { if (live) setEntry(items[0] || null); })
      .catch(() => { if (live) setEntry(null); });
    return () => { live = false; };
  }, []);

  return (
    <ClimateRecordShell
      painted
      className="reef-page"
      eyebrow="Janine’s example · 3 December"
      marker="The Great Barrier Reef"
      title="What she asked for, done in one place."
      statement="The entry, the request to them, and the note back to her. Copy any of it straight from here."
      returnTo="/ClimateWire"
      returnLabel="The wire"
      footer="The picture on the entry is a freely licensed photograph, credited to its photographer. The Foundation’s own photographs are still asked for."
    >
      <section className="reef-section" style={{ borderTop: 0, paddingTop: 0, marginTop: 0 }}>
        <p className="reef-page-heading">The entry, as the record holds it</p>
        {entry ? (
          <div className="reef-entry">
            <p className="reef-entry-title">{entry.title}</p>
            <p className="reef-lede" style={{ marginTop: '.4rem' }}>{entry.summary}</p>
            <p className="reef-origin" style={{ marginTop: '.5rem' }}>{entry.source_name} · one origin</p>
            <Link to={`/ClimateDetail/climate_crisis/${entry.id}`} className="mt-2 inline-block text-[11px] font-black font-mono uppercase tracking-wide underline decoration-2 underline-offset-4">
              Open the entry
            </Link>
          </div>
        ) : (
          <p className="reef-lede">Reading the entry…</p>
        )}
      </section>

      <section className="reef-section">
        <p className="reef-page-heading">What her email asked for</p>
        <ul className="reef-open">
          {ASKS.map((ask) => <li key={ask}>{ask}</li>)}
        </ul>
      </section>

      <section className="reef-section">
        <p className="reef-page-heading">The request to the Foundation</p>
        <p className="reef-lede" style={{ marginBottom: '.8rem' }}>
          Send it to <b>info@barrierreef.org</b>, their general enquiries address, printed on their
          own contact page. Add your name and role at the foot before it goes.
        </p>
        <div className="reef-letter">{REQUEST_PARAGRAPHS.join('\n\n')}</div>
        <div className="mt-3 flex flex-wrap gap-2">
          <CopyLine text={REQUEST_FULL} label="Copy the whole letter" />
        </div>
      </section>

      {/* ── A NOTE TO A PERSON IS NOT A PAGE FOR THE WORLD ─────────────────────────
          Brian, 3 December: "you sure not causing headaches here by putting info in public about
          emails we are sending?" He was right to stop me. The draft request to the Foundation
          stays open on this sheet, because Janine was sent the sheet to read it before it goes.
          The note back to her is a letter between two people, so it prints only for a custodian
          of the record; everybody else is told plainly why it is not here. */}
      <section className="reef-section">
        <p className="reef-page-heading">The note back to Janine</p>
        {canReadNote ? (
          <>
            <div className="reef-letter">{NOTE_TO_JANINE}</div>
            <div className="mt-3">
              <CopyLine text={NOTE_TO_JANINE} label="Copy the note" />
            </div>
          </>
        ) : (
          <p className="reef-lede">
            A letter to a person, so it is not printed on an open page. It goes to her by email,
            and a custodian of the record can read and copy it here.
          </p>
        )}
      </section>

      <section className="reef-section">
        <p className="reef-page-heading">What is still open</p>
        <ul className="reef-open">
          {STILL_OPEN.map(([what, why]) => <li key={what}><b>{what}.</b> {why}</li>)}
        </ul>
      </section>

      <section className="reef-section">
        <p className="reef-page-heading">Their page</p>
        <a href={ORIGIN_URL} target="_blank" rel="noopener noreferrer" className="text-[12px] font-mono break-all underline decoration-2 underline-offset-4">
          {ORIGIN_URL}
        </a>
      </section>
    </ClimateRecordShell>
  );
}