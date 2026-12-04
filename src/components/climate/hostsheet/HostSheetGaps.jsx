import React from 'react';
import { Link } from 'react-router-dom';

// ── THE GAPS, IN THE SAME SIZE AS THE REST ─────────────────────────────────────
// The section a host is most likely to be lied to about. It is not an apology and it is not
// a footnote: it is the reason the rest of the sheet can be believed. If a record will not
// name what it has not got, it is asking to be taken on faith — and being taken on faith is
// the one thing this was built to avoid.

const GAPS = [
  'The map is slow on a poor connection and is being rebuilt for phones rather than desks.',
  'Not every published entry carries the name of the person who signed it onto the record. Where a name is missing, the entry says so in plain words rather than showing a blank.',
  'Some entries rest on a single source. The entry says which, on its face, rather than rounding up to "verified".',
  'The music room holds masters given freely, and none of them is published yet: each waits for a person to hear it first.',
  'We are early. The record has been read, but it has not yet been tested by strangers sending things in at volume.',
];

export default function HostSheetGaps() {
  return (
    <section aria-labelledby="hostsheet-gaps" className="hostsheet-gaps">
      <p className="hostsheet-kicker">What is not here</p>
      <h2 id="hostsheet-gaps">The gaps, said out loud</h2>
      <ul className="hostsheet-list hostsheet-list-gaps">
        {GAPS.map((line) => <li key={line}>{line}</li>)}
      </ul>
      <p className="hostsheet-gaps-foot">
        <Link to="/ClimateForReview">The long version, for anyone checking us</Link>
      </p>
    </section>
  );
}