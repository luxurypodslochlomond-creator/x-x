import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function XEqualsXCollective() {
  return (
    <section id="collective" className="principle-section principle-broken" aria-labelledby="collective-heading">
      <div className="principle-inner">
        <p className="principle-eyebrow">01 / What is broken</p>
        <h2 id="collective-heading" className="principle-heading">The gain is private.<br /><span>The cost is shared.</span></h2>
        <p className="principle-intro">A system can make money for its owner while leaving other people to carry the damage.</p>
        <div className="principle-mechanisms">
          <article>
            <p className="principle-label">In the attention business</p>
            <div className="principle-flow" aria-label="Personal data feeds targeted advertising"><span>Personal data</span><ArrowRight aria-hidden="true" /><span>Ad income</span></div>
            <p>The FTC found business incentives for mass data collection in tension with people’s privacy. More profitable did not mean better protected.</p>
            <a href="#source-data">Read the finding <span aria-hidden="true">↘</span></a>
          </article>
          <article>
            <p className="principle-label">In the physical world</p>
            <div className="principle-flow" aria-label="Burning fossil fuels produces emissions"><span>Burned fuel</span><ArrowRight aria-hidden="true" /><span>Emissions</span></div>
            <p>The IPCC finds that people who contributed least to climate change are disproportionately harmed. Responsibility and consequences are not fairly shared.</p>
            <a href="#source-climate">Read the assessment <span aria-hidden="true">↘</span></a>
          </article>
        </div>
        <p className="principle-underlined">Different mechanisms. The same question:<br /><strong>Who gains, who decides, who carries the cost?</strong></p>
        <p className="principle-fineprint">Social media is not the cause of all climate damage. These sources do not make that claim, and neither do we.</p>
      </div>
    </section>
  );
}