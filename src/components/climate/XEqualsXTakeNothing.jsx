import React from 'react';
import { Link } from 'react-router-dom';

// ── THE PLEDGE, INSTEAD OF THE MATHS ───────────────────────────────────────────
// Brian, 27 December, tired and honest about it: "what is the toll on x=x… can't we make
// contractual and tribal and not maths and bullshit but credible… it didn't sound right or
// believable… no pure love intention zero ego and to help us collectively."
//
// He was right, and the reason is worth keeping. The band here used to be a plot: set the
// toll, set the passes, watch 65.61 of a hundred be left. Every word of it was true, and it
// asked a reader to follow arithmetic to arrive at a moral they had already agreed with
// before they started. A promise does not need a worked example — it needs terms, and
// somebody's name behind them. Nobody has ever been held to a curve.
//
// So the maths is gone from the page — the workings are still in the code, unmounted, for a
// day somebody actually wants to see them — and what stands here is the thing the maths was
// only ever pointing at: three refusals, in writing, and one line on why anybody bothers.
//
// The section keeps its old id, because the address is in links already sent.
const PLEDGE = [
  {
    title: 'Nothing is sold.',
    plain: 'No advertising, no sponsored entry, no paid place at the front. No money buys a line on the record, and nothing here is ranked for money.',
  },
  {
    title: 'Nobody is ranked.',
    plain: 'No scores, no league table, no competition in suffering. A crisis is not a leaderboard and a solution is not a product.',
  },
  {
    title: 'The work stays with the hand that made it.',
    plain: 'Every drawing, photograph and word is credited to the person who made it, and never lifted to decorate a page.',
  },
];

export default function XEqualsXTakeNothing() {
  return (
    <section id="move-the-toll" className="covenant-rules" aria-labelledby="toll-heading">
      <p className="covenant-kicker">The pledge</p>
      <h2 id="toll-heading">We take nothing from it.</h2>
      <p className="covenant-rules-lead">
        Three things this place will never do, written down so you can hold us to them.
      </p>
      <ol className="covenant-rule-list">
        {PLEDGE.map(({ title, plain }, index) => (
          <li key={title}>
            <span className="covenant-rule-number" aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p>{plain}</p></div>
          </li>
        ))}
      </ol>
      <p className="covenant-collective-call">
        <strong>Why any of it.</strong> The earth is not ours, and neither is the record of it.
        It is held for the people already doing the work and the people coming after us — for
        love of the thing itself, with nothing taken out of it on the way through. No ego in it.
        That is the whole of x = x.
      </p>
      <p className="covenant-proof-limit">
        Kept by named people you can go and look at, and written down in full in the{' '}
        <Link to="/ExtractionProofCovenant">commitments and their limits →</Link>{' '}
        <Link to="/ClimateRoll">Who checks this record →</Link>
      </p>
    </section>
  );
}