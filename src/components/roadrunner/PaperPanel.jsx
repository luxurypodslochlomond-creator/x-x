import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';

// ── ONE SHAPE FOR EVERY PAPER CHECK ─────────────────────────────────────────
// Three surfaces in this book were drawing the same box by hand — a steel rule, an amber
// spine, the panel ink and a small mono label — and each had drifted: one padding was
// 12px 14px, another 13px 14px 15px, and the label sat at a different height in each. A man
// reading two of them down one page should not have to work out whether they are the same
// kind of thing. They are. A check in this book has one shape, and it is drawn once, here.
//
// Nothing about the words changes: each panel still says only what its own records say.
export default function PaperPanel({ label, tone = RR.amberDim, children, style }) {
  return (
    <section
      style={{
        border: `1px solid ${RR.steel}`,
        borderLeft: `3px solid ${RR.amber}`,
        background: RR.panel,
        padding: '12px 14px 14px',
        ...style,
      }}
    >
      {label ? (
        <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: tone, marginBottom: 8 }}>
          {label}
        </div>
      ) : null}
      {children}
    </section>
  );
}