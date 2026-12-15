import React from 'react';
import './roadrunner-front.css';

// ── CLEARANCE LAMPS ──────────────────────────────────────────────────────────
// The row of lamps across the top of a cab, on a chrome rail. They chase, in order,
// because that is what a man does to a set of marker lights the night he fits them —
// and because nine dots that only sit there are a pattern, not a truck.
//
// Each lamp is one span with a fixed glow; only its opacity moves, on a delay set by
// its place in the row, so the wave costs the graphics card nothing and the page
// never repaints. Decoration only: the rail is aria-hidden and carries no meaning.
export default function FrontLights({ count = 11, small = false }) {
  const size = small ? 4 : 6;

  return (
    <div className="rrf-rail" aria-hidden="true" style={{ padding: small ? '0 8px' : '0 12px', height: small ? 12 : 15 }}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="rrf-lamp"
          style={{
            width: size,
            height: size,
            animationDelay: `${(i * 0.13).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
}