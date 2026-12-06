import React from 'react';
import { Link } from 'react-router-dom';

// ── THE WORDS YOU TYPED, PUT TO WORK ────────────────────────────────────────────
// A 404 that only apologises is a wall. This one takes the words in the broken address
// and hands them to the record's own on-device search — the same index the search room
// uses, read straight from the tables, with nothing between the reader and it. So a
// mistyped address comes back with whatever the record actually holds on the subject,
// which is more useful than a picture of a lost astronaut.
//
// It says "nothing" plainly when there is nothing. A record that printed "did you mean"
// over an empty result would be doing the exact thing it refuses to do elsewhere.
export default function WhatItFound({ state, picks }) {
  if (state === 'idle' || state === 'looking') {
    return (
      <section className="border-t border-[#1a1612]/15 pt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6258]">
          Looking through the record for those words…
        </p>
      </section>
    );
  }

  if (state === 'nothing') {
    return (
      <section className="border-t border-[#1a1612]/15 pt-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6258] mb-2">
          What the record has instead
        </p>
        <p className="text-sm leading-relaxed text-[#1a1612]/80">
          Nothing answers to those words either, so this is almost certainly a typo or an
          address from somewhere else. Everything real is behind the five doors below.
        </p>
      </section>
    );
  }

  return (
    <section className="border-t border-[#1a1612]/15 pt-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6258] mb-3">
        What the record has instead · {picks.length} {picks.length === 1 ? 'thing' : 'things'}
      </p>
      <ul className="divide-y divide-[#1a1612]/10">
        {picks.map((pick) => (
          <li key={pick.href}>
            <Link to={pick.href} className="group flex items-start gap-3 py-3">
              <span className="font-mono text-[9px] font-black tracking-[0.16em] text-[#b3261e] pt-1 w-[68px] flex-shrink-0">
                {pick.kind}
              </span>
              <span className="text-sm font-bold leading-snug text-[#1a1612] group-hover:text-[#b3261e] transition-colors">
                {pick.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}