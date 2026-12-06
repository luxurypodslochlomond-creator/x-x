import React from 'react';

// ── THE CLAIM, THEN THE DETAIL ────────────────────────────────────────────────
// The account opens with its own strongest sentence, set as a lead, and the rest follows
// as detail. Nothing is cut, nothing is reworded, no source moves: the first sentence of
// what the record was already given is simply allowed the weight it earned.
//
// Where a tongue does not end a sentence on a full stop — Chinese, Japanese, Thai — the
// text is set whole rather than guessed at, because a split in the wrong place would
// change the meaning of somebody's words. A quiet fallback, not a clever one.
export default function NewsAccountText({ text }) {
  const whole = String(text || '').trim();
  const match = whole.match(/^(.{40,240}?[.!?…])\s+/);
  const rest = match ? whole.slice(match[0].length).trim() : '';

  if (!match || !rest) return <p className="news-account-text">{whole}</p>;

  return (
    <>
      <p className="news-account-lead">{match[1]}</p>
      <p className="news-account-text">{rest}</p>
    </>
  );
}