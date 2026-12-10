import React from 'react';
import XEqualsXDoors from '@/components/climate/XEqualsXDoors';
import XEqualsXCredits from '@/components/climate/XEqualsXCredits';
import { COVENANT } from '@/components/climate/xEqualsXCopy';
import { MarkMethod, MarkSeal, MarkCovenant } from '@/components/climate/RecordFootMarks';

export default function XEqualsXClosing() {
  return (
    <section className="covenant-future" aria-labelledby="who-comes-after">
      <div className="covenant-future-inner">
        <p className="covenant-kicker">Purpose</p>
        <h2 id="who-comes-after">For the work beyond this page.</h2>
        <p>The evidence, the drawings, the responses that worked: take them into the world.</p>
        <p className="covenant-future-strong"><strong>A public record is a tool, not an outcome.</strong> More entries do not, by themselves, prove environmental change.</p>
        <XEqualsXDoors label="How the record works, and how to check it" doors={[
          { name: 'How it works', detail: 'The method, in the open.', to: '/ClimateMethod', Mark: MarkMethod },
          { name: 'Check a seal', detail: 'Run it in your own browser.', to: '/ClimateSeals', Mark: MarkSeal },
          { name: 'The commitments', detail: 'What we promise, in writing.', to: '/ExtractionProofCovenant', Mark: MarkCovenant },
        ]} />
        <p className="covenant-future-strong">{COVENANT.dedication}</p>
      </div>
      <XEqualsXCredits />
    </section>
  );
}