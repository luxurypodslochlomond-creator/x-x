import React from 'react';
import '@/components/climate/x-equals-x-maths.css';

export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <header className="covenant-maths-intro">
          {/* The label above this heading ("Arithmetic, not physics", then "A toll, repeated")
              has gone with the rest of them. It was there to introduce a section to a reader
              who had already read the heading underneath it — a contents-page habit, not a
              sentence. "Nobody stole anything." is the strongest line in the band; it does not
              need a smaller line walking in front of it. */}
          <h2 id="maths-heading">Nobody stole anything.</h2>
          <p className="covenant-maths-lead">A fixed pot starts at 100. Each pass takes a share of what remains, and nothing is added back. No single cut is theft. Enough of them and the pot is empty.</p>
          <div className="covenant-maths-equation" role="math" aria-label="Remaining amount equals 100 times one minus f to the power n" translate="no">R = 100(1 − f)<sup>n</sup></div>
          <p className="covenant-maths-definition"><em>f</em> is the fraction taken each time; <em>n</em> is the number of passes.</p>
          <details className="covenant-maths-limit">
            <summary>The limit, written down</summary>
            <p><span translate="no">(1 − f)<sup>n</sup> → 0</span> as <span translate="no">n → ∞</span>, for a fixed <span translate="no">0 &lt; f &lt; 1</span>. It approaches zero; a finite number of these deductions does not make it exactly zero. With <span translate="no">f = 0</span>, the original amount stays whole.</p>
          </details>
        </header>
        {/* ── THE SLIDERS CAME OFF ─────────────────────────────────────────────────────
            Brian, 10 December: "toll passes bro why is this important bro are we overcooking,
            dont feel or look coolasfuck".
            He was right and the widget was the reason. Two sliders, a curve and a red dot is
            a graph: it invites a reader to play with a number, and a page that asks to be
            played with is a page that has stopped saying anything. The idea underneath it is
            worth keeping — extraction that arrives in instalments never looks like theft and
            still empties the pot — so the line stays, and the formula stays because the
            working should be checkable. What has gone is the toy around them. */}
        <p className="covenant-maths-scope">This models repeated deductions from a fixed amount. Songs, attention and people are not a fixed amount, and nothing here can measure a person. Real operating costs still need accounting for.</p>
      </div>
    </section>
  );
}