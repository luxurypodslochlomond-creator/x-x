import React from 'react';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useNarrow from '@/components/roadrunner/useNarrow';

// ── THE LINE THAT WAS A LIE, AND HAD TO GO FIRST ──────────────────────────────
// This band used to read "no live tracking · nothing leaves this phone", and forty pixels
// under it sat a box that sends a question and a summary of the book — customer names
// included — to a model. Brian, 31 December: "zero bullshit to give cowboys already
// suspicious confidence in us". A suspicious man reads the promise, then the box, and
// concludes the whole page is sales copy. One false line costs the other nine.
//
// So the promises are now only what stays true after a man has used the thing:
//
//   no tracking and no account — true on every screen, checkable in the network tab;
//   the book stays on this phone — true, because the book is written to this device's own
//     storage and only ever leaves it through a door he opens himself (the ask box, the
//     hand-over file, a POD he chooses to send);
//   open source, AGPL-3.0 — the licence this repository actually carries.
//
// What leaves, and when, is said at the door it leaves by — see RecordQuestion. A promise
// with its exceptions printed next to it is worth more than a promise in capitals.
const INK = 'rgb(var(--record-ink))';
const MUTED = 'rgb(var(--record-muted))';
const RED = 'rgb(var(--record-red))';

const FACTS = [
  'No tracking · no account',
  'The book stays on this phone',
  'Open source · AGPL-3.0',
];

export default function TrustLine() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);

  return (
    <div
      className="rr-trust"
      style={{
        display: 'grid',
        gap: 7,
        padding: narrow ? '12px 0 13px' : '13px 16px',
        borderTop: `2px solid ${INK}`,
        borderBottom: `1px solid rgb(var(--record-ink) / .22)`,
      }}
    >
      {FACTS.map((fact) => (
        <span
          key={fact}
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 8,
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            lineHeight: 1.6,
            color: MUTED,
          }}
        >
          <span aria-hidden="true" style={{ color: RED, fontSize: 8 }}>●</span>
          {t(fact)}
        </span>
      ))}
    </div>
  );
}