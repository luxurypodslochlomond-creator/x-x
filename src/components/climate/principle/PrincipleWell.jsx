import React from 'react';

export default function PrincipleWell() {
  return (
    <section id="shared-well" className="principle-section principle-well" aria-labelledby="well-heading">
      <div className="principle-inner principle-well-grid">
        <div>
          <p className="principle-eyebrow">02 / Picture a shared well</p>
          <h2 id="well-heading" className="principle-heading">A full bucket.<br /><span>An empty future?</span></h2>
          <p className="principle-intro">Imagine a well refilled by rain. If water leaves faster than it returns, the well runs down.</p>
          <p>A full bucket for one person does not mean a healthy well for everyone.</p>
        </div>
        <figure className="principle-well-figure">
          <div className="principle-well-pair">
            <div><span className="principle-label">Use it up</span><div className="principle-well-vessel" aria-hidden="true"><span className="principle-water principle-water-low" /></div><p>Take faster than<br />it can return.</p></div>
            <div><span className="principle-label">Keep it alive</span><div className="principle-well-vessel" aria-hidden="true"><span className="principle-water principle-water-kept" /></div><p>Care for what<br />everyone relies on.</p></div>
          </div>
          <figcaption>A visual analogy, not measured water levels or a model of every ecosystem.</figcaption>
        </figure>
        <div className="principle-well-conclusion">
          <p><strong>Leave enough, and a say, for whoever comes next.</strong></p>
          <p>Knowledge is different: sharing a useful finding need not take it away from its author. Keep the source and the credit attached. The servers still have a cost.</p>
        </div>
      </div>
    </section>
  );
}