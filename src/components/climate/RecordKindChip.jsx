import React from 'react';

// ── THE ENTRY'S KIND, SAID ONCE ────────────────────────────────────────────────
// Brian, 13 December: "back more prominent than crisis or solution bro feels not thought
// about". He was reading the top of the page correctly. The way out was a 44px button with a
// two-pixel ink border and a word on it, sitting over the one thing on the plate that says
// what kind of entry this is — which was set at ten pixels in mono, the size of a form label.
// The page was shouting its exit and whispering its subject.
//
// So the kind is one object, defined once, and it is the loudest thing on the plate: solid in
// the entry's own colour, a two-pixel ink edge, and type big enough to read at arm's length.
// The way out is a small quiet square in the corner. A reader should always know what they
// opened before they know how to leave it.
export default function RecordKindChip({ isSolution, className = '' }) {
  return (
    <span
      className={`inline-block w-fit border-2 border-[#141210] px-2.5 py-1.5 font-mono text-[11px] font-black uppercase leading-none tracking-[0.18em] ${
        isSolution ? 'bg-record-botanical text-record-paper' : 'bg-record-red text-record-paper'
      } ${className}`}
    >
      {isSolution ? 'Solution' : 'Crisis'}
    </span>
  );
}