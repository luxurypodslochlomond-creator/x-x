import React, { useEffect, useRef } from 'react';
import XEqualsXStand from '@/components/climate/XEqualsXStand';
import XEqualsXOnRecord from '@/components/climate/XEqualsXOnRecord';
import XEqualsXPromises from '@/components/climate/XEqualsXPromises';
import XEqualsXArrangement from '@/components/climate/XEqualsXArrangement';
import XEqualsXTheAIPoint from '@/components/climate/XEqualsXTheAIPoint';
import XEqualsXMachine from '@/components/climate/XEqualsXMachine';
import XEqualsXDiscovery from '@/components/climate/XEqualsXDiscovery';
import XEqualsXSignalBand from '@/components/climate/XEqualsXSignalBand';
import XEqualsXCheck from '@/components/climate/XEqualsXCheck';

export default function XEqualsXWorking() {
  const working = useRef(null);
  useEffect(() => {
    const reveal = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target || !working.current?.contains(target)) return;
      working.current.open = true;
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    };
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);
  return (
    <section className="covenant-hold" aria-labelledby="the-working">
      <div className="covenant-hold-inner">
        <p className="covenant-kicker">The working · sources and accountability</p>
        <h2 id="the-working">Evidence. Decisions. Limits.</h2>
        <p className="covenant-hold-lead">A published entry is not always personally checked. Automatic clearance is not independent verification. A seal checks saved content, not whether a claim is true.</p>
        <p className="covenant-hold-lead">Below: the record as it stands, the sources behind this argument, what we commit to, how BASE 1 assists, and who remains responsible.</p>
        <details className="covenant-hold-details" ref={working}>
          <summary>Read the evidence and the limits</summary>
          <div className="covenant-hold-body">
            <XEqualsXOnRecord />
            <XEqualsXStand />
            <XEqualsXPromises />
            <XEqualsXArrangement />
            <XEqualsXTheAIPoint />
            <XEqualsXMachine />
            <XEqualsXDiscovery />
            <XEqualsXSignalBand />
            <XEqualsXCheck />
          </div>
        </details>
      </div>
    </section>
  );
}