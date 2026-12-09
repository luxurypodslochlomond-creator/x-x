import React from 'react';
import XEqualsXMathsRows from '@/components/climate/XEqualsXMathsRows';
import '@/components/climate/x-equals-x-maths.css';

// A geometric-decay model, not a proof about dignity or the platform's behaviour.
export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <p className="covenant-maths-kicker">The arithmetic · a model you can check</p>
        <h2 id="maths-heading">A cut compounds.</h2>
        <div className="covenant-maths-equation" role="math" aria-label="For a fixed cut f greater than zero and less than one, one minus f to the power n tends to zero as n tends to infinity">
          <span translate="no">(1 − <em>f</em>)<sup>n</sup></span>
          <span aria-hidden="true">→</span>
          <span translate="no">0</span>
        </div>
        <div className="covenant-maths-condition">
          For <span translate="no">0 &lt; f &lt; 1</span>, as <span translate="no">n → ∞</span>.
        </div>
        <p className="covenant-maths-gloss">Start with 100. Take the same percentage of what remains, again and again. <em>f</em> is the cut each time; <em>n</em> is the number of passes. The share left gets closer to zero.</p>
        <XEqualsXMathsRows />
        <div className="covenant-maths-verdict">
          <p className="covenant-maths-kept">No cut: <span translate="no">(1 − 0)<sup>n</sup> = 1.</span></p>
          <p>With no deduction, the starting amount stays whole. That is the connection to <span translate="no">x=x</span>: keep what was entrusted to the record whole. Sources named. Artists credited. Rights respected.</p>
        </div>
        <div className="covenant-maths-scope">
          <p>The arithmetic follows one fixed amount through repeated deductions, with nothing added back. It does not prove equal dignity, climate impact or that a service cannot exploit people. Those claims need their own evidence.</p>
        </div>
        <p className="covenant-maths-model">Here, the practical commitments are no advertising and no paid placement. Hosting, payment processing and people’s work still have costs. They need accounting for, not wishing away.</p>
      </div>
    </section>
  );
}