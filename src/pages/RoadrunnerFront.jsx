import React from 'react';

import FrontPainting from '@/components/roadrunner/front/FrontPainting';
import SafetyLine from '@/components/roadrunner/front/SafetyLine';
import TrustLine from '@/components/roadrunner/front/TrustLine';
import AskTheYard from '@/components/roadrunner/AskTheYard';
import DayLamps from '@/components/roadrunner/front/DayLamps';
import RoadrunnerTruths from '@/components/roadrunner/RoadrunnerTruths';
import useNarrow from '@/components/roadrunner/useNarrow';
import WorkRecord from '@/components/roadrunner/front/WorkRecord';
import FrontStatement from '@/components/roadrunner/front/FrontStatement';

// ── A PHONE GETS THE FRONT DOOR, NOT AN EMPTY SHEET ─────────────────────────
// Brian, 29 December: "on mobile this what get cat get to roadrunner home page". The handset
// branch opened straight onto the work record, so a man with nothing in the book yet arrived
// at a page that said he had nothing — the one screen on the product that could not say what
// the product is. The front door is the front door on every glass: the painting, then what
// this is, then the book. The work record follows it rather than replacing it.
//
// ── THE ORDER IS THE ARGUMENT ───────────────────────────────────────────────
// Brian, 31 December: "the painting coolasfuck bro but the other stuff below don't make sense
// to me... can you look at every word etc on homepage bro — zero fluff and needs to say what we
// are all about". The page used to run: painting, engine, promises, promises, work, ask, a note.
// Two bands of promises before a man had seen the thing work, and a page of engine drawings
// between him and any sentence at all.
//
// It runs like a conversation now, and every step earns the next:
//
//   1. the painting — the machine, before a word is said;
//   2. what this is — one sentence and the four things a load goes through;
//   3. the book — his own work record, or the three doors that start one;
//   4. ask it something — the thing working, in his own words;
//   5. the copy of itself — how he does not lose it;
//   6. what we don't do — the three promises, printed where he has already used it;
//   7. the lid.
//
// Nothing on the page is a claim that cannot be checked in the rooms it points at.
export default function RoadrunnerFront() {
  const narrow = useNarrow(760);
  if (narrow) return (
    <main className="rr-record-front">
      <FrontPainting />
      <FrontStatement />
      <WorkRecord />
      <AskTheYard record />
      <SafetyLine />
      <TrustLine />
    </main>
  );
  // ── THE FIRST THING FILLS THE SCREEN ────────────────────────────────────────
  // Brian, 29 December: "front door why feel like old asfuck". Half of that was the
  // materials on the plate; the other half was the width. Every page of the book sat in a
  // 580 column, which on a desk is a leaflet pinned to a wall — nothing on the front door
  // was ever big enough to be impressive. The painting now runs the full width of the room,
  // and the pages underneath keep the column they were set for, because a page of writing
  // wants a measure and a machine does not.
  return (
    <main>
      <FrontPainting />
      <FrontStatement />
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
            there. What is left under the painting is the statement, the search, the day's
            numbers and the truths — which is what a man needs before he has a book. */}
      </div>
    </main>
  );
}