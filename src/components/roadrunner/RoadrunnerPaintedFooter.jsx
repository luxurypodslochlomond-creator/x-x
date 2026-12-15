import React from 'react';
import RoadrunnerBird, { birdViewBox } from '@/components/roadrunner/RoadrunnerBird';

// ── THE FOOT IS NOT A MENU ──────────────────────────────────────────────────────
// Brian, 15 December: "everything needed instead of going to footer — footer should just
// say COOLASFUCK COWBOY PRODUCTION™ or copyright". He is right: a footer that repeats the
// doors is a second navigation nobody reads. So the foot does the one job a foot should
// do, and it does it in the product's own hand rather than in a line of grey type.
//
// It is the back of the motor: the same dark plate and the same warm tube line as the sign
// at the top of every page, the bird standing over the name, and the production stamped in
// cream underneath — so the top and the bottom of the product are visibly the same object,
// and a man who has scrolled to the end of the book has not left the yard to get there.
export default function RoadrunnerPaintedFooter() {
  return (
    <footer className="rrf-native-footer">
      <span className="rrf-footer-bird" aria-hidden="true">
        <svg width="30" height="24" viewBox={birdViewBox}><RoadrunnerBird plumage /></svg>
      </span>
      <span className="rrf-production">
        <span aria-hidden="true">©</span> Coolasfuck Cowboy Production<span aria-hidden="true">™</span>
      </span>
    </footer>
  );
}