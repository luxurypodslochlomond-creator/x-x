import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from './roadrunnerUi';

// ── A DOOR INSIDE THE BOOK ───────────────────────────────────────────────────
// The book has rooms that are not on the rail — the sheet and the readings — because a man with
// one hand free should not be hunting a sixth and seventh tab across a handset. Each room is
// bolted to the book's front instead, in the same plate as everything else on this surface:
// heavy edge, condensed capitals, an amber post to the left. One control, wherever it is used.
export default function BookDoorLink({ to, children }) {
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '9px 13px',
        border: `1px solid ${RR.steel}`,
        borderLeft: `3px solid ${RR.amber}`,
        borderRadius: 3,
        color: RR.bone,
        fontFamily: mono,
        fontSize: 10,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        textDecoration: 'none',
      }}
    >
      {children}
      <span aria-hidden style={{ color: RR.amber }}>→</span>
    </Link>
  );
}