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

export default function ClimateMapPage() {
  const { data } = useClimateImpactStats();
  const lights = useMemo(() => reachPlaces(data), [data]);
  return (
    <div className="record-map-page record-unified-map text-record-ink">
      <RecordBackBar eyebrow="Map · explore by place" />
      <header className="record-map-intro">
        <h1>Explore the record by place.</h1>
        <p>Find a crisis, a solution or an action. See the sources and the drawings connected to it.</p>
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