import React from 'react';
import { Link } from 'react-router-dom';

// ── ONE STEP, AND IT IS US ────────────────────────────────────────────────────
// Not a form, not an application, not a deck. A host who has read this far has one question
// left, and the answer is that they are talking to the two people who actually keep the
// thing — so the last screen says that, and opens the two doors a conversation needs.

const reading = { fontFamily: 'var(--font-reading)' };

export default function HostSheetNext() {
  return (
    <section aria-labelledby="hostsheet-next" className="hostsheet-next">
      <p className="hostsheet-kicker">One step</p>
      <h2 id="hostsheet-next">Talk to us</h2>
      <p style={reading}>
        No application and no pitch. A conversation with the two of us who keep the record, and
        then whatever you decide. If the answer is no, the record stays up and stays free to
        read, and nothing about it changes.
      </p>
      <p className="hostsheet-doors">
        <Link to="/ClimateFounder">Who we are</Link>
        <Link to="/ClimateSupport">How support works</Link>
      </p>
    </section>
  );
}