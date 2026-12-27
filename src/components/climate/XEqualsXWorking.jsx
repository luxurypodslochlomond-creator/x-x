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
import XEqualsXLimits from '@/components/climate/XEqualsXLimits';
// The maths moved out of this fold on 27 December: a worked example of what a repeated cut
// does belongs in the reading order, not behind a summary a reader has to choose to open.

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
        <h2 id="the-working">Check the working.</h2>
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
            {/* ── THE LIMITS THE SUMMARY PROMISED ────────────────────────────────────
                The fold is headed "Read the evidence and the limits", and every section
                behind it was mounted but one: the plain band that says this is a growing
                record, not the whole story of the planet, that BASE 1 can get things wrong,
                and that a seal compares words with a saved copy rather than proving them
                true. It was written and never imported — so the one line a host reads before
                deciding whether to carry any of this was the line missing from the page that
                argues for it. Last inside the fold, because a reader who has just been shown
                the working should be told what the working does not cover. */}
            <XEqualsXLimits />
          </div>
        </details>
      </div>
    </section>
  );
}