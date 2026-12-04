import React from 'react';

// ── THE FIRST SCREEN, AND NOTHING ELSE ON IT ───────────────────────────────────
// A host decides in about a minute, and what they decide on is not a brochure: it is
// whether the thing in front of them is real. So the opening says what this is, who keeps
// it, and what it costs a reader, in three lines. No adjectives, no mission statement, and
// no ask yet — the ask comes after they know what they are looking at.

const reading = { fontFamily: 'var(--font-reading)' };

export default function HostSheetOpening() {
  return (
    <section aria-labelledby="hostsheet-what" className="hostsheet-opening">
      <p className="hostsheet-kicker">For a host · ninety seconds</p>
      <h2 id="hostsheet-what">What this is</h2>
      <p style={reading} className="hostsheet-lead">
        A public record of the climate. Solutions working where they are, and crises that need saying
        out loud, each one dated, sourced and signed by the person who put it there.
      </p>
      <dl className="hostsheet-facts">
        <div>
          <dt>Kept by</dt>
          <dd>Named custodians, not an algorithm. Every entry is read by a person before it stands.</dd>
        </div>
        <div>
          <dt>Cost to a reader</dt>
          <dd>Nothing. No account, no paywall, no advertising, and nothing can be paid into a better position.</dd>
        </div>
        <div>
          <dt>Run by</dt>
          <dd>UF51 CIC, a community interest company in Scotland.</dd>
        </div>
      </dl>

      {/* ── HER RULE, IN HER WORDS, BEFORE ANYBODY ASKS ABOUT MONEY ────────────────
          Janine, 4 December, on what the record may charge for: "No fees / All free."
          It is printed here because it is the first thing a host will want to know and
          the last thing they should have to take our word for. Quoted, not paraphrased. */}
      <figure className="hostsheet-rule">
        <blockquote>&ldquo;No fees / All free.&rdquo;</blockquote>
        <figcaption>
          Janine M. H. Selendy, on what the record may charge for. Nothing on it is paid for:
          not reading it, not adding to it, not keeping it.
        </figcaption>
      </figure>
    </section>
  );
}