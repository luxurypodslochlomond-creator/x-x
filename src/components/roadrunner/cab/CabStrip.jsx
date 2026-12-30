import React from 'react';
import { mono } from '@/components/roadrunner/roadrunnerUi';

// ── THE STRIP ACROSS THE TOP ─────────────────────────────────────────────────
// Three facts and a switch, and not one pixel more, because this sits under a windscreen where
// the sun is and it is the least important thing on the screen until the day it is the only
// thing that matters: which motor this is, which yard is listening, and whether the yard has
// heard from this phone.
//
// That last one is said plainly. "sent 2m ago" is this phone's own record of its last successful
// packet — not a claim that the office is looking at it, because a phone in a lay-by has no idea
// what the office is doing, and a strip that pretended otherwise would be the one lie on here.
export default function CabStrip({ motor, code, sent, mode, onMode, ground }) {
  const cell = { fontFamily: mono, fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' };
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 12px',
        background: ground.panel,
        borderBottom: `1px solid ${ground.rule}`,
      }}
    >
      <span style={{ ...cell, color: ground.ink, fontWeight: 700, letterSpacing: '0.14em' }}>
        {motor || 'no motor'}
      </span>
      <span style={{ ...cell, color: ground.faint, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {code ? `yard ${code}` : 'no yard'}
      </span>
      <span style={{ ...cell, color: sent ? ground.good : ground.faint, marginInlineStart: 'auto', whiteSpace: 'nowrap' }}>
        {sent || 'not sent'}
      </span>
      <button
        type="button"
        onClick={onMode}
        aria-label={mode === 'cab' ? 'switch to paper' : 'switch to the dark cab'}
        style={{
          ...cell,
          flex: 'none',
          minWidth: 44,
          minHeight: 30,
          border: `1px solid ${ground.rule}`,
          background: 'transparent',
          color: ground.dim,
          cursor: 'pointer',
          padding: '0 7px',
        }}
      >
        {mode === 'cab' ? 'paper' : 'cab'}
      </button>
    </div>
  );
}