import React from 'react';
import XEqualsXMathsRows from '@/components/climate/XEqualsXMathsRows';
import '@/components/climate/x-equals-x-maths.css';

// ── IN OUR OWN VOICE, NOT A WEBSITE'S ───────────────────────────────────────────
// Brian, 9 December: "gift hand to hand, I'm sorry Bri, feels like website to me haha…
// make it sound like us and bring it all together, visually come in to fuck."
//
// He caught the tell. The last draft was well behaved: it opened on a pretty image, it
// used the word "entrusted", and it kept its hands clean. That is how a brochure talks.
// It is not how we talk, and a page arguing against being spoken at cannot afford to
// sound like the thing it is arguing against.
//
// So: short lines. Plain words. Somebody makes a thing and gives it away, and nobody in
// the story is a villain — that is the point, and it is said like that. The arithmetic
// then gets one dark plate of its own, because a page that never changes gear is a page
// nobody remembers, and this is the one moment the record stops talking and shows you
// the working.
//
// Every number is the same number. Nothing is softened. Only the voice is ours again.
export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <p className="covenant-maths-kicker">The arithmetic · why the mark is an equation</p>
        <h2 id="maths-heading">Nobody in this story is a villain.</h2>

        <p className="covenant-maths-lead">
          Somebody makes a thing. A song, a drawing, a cure, a warning. They put it out for
          nothing, because they want it used.
        </p>
        <p className="covenant-maths-prose">
          It reaches one person. That person passes it on, and something in the middle takes a
          small share to carry it. Fair enough — it did the carrying. Nobody argues with that.
        </p>
        <p className="covenant-maths-prose">
          But the next person passes on what’s left, and the share comes off that. Then off what’s
          left of that. Ten hands later there is almost nothing to pass on, and not one person in
          the chain stole a thing.
        </p>

        <div className="covenant-maths-plate">
          <p className="covenant-maths-plate-label">What that looks like written down</p>
          <div
            className="covenant-maths-equation"
            role="math"
            aria-label="For a fixed share f between zero and one, one minus f to the power n tends to zero as n tends to infinity"
          >
            <span translate="no">(1 − <em>f</em>)<sup>n</sup></span>
            <span aria-hidden="true">→</span>
            <span translate="no">0</span>
          </div>
          <p className="covenant-maths-condition">
            For <span translate="no">0 &lt; f &lt; 1</span>, as <span translate="no">n → ∞</span>.
          </p>
          <p className="covenant-maths-plate-say">
            <em>f</em> is the share taken each time it’s carried. <em>n</em> is how many times it’s
            carried. Same share of what’s left, again and again, and the thing goes to nothing.
          </p>
          <p className="covenant-maths-plate-foot">
            Same curve as a half-life. Same curve as compound interest with the sign turned round.
          </p>
        </div>

        <p className="covenant-maths-prose">
          This is school arithmetic. It isn’t clever and it isn’t new, and that’s the whole reason
          to trust it. It’s the sum almost every platform on earth is quietly hoping you never do.
        </p>

        <XEqualsXMathsRows />

        <p className="covenant-maths-turn">
          So there is exactly one setting that keeps a thing whole: take nothing. Not a small
          amount. Not a fair amount. Nothing.
        </p>
        <p className="covenant-maths-prose">
          That is all <span translate="no">x=x</span> is. Not that this record is good. That it
          takes no term from what people give each other. No ads. No paid placement. No ranking
          for money. Sources named, artists credited, corrections in the open.
        </p>
        <p className="covenant-maths-prose">
          A commons doesn’t need to be noble. It needs to be the one room where the arithmetic
          isn’t quietly running against the person standing in it.
        </p>

        <p className="covenant-maths-scope">
          The arithmetic follows one fixed amount through repeated deductions with nothing added
          back. It doesn’t prove equal dignity, or climate impact, or that any service will behave
          well — those need their own evidence. Hosting, payment processing and people’s work still
          cost money, and this record has to account for that rather than wish it away.
        </p>
      </div>

      <div className="covenant-maths-figure">
        <XEqualsXMathsRows />
      </div>
    </section>
  );
}