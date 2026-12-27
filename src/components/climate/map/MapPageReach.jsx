import React from 'react';
import ImpactSignal from '@/components/climate/ImpactSignal';
import ClimateImpact from '@/pages/ClimateImpact';
import FounderGestures from '@/components/climate/map/FounderGestures';

export default function MapPageReach({ stats }) {
  return (
    <div className="record-map-desk">
      <details id="reach-details" className="record-map-fold scroll-mt-36">
        <summary>Where the record was opened</summary>
        <p className="px-4 pb-4 text-sm leading-relaxed text-record-muted">Entry openings, not people or evidence of climate improvement.</p>
        <ImpactSignal stats={stats} />
        <ClimateImpact embedded />
      </details>
      <details className="record-map-fold">
        <summary>Everyday starting points</summary>
        <FounderGestures />
      </details>
    </div>
  );
}