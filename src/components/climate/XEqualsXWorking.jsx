import React, { useEffect, useRef } from 'react';
import XEqualsXStand from '@/components/climate/XEqualsXStand';
import XEqualsXOnRecord from '@/components/climate/XEqualsXOnRecord';
import XEqualsXPromises from '@/components/climate/XEqualsXPromises';
import XEqualsXWhatItAsks from '@/components/climate/XEqualsXWhatItAsks';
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
        <h2 id="the-working">Everything behind the essay.</h2>
        <p className="covenant-hold-lead">The evidence it rests on, what the record holds now, what it commits to, how BASE 1 assists, and who remains answerable. Including the gaps.</p>
        <p className="covenant-hold-lead">A published entry is not always personally checked. Automatic clearance is not independent verification. A seal checks saved content, not whether a claim is true.</p>
        <details className="covenant-hold-details" ref={working}>
          <summary>Read the evidence and the limits</summary>
          <div className="covenant-hold-body">
            <XEqualsXOnRecord />
            <XEqualsXStand />
            <XEqualsXPromises />
            {/* ── THE THREE COMMITMENTS WERE PRINTED NOWHERE ──────────────────────────
                Brian, 10 December: "you sure unified coolasfuck nothing missed bro".
                This is what was missed, and it was missed quietly: the band was written on
                26 November, it carries the record's own three rules in one card — keep the
                source, show the correction, nothing is for sale — and nothing imported it.
                So the page that argues for the record was the one page where the record's
                three promises were never on it. Its own note says where it belongs: directly
                under the band headed "What this record promises you". It is there now. */}
            <XEqualsXWhatItAsks />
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