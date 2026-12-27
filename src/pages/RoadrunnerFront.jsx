import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerPaintedCover from '@/components/roadrunner/RoadrunnerPaintedCover';
import YardNext from '@/components/roadrunner/YardNext';
import HazardsPlate from '@/components/roadrunner/HazardsPlate';
import CrossingBand from '@/components/roadrunner/papers/CrossingBand';
import RoadrunnerWave from '@/components/roadrunner/RoadrunnerWave';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// The yard is the painting, the reading of his own book, the papers, the hazards and the wave.
//
// ── THE INTELLIGENCE COMES FIRST, UNDER THE MOTOR ────────────────────────────
// Brian, 27 December: "where's intelligence here". It was two taps away in a room he had to
// know the name of. It is one line under the painting now — the single next thing that needs
// him, read off his own book on this handset — and the line is the door into the room that
// shows its working. A man who opens this in a layby gets told what to do before he is asked
// to do anything.
export default function RoadrunnerFront() {
  const { t } = useRoadrunnerLanguage();
  return (
    <main className="rrf-painted-front">
      <RoadrunnerPaintedCover />
      <YardNext />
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
      {/* ── THE TWO PAGES THAT ARE ABOUT THE BOOK, NOT ABOUT THE WORK ──────────
          The rail carries six rooms a man works in and nothing else, so the two pages where the
          book talks about itself live here, at the foot of the yard — the page that gets sent to
          somebody who has never seen any of this. Two words, one line, no menu. */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 9,
          padding: '0 16px 30px',
          fontFamily: mono,
          fontSize: 10,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
        }}
      >
        <Link to="/RoadrunnerTerms" style={{ color: RR.muted, textDecoration: 'none' }}>
          {t('our word')}
        </Link>
        <span style={{ color: RR.hair }} aria-hidden="true">·</span>
        <Link to="/roadrunner/what-it-costs" style={{ color: RR.muted, textDecoration: 'none' }}>
          {t('your say')}
        </Link>
      </div>
    </main>
  );
}