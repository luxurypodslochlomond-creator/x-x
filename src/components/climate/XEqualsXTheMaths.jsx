import React from 'react';
import '@/components/climate/x-equals-x-maths.css';

// A bounded deduction example, kept in the optional working, not offered as a proof of dignity.

export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-maths" aria-labelledby="maths-heading">
      <div className="covenant-maths-inner">
        <header className="covenant-maths-intro">
          <h2 id="maths-heading">What a repeated cut does.</h2>
          <p className="covenant-maths-lead">Start with 100 units. Take a tenth of what remains at each step. Put nothing back.</p>
        </header>
        <p className="covenant-maths-count" translate="no" aria-label="100, then 90, then 81, then 72.9, then 65.61">100 → 90 → 81 → 72.9 → 65.61</p>
        <p>Four cuts. 65.61% remains. 34.39% has been taken. Take nothing at each step and the original 100 stays 100.</p>
        <details className="covenant-maths-limit">
          <summary>The formula and its limits</summary>
          <p className="covenant-maths-definition"><span translate="no">R</span> is the percentage of the original amount remaining. <span translate="no">f</span> is the fraction taken each time: a tenth is <span translate="no">0.1</span>. <span translate="no">n</span> is the number of cuts.</p>
          <div className="covenant-maths-equation" role="math" aria-label="R equals 100 times one minus f to the power n" translate="no">R = 100(1 − f)<sup>n</sup></div>
          <p>For a fixed fraction between zero and one, repeated cuts approach zero. No finite number of these cuts reaches exactly zero. The example says nothing about whether a charge is fair, agreed or necessary.</p>
        </details>
        <p className="covenant-maths-scope">This is arithmetic about a fixed amount, not a measure of a person's worth. It does not model songs, attention or a living river. The record's costs still need accounting for.</p>
      </div>
    </section>
  );
}