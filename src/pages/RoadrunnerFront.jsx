import React from 'react';
import RoadrunnerPaintedCover from '@/components/roadrunner/RoadrunnerPaintedCover';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';

// The yard is the painting and the foot, and nothing else. The explanation that used to sit
// under the painting — private, and how to send the card — is on the back of the motor now
// (see RoadrunnerPaintedFooter), which is where a man looks once he has finished reading.
export default function RoadrunnerFront() {
  return (
    <main className="rrf-painted-front">
      <RoadrunnerPaintedCover />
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