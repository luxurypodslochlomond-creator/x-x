import React from 'react';

// ── WHAT A DISCOVERY IS ────────────────────────────────────────────────────────
// Brian, 3 December: "x = x what is scientific discovery, fuck the extractors bro, simple
// coolasfuck for all the right reasons — beyond any trauma or Putin or Xi or that wee prick
// in North Korea as well as monarchy."
//
// The page never said it. It argued about power, sources, seals and tools, and left the
// reader to work out for themselves what the record thinks a discovery actually is. That is
// the one thing a record of what is known has to be able to say in a sentence.
//
// The sentence is not new to the record, it is the record's own logic said plainly: a finding
// belongs to whoever can check it, and to nobody who can only buy it. Which is why the names
// he reached for are not printed here. A crown, a party, a border and a strongman are the
// same shape of claim — somebody asserting that a thing is true because they hold the power
// to say so — and naming one man would date a line that should still be true when he is gone.
// The record has no enemies list. It has a test, and the test does not care who is shouting.
//
// Then he said the rest of it on the same night: "should be defence of life and intelligence
// and the planet." Which is the third line below, and the reason the band exists at all. A
// record of the climate is not only about carbon — it is about what is alive, what can think,
// and the ground both of them stand on, and none of the three is anybody's property.
//
// One band, five sentences, on the record's yellow, because the page around it has just been
// through the evidence and needs one breath of plain speech before the tools arrive.
const LINES = [
  'It is not true because a crown says so, or a party, or a border, or a man who would like to own it.',
  'A finding has to withstand scrutiny of its evidence and methods. Where a test can be repeated, others must be able to try it. Repetition alone does not make a claim true.',
  'Intelligence is not a private asset either: not the machine’s, not the institute’s, and not the kind that lives in a forest, a whale or a child who has not been asked yet.',
];

export default function XEqualsXDiscovery() {
  return (
    <section id="discovery" className="covenant-discovery" aria-labelledby="discovery-heading">
      <div className="covenant-discovery-inner">
        <p className="covenant-kicker">In defence of life, intelligence and the planet</p>
        <h2 id="discovery-heading">Truth cannot be bought.</h2>
        <p className="covenant-discovery-lead">Buying a platform does not buy the right to decide what is true. Evidence still has to stand up. The work that carries it keeps its rights and credits.</p>
        <ol className="covenant-discovery-lines">
          {LINES.map((line, index) => (
            <li key={line}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <p>{line}</p>
            </li>
          ))}
        </ol>
        <p className="covenant-discovery-close">
          So this record puts the wall behind the work: the source named, the seal run in your own browser, the code
          in the open. Nothing here is settled by fear, by a wound, or by whoever is shouting loudest.
        </p>
      </div>
    </section>
  );
}