import React from 'react';

// ── ONE LENS, EVERYWHERE ──────────────────────────────────────────────────────
// Brian, 27 December: "traffic lights look old surely can be more coolasfuck... doesn't
// feel like one". Both were the same fault seen from two angles. The lamps on the papers
// page were a filled circle with a gradient across it — a bullet point with a colour — and
// the lamps on the dash were a different drawing of the same idea. Two drawings of one
// thing is how a product stops feeling like one product.
//
// So there is one lens now, and everything that is a lamp is this: the housing, the glass,
// the burning face, and one specular mark. A real lamp is a hole in a panel with a glass
// over it, and you know which state it is in from across a cab because the light spills
// onto the plastic around it. That spill is the whole difference between a lamp and a dot.
//
// It is drawn with the same four things at every size — rim, glass, core, highlight — so a
// six-pixel lamp in a list and a twenty-six-pixel tell-tale on the dash are recognisably the
// same object, which is the point. Nothing animates: a lamp on a parked wagon does not flash.
export default function LampLens({ ink = '#B3261E', core = '#FFD9D2', lit = true, size = 13, halo = null }) {
  const rim = Math.max(1, Math.round(size * 0.1));
  const lens = Math.max(2, size - rim * 2);
  const spill = halo || `${ink}55`;

  return (
    <span
      aria-hidden
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        // The moulding: light off the top lip, deep at the bottom, so the lamp is sunk in
        // something rather than stuck on the page.
        background: 'linear-gradient(160deg, #453E50 0%, #17131F 46%, #08070C 100%)',
        boxShadow: lit
          ? `0 0 0 1px rgba(10,9,13,0.55), 0 0 ${Math.round(size * 0.85)}px ${spill}, inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -2px 3px rgba(0,0,0,0.9)`
          : `0 0 0 1px rgba(10,9,13,0.4), inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -2px 3px rgba(0,0,0,0.85)`,
      }}
    >
      <span
        style={{
          width: lens,
          height: lens,
          borderRadius: '50%',
          background: lit
            ? `radial-gradient(circle at 40% 30%, #FFFFFF 0%, ${core} 16%, ${ink} 52%, ${ink} 78%, rgba(0,0,0,0.5) 100%)`
            : 'radial-gradient(circle at 40% 30%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 30%, rgba(0,0,0,0.6) 100%)',
          boxShadow: lit
            ? `inset 0 -1px 2px rgba(0,0,0,0.35), 0 0 ${Math.round(size * 0.5)}px ${ink}`
            : 'inset 0 1px 2px rgba(0,0,0,0.8)',
        }}
      />
      {/* The one mark that says glass rather than paint. */}
      <span
        style={{
          position: 'absolute',
          top: Math.max(1, Math.round(size * 0.12)),
          left: Math.max(1, Math.round(size * 0.18)),
          width: Math.max(2, Math.round(size * 0.3)),
          height: Math.max(1, Math.round(size * 0.16)),
          borderRadius: '50%',
          background: lit ? 'rgba(255,255,255,0.62)' : 'rgba(255,255,255,0.24)',
          transform: 'rotate(-20deg)',
          pointerEvents: 'none',
        }}
      />
    </span>
  );
}