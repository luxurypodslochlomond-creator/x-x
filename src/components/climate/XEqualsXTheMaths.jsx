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
// So: short lines. Plain words. Somebody makes a thing and gives it away, and nobody stole
// it — that is the point, and it is said like that. (It used to be said as "nobody in this
// story is a villain", which asked for a story and a cast before showing a fact; the words
// came off on 10 December.) The arithmetic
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
        {/* ── NO STORY, NO CAST ───────────────────────────────────────────────────
            Brian, 10 December: "dont like word story or villain not coolasfuck bro".
            He is right, and it is worse than a word. "Nobody in this story is a villain"
            asks the reader to accept a story and a cast before they have been shown a single
            fact, and a page that has to tell you there is no villain is a page arguing with
            somebody who isn't in the room. The fact underneath is harder and needs no cast:
            nobody stole anything. It also cannot be disagreed with, which was his test. */}
        <h2 id="maths-heading">Nobody stole anything.</h2>

        <p className="covenant-maths-lead">
          Somebody makes a thing. A song, a drawing, a cure, a warning. They put it out for
          nothing, because they want it used.
        </p>
        <p className="covenant-maths-prose">
          It passes hand to hand. Each hand takes a small share to carry it, which is fair. But
          the share comes off what’s left, then off what’s left of that — and nobody stole a
          thing. There is nobody to point at, and nobody to stop.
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
          {/* One paragraph under the formula, not two. The say and the foot were the same
              sentence twice — f and n defined, then the same thing again in plainer words —
              which is a plate trying to make sure you got it. One line does both jobs. */}
          {/* ── THE LINE THAT ASKED YOU TO KNOW FINANCE FIRST ──────────────────────
              Brian, 10 December: "compound interest sounds like wanky bro how do all of us
              understand bri and we all know it's fucked right bro". He is right, and the
              fault is worse than the word. "Same curve as compound interest with the sign
              turned round" is a flourish that pays itself a compliment: it makes the reader
              feel they need to know about interest before they are allowed to see the thing,
              and the thing is the plainest fact on the page.
              It was also the wrong comparison. Compound interest sounds like something that
              works in your favour, in a bank's leaflet, and nothing about this does. So the
              jargon is gone and the plain version is in its place: take a share of what's
              left, again and again, and what's left runs out. Nobody needs a term for it.
              They already know it. That was his point. */}
          <p className="covenant-maths-plate-foot">
            You don’t need the formula to feel it. <em>f</em> is the share taken each time
            it’s carried, <em>n</em> is how many times it’s carried. Take a share of what’s
            left, again and again, and what’s left runs out.
          </p>
        </div>

        {/* ── THE BAND THAT PRETENDED TO BE PHYSICS ──────────────────────────────
            Brian, 10 December: "the maths don't make sense bro, no physics" and "% each
            time feels wrong to me bro". He was right on both counts, and the fault was
            one word: the page let a toll pass itself off as a law of nature. Light does
            not lose a percentage. A leaf does not charge a fee. The percentage is what a
            toll does to a shared pot, which is a real thing that happens to real money and
            real attention — but it is arithmetic about a toll, and it has to say so, or
            the page is doing the thing it is against.
            The physics stands above this band, where a reader can look it up. */}
        <p className="covenant-maths-prose">
          This is school arithmetic, and it is arithmetic about a toll. Not about light, not
          about physics — the physics is the band above. A toll takes a share of what is left,
          then a share of what is left of that. You already know it. That is why it can be
          trusted, and it is also why it cannot be dressed up as a law of nature.
        </p>

        <XEqualsXMathsRows />

        {/* ── THE HANDS THAT ARE NOT HERE YET ─────────────────────────────────────
            Brian, 9 December: "not forgetting coming people bro either fuck how could we
            forget that bro fuck but can't say that know what I mean." He is right that it
            cannot be said as a dedication at the foot of a page — "for the people who come
            after us" is the line every brochure ends on, and it costs nothing there.
            But the bars above are counted in hands, and some of those hands are not born.
            So it is not a sentiment bolted on at the end; it is the last term in the
            arithmetic, which is where it is unanswerable. */}
        <p className="covenant-maths-prose">
          Not all of those hands are here yet. The last ones belong to people who haven’t
          been born.
        </p>

        {/* ── AND IT IS NOT ONLY THINGS ───────────────────────────────────────────
            Brian, 10 December: "attention fucked bri but mind could be misfiring too you'll
            know bro". It isn't misfiring. But attention does not lose a percentage, and it
            was written that way first — "a share of what's left" — which is money's grammar
            and not attention's. Nothing is deducted from attention. What falls off when a
            thing is carried is the caveat: the source, the doubt, the bit that said we don't
            know yet. The certainty is what survives, and the certainty is what the next person
            gets. That is the same loss as the money version and it is worse, because what goes
            missing is the part that made it worth having.
            It belongs here and not in a complaint about phones, because it is the reason the
            line underneath can say take nothing without it sounding like a rule about money.
            Take nothing is a setting for attention too: no ranking, no feed tuned to what
            holds you. */}
        <p className="covenant-maths-prose">
          Attention is tolled the same way, and the toll is bigger. What drops out first is the
          part that made it worth having: who said it, and what they weren’t sure about. What
          gets passed on is the certainty — which cost nobody anything to repeat, and is
          therefore the cheapest thing in the room.
        </p>

        <p className="covenant-maths-turn">
          So there is exactly one setting that keeps a thing whole: take nothing.
        </p>
        <p className="covenant-maths-prose">
          That is all <span translate="no">x=x</span> is. No ads. No paid placement. No ranking
          for money. Sources named, artists credited, corrections in the open.
        </p>

        <p className="covenant-maths-scope">
          The arithmetic follows one fixed amount through repeated deductions with nothing added
          back. It doesn’t prove equal dignity, or climate impact, or that any service behaves
          well — those need their own evidence. Hosting, payment and people’s work still cost
          money, and this has to account for that.
        </p>
      </div>
    </section>

  );
}