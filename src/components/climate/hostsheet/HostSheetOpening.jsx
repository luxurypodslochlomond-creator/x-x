import React from 'react';

// ── WHAT WE ARE, AND WHY ───────────────────────────────────────────────────────
// Brian, 4 December: "we need a what we are bri and why… if not clear to me how can be
// clear to anyone else… how do we give ourselves a chance of people getting involved
// without saying unicorn."
//
// He is right, and the fault was the sheet's: it described a thing in the third person and
// left the reason for it out entirely. So this is written in our own voice — we, not the
// record — and it says the plain reason in plain words. No adjectives that would embarrass
// anybody reading it, no claim that the thing is revolutionary, and nothing that sounds
// like a pitch. A person should be able to read this screen and know what we are, why we
// made it, and whether they want to be part of it.

const reading = { fontFamily: 'var(--font-reading)' };

export default function HostSheetOpening() {
  return (
    <section aria-labelledby="hostsheet-what" className="hostsheet-opening">
      <p className="hostsheet-kicker">For a host</p>
      <h2 id="hostsheet-what">What we are, and why</h2>
      <p style={reading} className="hostsheet-lead">
        We keep a public record of the climate. Solutions that are working where they are, and
        crises that need saying out loud, each one dated, sourced and signed by the person who
        put it there.
      </p>
      <p style={reading}>
        We made it because the work of fixing this is already happening, in thousands of places,
        and most of it is never written down where anyone else can find it. And because a claim
        about the climate should be kept next to the thing that backs it, in a place where any
        reader can check it instead of taking somebody&rsquo;s word for it.
      </p>
      <p style={reading}>
        That is the whole of it. We are not a campaign, not a news service, and not a company
        selling something. We are a small community interest company in Scotland, and this is
        the thing we have chosen to spend our time on.
      </p>

      <dl className="hostsheet-facts">
        <div>
          <dt>Kept by</dt>
          <dd>Named custodians, not an algorithm. Every entry is read by a person before it stands.</dd>
        </div>
        <div>
          <dt>Cost to a reader</dt>
          <dd>Nothing. No account, no paywall, no advertising, and no way to pay for a better position.</dd>
        </div>
        <div>
          <dt>Run by</dt>
          <dd>UF51 CIC, a community interest company in Scotland.</dd>
        </div>
        <div>
          <dt>Paid for by</dt>
          <dd>One host, carrying the cost of it being kept. That is what we are asking for.</dd>
        </div>
      </dl>
    </section>
  );
}