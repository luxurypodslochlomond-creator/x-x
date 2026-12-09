import React from 'react';
import XEqualsXMathsRows from '@/components/climate/XEqualsXMathsRows';
import '@/components/climate/x-equals-x-maths.css';

// ── AN ESSAY, NOT AN ACCUSATION ─────────────────────────────────────────────────
// Brian, 9 December: "too in face talking about a cut… what would resonate for
// right-minded readers, with you and humanity and Harvard? is story right, not an
// argument? should be essay, should hit, but coolasfuck."
//
// He was right about the temperature of the thing. The last draft opened on a cut and
// shouted a verdict in the headline, so a careful reader arrived already being told off,
// and a reader who works in policy read it as a polemic and stopped. The arithmetic was
// never the problem. The problem was that it was aimed at somebody.
//
// So it is an essay now, and it does the one thing an essay can do that an argument
// cannot: it begins with a small, ordinary, true thing that nobody disagrees with, and
// lets the reader arrive at the conclusion a step ahead of the writer. A gift passed hand
// to hand. A share taken to carry it. The share taken again, of what is left. Nobody in
// that story is a villain, which is the whole point — a fault built into a structure is
// not the same as a fault in a person, and only one of those can be redesigned.
//
// Nothing is softened and no number is changed. What changed is who the sentence is
// speaking to.
export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <p className="covenant-maths-kicker">An essay · on carrying something without keeping it</p>
        <h2 id="maths-heading">What happens to a gift, passed hand to hand.</h2>

        <p className="covenant-maths-prose">
          Somebody makes a thing and gives it away. Not sold — given. A drawing, a piece of music, a
          finding, a photograph of a glacier taken by a person who stood in the cold to take it. It is
          handed on because it is worth passing on.
        </p>
        <p className="covenant-maths-prose">
          To carry it, someone takes a share. A little. It is fair, and it is honest, and it is
          stated. The second person passes on what they received, and the share is taken again — not
          of the whole, but of what is left. And again, at the fourth hand, the twentieth.
        </p>
        <p className="covenant-maths-prose covenant-maths-turn-line">
          At no single step did anyone steal anything. And yet, by the tenth hand, there is almost
          nothing left to pass on.
        </p>

        <div className="covenant-maths-equation" role="math" aria-label="For a fixed share f between zero and one, one minus f to the power n tends to zero as n tends to infinity">
          <span translate="no">(1 − <em>f</em>)<sup>n</sup></span>
          <span aria-hidden="true">→</span>
          <span translate="no">0</span>
        </div>
        <p className="covenant-maths-condition">
          For <span translate="no">0 &lt; f &lt; 1</span>, as <span translate="no">n → ∞</span>.
        </p>

        <p className="covenant-maths-prose">
          That is the whole of it, and it is school arithmetic. <em>f</em> is the share taken each
          time something is carried; <em>n</em> is how many times it is carried. Take the same share
          of what remains, again and again, and the amount left gets closer to zero. It is the same
          curve as a half-life, and the same curve as compound interest with the sign turned round.
        </p>

        <XEqualsXMathsRows />

        <p className="covenant-maths-prose">
          Set the share to nothing and the curve is a flat line: what was entrusted arrives whole,
          every time. That is the only setting at which a gift survives being passed on — and it is
          the only thing <span translate="no">x=x</span> is actually claiming. Not that this record is
          good. That it takes no term from what people give each other.
        </p>

        <p className="covenant-maths-prose">
          Which is why the commitments here are small and checkable rather than large and moving: no
          advertising, no paid placement, no ranking for money, sources named, artists credited. A
          commons does not need to be noble. It needs to be the one room where the arithmetic is
          not quietly running against the person standing in it.
        </p>

        <p className="covenant-maths-scope">
          The arithmetic follows one fixed amount through repeated deductions with nothing added
          back. It does not prove equal dignity, or climate impact, or that any service will behave
          well. Those need their own evidence. Hosting, payment processing and people’s work still
          cost money, and this record has to account for that rather than wish it away.
        </p>
      </div>
    </section>
  );
}