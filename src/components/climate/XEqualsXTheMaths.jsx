import React from 'react';
import '@/components/climate/x-equals-x-maths.css';

// ── WHAT IS ACTUALLY BEING SHARED, AND WHAT IT LOOKS LIKE ────────────────────────
// Brian, 10 December: "share of what bro". He was right twice over. "Pot" was a money
// word, and the fix I put in its place — "what is there" — was worse, because it named
// nothing at all. A reader cannot picture "what is there".
//
// So the band opens on three things a person can see: a river, a field, a person's hours.
// Then it shows the shape rather than describing it: four passes at a tenth, drawn to
// scale, so a reader can check the formula against the picture and watch a small cut
// become a quarter of the whole without anybody having stolen anything.
//
// The marks are a picture, not a control. No sliders, no cursor, nothing to drag: the
// numbers are worked out once and printed, and the reader does the arithmetic with their
// own eyes. A thing you can play with is a toy; a thing you can check is evidence.
const PASSES = [100, 90, 81, 73];

export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <header className="covenant-maths-intro">
          <h2 id="maths-heading">Nobody stole anything.</h2>
          <p className="covenant-maths-lead">One river. One field. One person's hours. Take a share of what is there, then a share of what is left. Nothing goes back in. No single cut is theft, and enough of them leave nothing.</p>

          <figure className="covenant-maths-passes">
            <ol>
              {PASSES.map((value) => (
                <li key={value}>
                  <span className="covenant-maths-pass-bar" style={{ width: `${value}%` }} />
                  <span className="covenant-maths-pass-num" translate="no">{value}</span>
                </li>
              ))}
            </ol>
            <figcaption>A tenth, taken four times. Every cut is small and nothing is stolen. More than a quarter of it is gone.</figcaption>
          </figure>

          <p className="covenant-maths-definition">Start with all of it, at 100. <span translate="no">R</span> is what is left. <span translate="no">f</span> is the share taken each time. <span translate="no">n</span> is how many times it is taken.</p>
          <div className="covenant-maths-equation" role="math" aria-label="R equals 100 times, one minus f, to the power n" translate="no">R = 100(1 − f)<sup>n</sup></div>
          <details className="covenant-maths-limit">
            <summary>The limit, written down</summary>
            <p><span translate="no">(1 − f)<sup>n</sup> → 0</span> as <span translate="no">n → ∞</span>, for a fixed <span translate="no">0 &lt; f &lt; 1</span>. It approaches zero; a finite number of these deductions does not make it exactly zero. With <span translate="no">f = 0</span>, the original amount stays whole.</p>
          </details>
        </header>
        <p className="covenant-maths-scope">This models repeated deductions from a fixed amount. Songs, attention and people are not a fixed amount, and nothing here can measure a person. Real operating costs still need accounting for.</p>
      </div>
    </section>
  );
}