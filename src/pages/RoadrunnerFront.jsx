import React from 'react';

import FrontPlate from '@/components/roadrunner/front/FrontPlate';
import FrontPainting from '@/components/roadrunner/front/FrontPainting';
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
      <FrontPainting />
      <WorkRecord />
      <AskTheYard record />
      <RecordExtras />
    </main>
  );
  // ── THE FIRST THING FILLS THE SCREEN ────────────────────────────────────────
  // Brian, 29 December: "front door why feel like old asfuck". Half of that was the
  // materials on the plate; the other half was the width. Every page of the book sat in a
  // 580 column, which on a desk is a leaflet pinned to a wall — nothing on the front door
  // was ever big enough to be impressive. The engine now runs the full width of the room,
  // and the pages underneath keep the column they were set for, because a page of writing
  // wants a measure and a machine does not.
  return (
    <main>
      <FrontPainting />
      <FrontPlate />
      <div className="rrf-painted-front" style={{ paddingTop: 14 }}>
        <AskTheYard />
        <DayLamps />
        <RoadrunnerTruths />
        <CrossingBand />
        <HazardsPlate />
        <RoadrunnerWave />
      </div>
    </main>
  );
}