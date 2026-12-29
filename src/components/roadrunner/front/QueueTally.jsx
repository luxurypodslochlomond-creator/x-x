import React from 'react';

// ── A TALLY, NOT A DOT ────────────────────────────────────────────────────────
// The front door carried a coloured dot and a count in words. A dot is the oldest signal
// there is and it says nothing a colour cannot: it does not tell you whether one thing is
// waiting or nine. So the count is drawn as a gate tally — one stroke per thing, five
// slots and the rest as a figure — which is read at a glance without a legend, needs no
// scale to be honest, and shows an empty morning as five empty slots rather than a grey
// zero. Same colours as the rail on the sheet, because one colour should mean one thing.
const INK = {
  red: 'rgb(var(--rr-trace-red))',
  amber: 'rgb(var(--rr-trace-amber))',
  green: 'rgb(var(--rr-trace-green))',
};

export default function QueueTally({ count, tone = 'red', slots = 5 }) {
  if (count === null || count === undefined) return null;
  const ink = INK[tone] || INK.red;
  const shown = Math.max(0, Math.min(slots, count));
  const rest = Math.max(0, count - slots);

  return (
    <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
      {Array.from({ length: slots }, (_, i) => (
        <span
          key={i}
          style={{
            width: 2,
            height: 12,
            borderRadius: 1,
            background: i < shown ? ink : 'rgb(var(--rr-ui-ink) / 0.16)',
          }}
        />
      ))}
      {rest ? (
        <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 9, fontWeight: 800, color: ink, marginLeft: 3, lineHeight: 1 }}>
          +{rest}
        </span>
      ) : null}
    </span>
  );
}