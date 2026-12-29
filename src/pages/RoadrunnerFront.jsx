import React from 'react';

import Binnacle from '@/components/roadrunner/binnacle/Binnacle';
import YardNext from '@/components/roadrunner/YardNext';
import RoadrunnerTruths from '@/components/roadrunner/RoadrunnerTruths';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';


// The yard is the binnacle, the reading of his own book, the papers, the hazards and the wave.
//
// ── THE PAINTING CAME OFF THE FRONT, 29 DECEMBER ─────────────────────────────
// Brian: "an actual dashboard of a Scania… instead of truck on road", and then, on the four
// covers offered: "none of these — needs to be coolasfuck custom v8 16 litre scania and
// contextual to roadrunner 19 and our purpose." He was right both times. A picture of a lorry
// is the one thing every haulage app in the world opens with, and it tells a man nothing he
// did not know before he unlocked the phone. The motor itself still opens the product — it is
// the badge in the middle of the cluster now, and it still plays Benji's recording.
//
// ── THE INTELLIGENCE COMES FIRST, UNDER THE MOTOR ────────────────────────────
// Brian, 27 December: "where's intelligence here". It was two taps away in a room he had to
// know the name of. It is one line under the painting now — the single next thing that needs
// him, read off his own book on this handset — and the line is the door into the room that
// shows its working. A man who opens this in a layby gets told what to do before he is asked
// to do anything.
export default function RoadrunnerFront() {
  return (
    <main className="rrf-painted-front">
      <Binnacle />
      <YardNext />
      {/* ── WHAT THE BOOK CAN PROVE, BEFORE WHAT IT HAS DONE ──────────────────────
          Brian, 28 December: the figures on the yard should be moral rather than
          flattering. They are counted off his own book on this handset: nothing sent,
          nothing guessed, every repriced ticket said in the open, every paper kept with
          the work it belongs to. A dashboard tells a man how well he is doing; this tells
          him what the thing in his hand will not do to him. */}
      <RoadrunnerTruths />
      {/* ── THE PAPERS, BEFORE ANYTHING ELSE THAT IS NOT THE MOTOR ────────────
          Brian, 27 December: the crossing set was a wall of words inside the drawer, and he
          wanted it simple and on the first screen. One lamp, one count, one tap — directly
          under the painting, so a man going over the water sees how much of the set he has
          before he reads anything else. */}
      <CrossingBand />
      {/* ── WHAT STOPS THE WAGON, UNDER THE WAGON ──────────────────────────────
          Gill's point, 16 December: crossing a border begets legal, customs and red tape. It
          sits directly under the painting rather than on a page of its own, because it is not
          a manual — it is four things a man wants to know while he is looking at the motor. */}
      <HazardsPlate />
      {/* ── THE HAND THAT GOES UP ─────────────────────────────────────────────
          Gill, 16 December: she wants to know one of ours on the road. It sits last
          because it is the smallest thing in the product and the only part of it that
          leaves the screen — printed, stuck in a windscreen, waved at. */}
      <RoadrunnerWave />
    </main>
  );
}