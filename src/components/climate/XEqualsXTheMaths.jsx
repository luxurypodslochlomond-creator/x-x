import React from 'react';
import '@/components/climate/x-equals-x-maths.css';

// ── THE ARITHMETIC, IN THE ORDER A THOUGHT ACTUALLY HAPPENS ──────────────────────
// Brian, 10 December: "what is pot, why we talking about pots". He was right, and it was
// the worst kind of borrowed word: a pot is money on a table, and this page is not about
// money. Worse, the band said "a fixed pot starts at 100" and then handed a reader a
// formula in letters it had not yet named — R was never defined at all, so the one thing a
// reader could check was the one thing left unexplained.
//
// So it runs in the order the thought happens, and every letter is named before it is used:
// the statement, what happens to the amount in plain words, what the letters stand for,
// the working, the limit, and then what the working cannot reach.
export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <header className="covenant-maths-intro">
          <h2 id="maths-heading">Nobody stole anything.</h2>
          <p className="covenant-maths-lead">Take a share of what is there. Take it again from what is left. Nothing goes back in. No single cut is theft. Take enough of them and there is nothing left.</p>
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