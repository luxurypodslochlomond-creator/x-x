import React from 'react';

const PASSES = [0, 1, 2, 3, 4];

export default function XEqualsXTheMaths() {
  return (
    <section id="the-maths" className="covenant-identity" aria-labelledby="maths-heading">
      <p className="covenant-kicker">The arithmetic, with its assumptions</p>
      <h2 id="maths-heading">A model. Not a moral proof.</h2>
      <p>If the same fixed pot loses a fraction <em>f</em> on every pass, with nothing added, the amount left after <em>n</em> passes is:</p>
      <p className="principle-model-equation" role="math" aria-label="initial amount times one minus f to the power n">x₀(1 − f)<sup>n</sup></p>
      <p>For a hypothetical 20% deduction each time, a starting 100 becomes:</p>
      <ol className="principle-model-steps" aria-label="Amount remaining after each pass">
        {PASSES.map(n => <li key={n}><span>Pass {n}</span><strong>{Number((100 * Math.pow(.8, n)).toFixed(2))}</strong></li>)}
      </ol>
      <p>For a fixed fraction between zero and one, repeated deductions approach zero. At a zero deduction the pot stays unchanged. That is all this model establishes.</p>
      <p><strong>It does not prove that all fees are exploitation.</strong> It assumes no replenishment, new value, wages or useful service. Knowledge is not a fixed pot. Ecosystems are not bank balances. Equal dignity does not follow from compound-interest arithmetic.</p>
      <p>The earlier version of this page made that leap. This version withdraws it. The ethical commitment has to be defended openly, not disguised as a theorem.</p>
    </section>
  );
}