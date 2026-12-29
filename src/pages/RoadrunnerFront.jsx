import React from 'react';

import FrontPlate from '@/components/roadrunner/front/FrontPlate';
import AskTheYard from '@/components/roadrunner/AskTheYard';
import DayLamps from '@/components/roadrunner/front/DayLamps';
import RoadrunnerTruths from '@/components/roadrunner/RoadrunnerTruths';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';

// ── THE FRONT DOOR, COACHBUILT ────────────────────────────────────────────────
// Brian, 29 December: "needs to be more custom and beyond any web 2 or web 3… not cheesy
// windscreen obvious… wired as well… show cowboys we mean business."
//
// The last two passes each solved half of it and neither solved both. A cluster of dials on the
// front door was a dashboard for a stranger who owns nothing — dials at rest, and nothing to put
// in them. Taking it off left a clean page that was honest and dull. The fault was never the
// dials or the cleanliness: it was that the page had no machine on it and no way to speak.
//
// So the order is the day, and every part of it is real:
//   1. THE PLATE   — the motor herself, and a coachbuilder's plate bolted across her bottom
//                    edge with the engine, the form and where the book lives. No hero card, no
//                    rounded anything, no windscreen drawn on the page.
//   2. THE ASK     — say what he needs and the whole book is read: jobs, tickets, wagons,
//                    hours. It answers, it lists, and it never writes. This is the hours saved.
//   3. THREE LAMPS — a paper missing, a price missing, money outstanding, counted off his own
//                    sheet and his own book. Each row is the door into the room that clears it.
//   4. WHAT IT CAN PROVE, the crossing set, the hazards and the wave — kept as they were,
//                    because they are the part that tells a stranger this is not another app.
//
// Nothing here is a gauge, and nothing here is invented. On a first visit the page is a motor,
// a question and three lamps that say "nothing waiting", which is the truth of an empty book.
export default function RoadrunnerFront() {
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