import React, { useMemo } from 'react';
import RecordBackBar from '@/components/climate/RecordBackBar';
import RecordWorldMap from '@/components/climate/RecordWorldMap';
import NextActionNear from '@/components/climate/NextActionNear';
import MapPageReach from '@/components/climate/map/MapPageReach';
import MapPageTools from '@/components/climate/map/MapPageTools';
import { useClimateImpactStats } from '@/hooks/useClimateImpactStats';
import { reachPlaces } from '@/components/climate/reachPlaces';
import '@/components/climate/unified-map.css';
import '@/components/climate/map/map-workspace.css';
import '@/components/climate/map/map-journey.css';

/* ── THE WORLD FIRST, THEN THE SCORE, THEN THE HELP ─────────────────────────────
   Brian, 27 December: "why rest of page not landing in my soul… what's our purpose?
   Surely don't need to spell it out, should just be able to know the score and help
   the planet."

   He is describing the order, not the words. The page used to open on a back bar, a
   headline, a paragraph and two rows of key before a reader met the world at all — so
   the first thing this record does was talk about itself. The purpose does not need
   stating three times: the planet arrives, it is captioned with how much of the record
   stands on it, and then the one thing a person can do about it is offered. A line above
   the plate says what the reader is looking at, once, and stops.
   Everything else the page used to say — the method, the refusals, the places with no
   point — is still here, folded where a reader who wants it will find it. */
export default function ClimateMapPage() {
  const { data } = useClimateImpactStats();
  const lights = useMemo(() => reachPlaces(data), [data]);
  return (
    <div className="record-map-page record-unified-map text-record-ink">
      <RecordBackBar eyebrow="Map" />
      <header className="record-map-intro">
        <p className="record-map-kicker">The situation</p>
        <h1>The record, on the world.</h1>
        <p>Every crisis, solution and action, standing where it happened, with who says so. Nothing ranked. Nothing sold.</p>
      </header>
      <section id="founder-figures" className="record-map-band w-full scroll-mt-36" aria-label="Climate entries, readership and sourced figures">
        <div className="relative z-10 mx-auto max-w-[1640px] px-2 py-4 lg:px-6 lg:py-6">
          <div className="record-map-frame p-1 lg:p-2"><RecordWorldMap lights={lights} alive tone="ink" /></div>
        </div>
      </section>
      <div className="record-reading-panel record-map-near"><NextActionNear /></div>
      <MapPageReach stats={data} />
      <MapPageTools />
    </div>
  );
}