import React from 'react';
import { Link } from 'react-router-dom';

// ── ONE STEP, AND IT IS A CONVERSATION ────────────────────────────────────────
// A host who has read this far has one question left — who do I actually speak to — and the
// answer must not be a form. So the last screen names the person and opens the two doors a
// conversation needs: the founder's own page, and the page that says where money goes.

const reading = { fontFamily: 'var(--font-reading)' };

export default function HostSheetNext() {
  return (
    <section aria-labelledby="hostsheet-next" className="hostsheet-next">
      <p className="hostsheet-kicker">One step</p>
      <h2 id="hostsheet-next">Speak to the person who keeps it</h2>
      <p style={reading}>
        No application, no deck and no form. A conversation with the founder, and then whatever
        you decide. If the answer is no, the record stays free and stays up, and nothing about
        that changes.
      </p>
      <p className="hostsheet-doors">
        <Link to="/ClimateFounder">Who is behind it</Link>
        <Link to="/ClimateSupport">How support works</Link>
      </p>
    </section>
  );
}