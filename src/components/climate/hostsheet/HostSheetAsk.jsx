import React from 'react';
import { Link } from 'react-router-dom';

// ── THE ASK, IN THE OPEN, BEFORE ANYONE HAS TO GUESS AT IT ─────────────────────
// A host should never have to work out what they are being asked for. So it is stated
// plainly: what a host carries, what a host is not asked to give up, and where the figure
// actually lives. No number is invented here — the running cost is set out on the support
// page and every payment that moves is printed on the ledger, because a figure typed into
// a pitch is worth less than a figure anyone can go and read.

const reading = { fontFamily: 'var(--font-reading)' };

export default function HostSheetAsk() {
  return (
    <section aria-labelledby="hostsheet-ask" className="hostsheet-ask">
      <p className="hostsheet-kicker">The ask</p>
      <h2 id="hostsheet-ask">What a host carries</h2>
      <p style={reading}>
        The record's running costs: keeping it online, and a modest living for the two people who
        keep it. That is the whole of it.
      </p>
      <ul className="hostsheet-list">
        <li>The figure is set out in the open on the support page, not negotiated in private.</li>
        <li>Every payment that moves is printed on the ledger, with the fee taken on the way.</li>
        <li>Nothing is sold from the record, and a host's name buys no influence over what stands on it.</li>
      </ul>
      <p className="hostsheet-ask-free">
        Nothing is charged to a reader, to a contributor, or to a host for being part of it.
        There is no fee to join the record and no tier to buy.
      </p>
      <p className="hostsheet-ask-note">
        A host is not asked to take editorial control, and cannot be given it. The record is checked by
        its own custodians; a host carries the cost of it being kept.
      </p>
      <p className="hostsheet-doors">
        <Link to="/ClimateSupport">What it costs, in full</Link>
        <Link to="/ClimateLedger">Every payment, printed</Link>
      </p>
    </section>
  );
}