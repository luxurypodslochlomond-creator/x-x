import React, { useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── A DOOR, NOT A WALL ────────────────────────────────────────────────────────
// The book's front on a handset had grown to five sections stacked: the figures, the tickets,
// the papers to sort, and the statement desk — each with its own heading and its own sentence
// explaining itself. Every one of them earns its place; none of them earns it in front of the
// other four on a 393-pixel screen. A man opening the book in a lay-by wants the money, the
// tickets, and the one next thing. The rest is a door.
//
// So on a phone the heavy desks are one line each — what it is, and a plus — and the work
// behind them is not even mounted until he taps, which is also the honest way to keep a
// phone cool: no query runs for a desk nobody opened.
//
// On a wide screen nothing changes: `open` is passed true, the line is not drawn, and the
// desk is exactly where it has always been.
export default function QuietDoor({ label, note, open: alwaysOpen = false, children }) {
  const { t } = useRoadrunnerLanguage();
  const [tapped, setTapped] = useState(false);
  const open = alwaysOpen || tapped;

  if (alwaysOpen) return <>{children}</>;

  return (
    <div style={{ borderTop: `1px solid ${RR.steel}`, marginTop: 22 }}>
      <button
        type="button"
        onClick={() => setTapped((held) => !held)}
        aria-expanded={open}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          width: '100%',
          minHeight: 48,
          padding: '11px 0',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ flex: 1, minWidth: 0 }}>
          <span
            style={{
              display: 'block',
              fontFamily: condensed,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: RR.bone,
            }}
          >
            {t(label)}
          </span>
          {note ? (
            <span
              style={{
                display: 'block',
                marginTop: 3,
                fontFamily: mono,
                fontSize: 9,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: RR.faint,
                lineHeight: 1.6,
              }}
            >
              {t(note)}
            </span>
          ) : null}
        </span>
        <span
          aria-hidden="true"
          style={{
            flexShrink: 0,
            fontFamily: mono,
            fontSize: 17,
            lineHeight: 1,
            color: open ? RR.amber : RR.amberDim,
          }}
        >
          {open ? '−' : '+'}
        </span>
      </button>

      {open ? <div style={{ paddingBottom: 6 }}>{children}</div> : null}
    </div>
  );
}