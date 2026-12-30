import React from 'react';

import FrontPlate from '@/components/roadrunner/front/FrontPlate';
import FrontPainting from '@/components/roadrunner/front/FrontPainting';
import SafetyLine from '@/components/roadrunner/front/SafetyLine';
import TrustLine from '@/components/roadrunner/front/TrustLine';
import AskTheYard from '@/components/roadrunner/AskTheYard';
import DayLamps from '@/components/roadrunner/front/DayLamps';
import RoadrunnerTruths from '@/components/roadrunner/RoadrunnerTruths';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';
import useNarrow from '@/components/roadrunner/useNarrow';
import WorkRecord from '@/components/roadrunner/front/WorkRecord';
import RecordExtras from '@/components/roadrunner/front/RecordExtras';

// ── A PHONE GETS THE FRONT DOOR, NOT AN EMPTY SHEET ─────────────────────────
// Brian, 29 December: "on mobile this what get cat get to roadrunner home page". The handset
// branch opened straight onto the work record, so a man with nothing in the book yet arrived
// at a page that said he had nothing — the one screen on the product that could not say what
// the product is. The front door is the front door on every glass: the painting, then the
// engine, then the book. The work record follows it rather than replacing it.
export default function RoadrunnerFront() {
  const narrow = useNarrow(760);
  if (narrow) return (
    <main className="rr-record-front">
      <FrontPainting />
      <FrontPlate />
      {/* ── WHAT THE BOOK OWES HIM, SAID ON THE WAY IN ──
          The copy it keeps of itself, the day it last did, and the one tap that takes a copy
          off the phone. On the front door because it is the one thing a man must not have to
          go looking for, and because a promise made at the bottom of a menu is not a promise. */}
      <SafetyLine />
      <TrustLine />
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
      <SafetyLine />
      <TrustLine />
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