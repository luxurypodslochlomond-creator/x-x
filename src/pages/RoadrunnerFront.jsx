import React from 'react';

import FrontPlate from '@/components/roadrunner/front/FrontPlate';
import AskTheYard from '@/components/roadrunner/AskTheYard';
import DayLamps from '@/components/roadrunner/front/DayLamps';
import RoadrunnerTruths from '@/components/roadrunner/RoadrunnerTruths';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';
import useNarrow from '@/components/roadrunner/useNarrow';
import WorkRecord from '@/components/roadrunner/front/WorkRecord';
import RecordExtras from '@/components/roadrunner/front/RecordExtras';

// Show the proposed record direction on the handset first. The desktop and all other rooms stay intact.
export default function RoadrunnerFront() {
  const narrow = useNarrow(760);
  if (narrow) return (
    <main className="rr-record-front">
      <WorkRecord />
      <AskTheYard record />
      <RecordExtras />
    </main>
  );
  return (
    <main className="rrf-painted-front">
      <FrontPlate />
      <div style={{ height: 12 }} />
      <AskTheYard />
      <DayLamps />
      <RoadrunnerTruths />
      <CrossingBand />
      <HazardsPlate />
      <RoadrunnerWave />
    </main>
  );
}