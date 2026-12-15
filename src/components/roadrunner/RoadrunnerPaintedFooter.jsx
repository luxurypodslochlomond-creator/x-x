import React from 'react';

// ── THE FOOT IS NOT A MENU ──────────────────────────────────────────────────────
// Brian, 15 December: "everything needed instead of going to footer — footer should just
// say COOLASFUCK COWBOY PRODUCTION™ or copyright". He is right: a footer that repeats the
// doors is a second navigation nobody reads, and the one link that mattered (the way out)
// was hiding down there at the bottom of a page. Every door is on the dash at the top now.
// So the foot does the one job a foot should do: it says whose production this is.
export default function RoadrunnerPaintedFooter() {
  return (
    <footer className="rrf-native-footer">
      <span className="rrf-production">
        <span aria-hidden="true">©</span> Coolasfuck Cowboy Production<span aria-hidden="true">™</span>
      </span>
    </footer>
  );
}