import React from 'react';
import { Link } from 'react-router-dom';
import '@/components/climate/x-equals-x-maths.css';

// ── THE ARITHMETIC UNDER THE MARK ───────────────────────────────────────────────
// Brian, 9 December: "x=x page… surely x=x coolasfuck statement but mathematically so
// everyone grasps it as well bro, and physics if needed, but simple — the coolasfuck thing
// behind the breakthrough."
//
// He was right, and the page had a hole where he was pointing. It said the record is
// against extraction in five different bands, in five different sets of words, and not one
// of them showed the thing that makes it true rather than nice. A stand against extraction
// that rests on sentiment is a preference. The same stand resting on one line of arithmetic
// is a proof, and a proof does not need to be believed — it needs to be followed, which is
// the only kind of authority this record claims anywhere.
//
// So: no new claim, no new promise, nothing about the platform's virtues. One equation, the
// numbers that follow from it, and a picture of those numbers that a person can read in two
// seconds without knowing what a superscript is.
//
// WHY THIS EQUATION AND NOT A BETTER-LOOKING ONE: because it is the true one. A share taken
// from a thing that passes through again and again is a multiplication, not a subtraction,
// and multiplications of a number below one go to zero however slowly they start. That is
// the whole of it. It is also, exactly, the curve of radioactive half-life and the curve of
// compound interest with the sign turned round — which is why the band can honestly call it
// physics as well as arithmetic, and why nobody has to take a single word of this on trust.
const STEPS = 14;

const RATES = [
  {
    f: 0,
    rate: 'f = 0',
    who: 'what this record takes',
    note: 'Every bar the same height, for ever. What you give is what arrives — not on average, not eventually, but every single time.',
  },
  {
    f: 0.01,
    rate: 'f = 1%',
    who: 'a modest platform',
    note: 'It looks like nothing is happening. That is the trick. Half is gone after 69 passes through; ninety-nine per cent after 458.',
  },
  {
    f: 0.3,
    rate: 'f = 30%',
    who: 'a shop’s cut',
    note: 'Half is gone after two passes. Ninety-nine per cent after thirteen. Nobody was robbed. It was simply taken, a little at a time, in the open.',
  },
];

export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <p className="covenant-maths-kicker">The arithmetic · nothing here to take on trust</p>
        <h2 id="maths-heading">Any cut, repeated, ends in nothing.</h2>
        <p className="covenant-maths-lead">
          This is not a metaphor and it is not a slogan. It is one line of arithmetic, and it is the reason the
          mark is written as an equation instead of as a promise.
        </p>

        <div className="covenant-maths-equation" role="math" aria-label="one minus f, to the power n, tends to zero">
          <span className="covenant-maths-eq-side">(1 − <em>f</em>)<sup>n</sup></span>
          <span className="covenant-maths-eq-arrow" aria-hidden="true">→</span>
          <span className="covenant-maths-eq-side covenant-maths-eq-zero">0</span>
        </div>

        <p className="covenant-maths-gloss">
          <em>f</em> is the share taken each time something passes through. <em>n</em> is how many times it passes.
          Take nothing and the whole survives. Take anything at all, and it does not.
        </p>

        <ol className="covenant-maths-rows">
          {RATES.map(({ f, rate, who, note }) => (
            <li key={rate}>
              <div className="covenant-maths-row-head">
                <span className="covenant-maths-rate">{rate}</span>
                <span className="covenant-maths-who">{who}</span>
              </div>
              {/* The bars are the argument, not decoration — but the sentence underneath
                  already carries it, so a screen reader is given the sentence and not the
                  picture of it. */}
              <div className="covenant-maths-bars" aria-hidden="true">
                {Array.from({ length: STEPS }).map((_, i) => (
                  <span
                    key={i}
                    className={f === 0 ? 'covenant-maths-bar covenant-maths-bar-kept' : 'covenant-maths-bar'}
                    style={{ height: `${Math.max(3, Math.round(100 * Math.pow(1 - f, i)))}%` }}
                  />
                ))}
              </div>
              <p className="covenant-maths-note">{note}</p>
            </li>
          ))}
        </ol>

        <div className="covenant-maths-verdict">
          <p>
            So the only rate that keeps the whole is exactly zero. Not a small rate. Not a fair rate. Zero.
          </p>
          <p className="covenant-maths-mark">
            <span aria-hidden="true">x = x</span>
            <span className="covenant-maths-mark-say">
              The one map that gives back what it was given, to everyone, is the one that changes nothing.
            </span>
          </p>
        </div>

        <p className="covenant-maths-physics">
          Same curve as a half-life. Same curve as compound interest with the sign turned round. There is nothing
          exotic in it: it is the arithmetic everybody is taught at school, and the arithmetic almost every platform
          on this earth is quietly hoping its users have forgotten.
        </p>

        <p className="covenant-maths-model">
          A platform’s model is a term subtracted from every exchange between two people. A commons has no term.
          That is the whole difference between them — and it is why sharing on an extractive platform was never
          sharing at all. A share that shrinks at every hop is a leak.
        </p>

        <div className="covenant-maths-door">
          <Link to="/ExtractionProofCovenant" className="covenant-maths-link">
            The commitments this arithmetic turns into <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}