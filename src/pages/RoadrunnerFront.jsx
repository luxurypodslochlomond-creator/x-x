import React from 'react';


import YardNext from '@/components/roadrunner/YardNext';
import RoadrunnerTruths from '@/components/roadrunner/RoadrunnerTruths';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';


// The yard is the front door: the reading of his own book, the papers, the hazards and the wave.
//
// ── A FRONT DOOR IS NOT A DASHBOARD, 29 DECEMBER ────────────────────────────
// Brian: "I'm not sure this is right, we need front door but James needs a dashboard… I'm not
// sure we are making coolasfuck anymore."
//
// He felt the fault before he could name it, and this was it: a binnacle is the instrument
// cluster of a man who already owns the motors. Put it on the front door and it is a dashboard
// for a stranger who owns nothing — dials at rest, needles at zero, and no way to put anything
// into it. Two jobs on one surface, and the front door is the one that loses.
//
// So the cluster came off the front and went where it belongs: into the fleet room, which is
// James's dashboard, where he can put a wagon and a driver on the book and watch the dials
// answer him. This page is a front door again — what the book can prove, the papers, the
// hazards, and the hand that goes up. Nothing on it is a gauge.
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