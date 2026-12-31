import React from 'react';

import FrontPlate from '@/components/roadrunner/front/FrontPlate';
import FrontPainting from '@/components/roadrunner/front/FrontPainting';
import SafetyLine from '@/components/roadrunner/front/SafetyLine';
import TrustLine from '@/components/roadrunner/front/TrustLine';
import AskTheYard from '@/components/roadrunner/AskTheYard';
import DayLamps from '@/components/roadrunner/front/DayLamps';
import RoadrunnerTruths from '@/components/roadrunner/RoadrunnerTruths';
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
        {/* ── THE WORKSHOP CAME OFF THE SIGN ──────────────────────────────────────
            Brian, 31 December: "hazards and papers for all crossings in right place bro
            seen lost on homepage... feels bloated, underneath feels all over the shop."
            Three blocks used to sit here and every one of them was a work board shown to a
            stranger standing at the door:

            the hazards — five tiles read from his own book, inked in the record's paper
              colours and drawn on a dark sign, which is why it read as lost rather than as
              wrong. It lives on the sheet of loads now, where its own line ("of your loads
              meet this") is about something.
            the crossing papers — a lamp counting papers held, on a page where nobody is
              holding any. The full set is in the papers room and the drawer, which is where
              a man checks them.
            the wave — a printable windscreen sticker with a print button, at the foot of the
              front door. It is the one thing here that was cheerleading rather than work.

            Nothing is deleted. All three components still stand; two of them are mounted
            where they belong and the wave can be put back the day it has a reason to be
            there. What is left under the painting is the search, the day's numbers and the
            truths — which is what a man needs before he has a book. */}
      </div>
    </main>
  );
}