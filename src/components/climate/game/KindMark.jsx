import React from 'react';

// ── THREE MARKS A CHILD CAN READ WITHOUT READING ────────────────────────────────
// The doors are the whole game, and a five-year-old cannot read "Problem" yet. So each
// door carries one chunky mark: a crack in a disc for a problem, a sprout for a fix, an
// arrow that gets up and goes for something you can do. Drawn in the record's own hand,
// never an emoji, and never a borrowed icon set.
const PATHS = {
  problem: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M13.5 3.6 10.2 9l3.4 2.2-3.6 4.3 3.1 4.9" />
    </>
  ),
  fix: (
    <>
      <path d="M12 21v-8.5" />
      <path d="M12 12.5c0-4 2.6-6.6 6.5-6.9.2 3.9-2.4 6.6-6.5 6.9Z" />
      <path d="M12 15c-3.4 0-5.6-2.2-5.9-5.8 3.3.2 5.6 2.3 5.9 5.8Z" />
    </>
  ),
  action: (
    <>
      <path d="M4 17.5c3.2 0 4.4-2.4 4.4-5.2V6.4" />
      <path d="M8.4 8.6 5.2 5.4M8.4 8.6l3.2-3.2" />
      <path d="M12.6 17.6h7.2M16.4 14l3.4 3.6-3.4 3.6" />
    </>
  ),
};

export default function KindMark({ kind, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[kind] || PATHS.action}
    </svg>
  );
}