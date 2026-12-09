import React from 'react';
import XEqualsXJanineStory from '@/components/climate/XEqualsXJanineStory';
import XEqualsXTheMaths from '@/components/climate/XEqualsXTheMaths';
import XEqualsXDiscovery from '@/components/climate/XEqualsXDiscovery';
import XEqualsXArrangement from '@/components/climate/XEqualsXArrangement';
import XEqualsXTheAIPoint from '@/components/climate/XEqualsXTheAIPoint';
import XEqualsXMachine from '@/components/climate/XEqualsXMachine';
import XEqualsXOnRecord from '@/components/climate/XEqualsXOnRecord';
import XEqualsXPromises from '@/components/climate/XEqualsXPromises';
import XEqualsXSignalBand from '@/components/climate/XEqualsXSignalBand';
import XEqualsXCheck from '@/components/climate/XEqualsXCheck';

export default function PrincipleWorking() {
  return (
    <section className="principle-section principle-working" aria-labelledby="the-working">
      <div className="principle-inner">
        <p className="principle-eyebrow">Under the page</p>
        <h2 id="the-working" className="principle-heading">Nothing above scrutiny.</h2>
        <p className="principle-intro">The origins, the tools and the limits. Open the part you want to examine.</p>
        <div className="principle-working-list">
          <details><summary>Where the work began</summary><div className="principle-working-body"><XEqualsXJanineStory /><XEqualsXOnRecord /></div></details>
          <details><summary>How to check and use the record</summary><div className="principle-working-body"><XEqualsXArrangement /><XEqualsXPromises /><XEqualsXCheck /></div></details>
          <details><summary>What BASE 1 did, and what it cannot claim</summary><div className="principle-working-body"><XEqualsXTheAIPoint /><XEqualsXMachine /></div></details>
          <details><summary>The arithmetic, and where the analogy stops</summary><div className="principle-working-body"><XEqualsXTheMaths /><XEqualsXDiscovery /></div></details>
          <details><summary>The signal, and how it travels</summary><div className="principle-working-body"><XEqualsXSignalBand /></div></details>
        </div>
      </div>
    </section>
  );
}