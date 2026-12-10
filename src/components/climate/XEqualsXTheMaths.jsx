import React from 'react';
import XEqualsXMathsRows from '@/components/climate/XEqualsXMathsRows';
import '@/components/climate/x-equals-x-maths.css';

export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <header className="covenant-maths-intro">
          {/* The kicker said "Arithmetic, not physics", which only made sense while the light
              band stood above it. With the light off the page, a reader arrives here cold —
              so the line now says what the section actually is, and the lead says why it is
              on a page about who is above whom. */}
          <p className="covenant-maths-kicker">A toll, repeated</p>
          <h2 id="maths-heading">Nobody stole anything.</h2>
          <p className="covenant-maths-lead">A fixed pot starts at 100. Each pass takes a share of what remains. Nothing is added back. Change the toll. See what is left. This is what extraction looks like when it arrives in instalments: no single cut is theft, and the pot still ends up empty.</p>
          <div className="covenant-maths-equation" role="math" aria-label="Remaining amount equals 100 times one minus f to the power n" translate="no">R = 100(1 − f)<sup>n</sup></div>
          <p className="covenant-maths-definition"><em>f</em> is the fraction taken each time; <em>n</em> is the number of passes.</p>
          <details className="covenant-maths-limit">
            <summary>The limit, written down</summary>
            <p><span translate="no">(1 − f)<sup>n</sup> → 0</span> as <span translate="no">n → ∞</span>, for a fixed <span translate="no">0 &lt; f &lt; 1</span>. It approaches zero; a finite number of these deductions does not make it exactly zero. With <span translate="no">f = 0</span>, the original amount stays whole.</p>
          </details>
        </header>
        <XEqualsXMathsRows />
        <p className="covenant-maths-scope">This models repeated deductions from a fixed amount. Songs, attention and people are not a fixed amount, and nothing here can measure a person. Real operating costs still need accounting for.</p>
      </div>
    </section>
  );
}