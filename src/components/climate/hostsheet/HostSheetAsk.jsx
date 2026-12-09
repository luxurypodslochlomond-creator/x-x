import React from 'react';
import { Link } from 'react-router-dom';

// ── THE ASK, AND IT IS A REAL ONE ─────────────────────────────────────────────
// Brian, 4 December: "it will cost a host bro that's what Janine looking for from founders."
//
// So there is no pretending otherwise on this screen. Keeping the record online costs money
// every month, and paying the people who keep it costs money every month, and neither of
// those is covered by anything else. We are not funded by advertising, by selling what is
// on the record, or by charging anyone to read it or add to it. We are asking one host to
// carry that cost.
//
// What is not for sale is said in the same breath, because a host who is being asked for
// money deserves to know exactly what the money does not buy.

const reading = { fontFamily: 'var(--font-reading)' };

export default function HostSheetAsk() {
  return (
    <section aria-labelledby="hostsheet-ask" className="hostsheet-ask">
      <p className="hostsheet-kicker">What we are asking for</p>
      <h2 id="hostsheet-ask">It costs money to keep, and we are asking a host to carry it</h2>
      <p style={reading}>
        Two things cost money every month: keeping the record online, and paying the two people
        who keep it. Nothing else covers them. We take no advertising, we sell nothing from it,
        and nobody is charged to read it or to add to it.
      </p>
      <ul className="hostsheet-list">
        <li>The figure is set out in the open on the support page. It is not negotiated in private.</li>
        <li>Every payment that moves is printed on the ledger, with the fee taken on the way.</li>
        <li>We are asking one host rather than thousands of readers, because that is the honest shape of the cost.</li>
      </ul>
      {/* ── THREE WORDS, SO NOBODY HAS TO ASK WHAT THEY MEAN ─────────────────────
          The founder could not tell these apart, and he built the thing. A host reading the
          same page will not work it out either, and will not ask — it will simply decide the
          record is vague. So the three words are set down once, here, each with the one job
          it does. Nothing else on the page needs to explain them. */}
      <dl className="hostsheet-ask-note">
        <dt><strong>Host</strong> — the institution that carries the record.</dt>
        <dd>The cost, the workspace, the people. That is what we are asking for.</dd>
        <dt><strong>Custodian</strong> — the person who signs an entry onto it.</dt>
        <dd>Named on every entry, and answerable for it. They hold the record; they do not own it.</dd>
        <dt><strong>Checker</strong> — the person who reads the source and says what they saw.</dt>
        <dd>
          A checker checks the link, never the event. No vote, no veto, no say in what is true.
          The students a host brings in would do this work, and nothing else.
        </dd>
      </dl>
      <p className="hostsheet-ask-note">
        What the money does not buy: any say over what stands on the record. A host carries the cost
        of the record being kept, and that is the whole of the arrangement.
      </p>
      <p className="hostsheet-doors">
        <Link to="/ClimateSupport">What it costs, in full</Link>
        <Link to="/ClimateLedger">Every payment, printed</Link>
      </p>
    </section>
  );
}