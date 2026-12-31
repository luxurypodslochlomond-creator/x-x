import React from 'react';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';

// ── A BUTTON THE SIZE OF A THUMB IN A GLOVE ──────────────────────────────────
// Not a pill, not a card with a shadow, not a rounded rectangle with a gradient on it. A plate:
// flat, cut at one corner so it reads as something bolted on rather than something designed,
// full width, sixty-eight pixels tall, with the mark at the size a mark is for and the words in
// the condensed hand at the size a word is for.
//
// The mark is on the left because a driver reads the shape before the sentence, and the small
// right-hand line says what pressing it will actually do — the one thing a man in a hurry has
// no time to work out. Nothing here is decoration: every part of it is either a thing to hit or
// a thing to read.
// ── AND WHEN THERE IS NO RUN, IT STOPS SHOUTING ────────────────────────────────
// Brian, 31 December, looking at an empty cab on his phone: "it doesn't really feel useful
// to me and clunky still." He was right, and the cause was arithmetic again: five plates of
// exactly the same size and weight were stacked down the screen, so nothing led. A man had
// to read all five to find the one that mattered, which is the opposite of a cab.
//
// So a plate can be quiet. Quiet does not mean hidden or disabled — it is the same button,
// the same tap, the same words — it simply steps back while there is nothing to attach it to,
// and lets the one instruction on the screen be the one thing that looks like an instruction.
export default function CabAction({ Mark, label, detail, onPress, ground, tone, busy, quiet }) {
  const ink = quiet && !tone ? ground.dim : tone || ground.ink;
  return (
    <button
      type="button"
      onClick={onPress}
      disabled={busy}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 13,
        width: '100%',
        minHeight: quiet ? 50 : 68,
        padding: quiet ? '8px 2px' : '10px 15px',
        border: `1px solid ${tone || (quiet ? 'transparent' : ground.rule)}`,
        borderRadius: 0,
        background: quiet ? 'transparent' : ground.panel,
        color: ink,
        textAlign: 'left',
        cursor: 'pointer',
        clipPath: 'polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 0 100%)',
        opacity: busy ? 0.6 : 1,
      }}
    >
      <span style={{ display: 'inline-grid', placeItems: 'center', width: quiet ? 22 : 30, height: quiet ? 22 : 30, flex: 'none' }}>
        <Mark size={quiet ? 20 : 28} tone={tone || (quiet ? ground.faint : ground.accent)} />
      </span>
      <span style={{ display: 'grid', gap: 2, minWidth: 0, flex: 1 }}>
        <span
          style={{
            fontFamily: condensed,
            fontSize: quiet ? 16 : 19,
            fontWeight: 800,
            letterSpacing: '0.015em',
            textTransform: 'uppercase',
            lineHeight: 1.05,
          }}
        >
          {label}
        </span>
        {detail ? (
          <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: ground.faint }}>
            {detail}
          </span>
        ) : null}
      </span>
    </button>
  );
}