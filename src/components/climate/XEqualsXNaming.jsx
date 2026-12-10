import React from 'react';

// ── THREE WORDS, THREE JOBS ───────────────────────────────────────────────────
// Brian, 10 December: "the commons is for all of us and the name of us as well as x = x
// ... can put things on the record ... on the record feels right bri, trying to make it
// easy for my brain to use."
//
// He had found the real fault, and it was not a styling one. One word was doing two jobs:
// The Commons was the sign on the door AND the name of the people, so neither meaning
// could ever settle. A place called by the same word as the crowd standing in it will
// always feel slightly wrong, however well it is drawn.
//
// So each of the three words is given one job, and each one is a word that already exists
// in English and already means this:
//   The Record   the thing you put things on. On the record: dated, sourced, signed.
//   The Commons  us. Everyone it belongs to, which is everyone.
//   x = x        the law it is kept by, so the first cannot be sold out from under the second.
//
// This section exists because the page explained the mark beautifully and never once said
// which word meant what. A reader can hold three words. Nobody can hold a vocabulary.
export default function XEqualsXNaming() {
  return (
    <section id="three-words" className="covenant-identity" aria-labelledby="three-words-heading">
      <div className="covenant-section-head">
        <h2 id="three-words-heading">Three words, three jobs.</h2>
      </div>
      <div className="covenant-section-body">
        <p>
          <strong>The Record</strong> is the thing. What happened, when, who says so, and who signed it.
          If it is on the record, it cannot be quietly taken back.
        </p>
        <p>
          <strong>The Commons</strong> is us. Everyone it belongs to, which is everyone. Nobody&rsquo;s
          property and nobody&rsquo;s product.
        </p>
        <p>
          <strong>x = x</strong> is the law it is kept by. No one above anyone. Not the founder, not a
          funder, not the machine.
        </p>
        <p className="covenant-identity-strong">
          <strong>You put things on the record. You are the Commons.</strong> The mark is what stops the
          first from being sold out from under the second.
        </p>
      </div>
    </section>
  );
}