import React from 'react';

// The head of a card: who it is for, why the room is empty, and what is promised — in that
// order, because a musician's first question is "why is there nothing to hear", and a card
// that answered anything else first would be dodging it.
export default function SoundCardHead({ card }) {
  return (
    <header className="border-b border-[#141210]/20 pb-6">
      <p className="font-mono text-[9px] font-black uppercase tracking-[0.22em] text-[#b3261e]">
        A card for one hand · {card.role}
      </p>
      <h1 className="mt-3 text-[2.4rem] sm:text-5xl font-black leading-[0.92] tracking-tight text-[#141210]">
        {card.name}
      </h1>
      <p className="mt-4 text-[15px] sm:text-base font-bold leading-snug text-[#141210]">
        {card.statement}
      </p>
      <ul className="mt-5 space-y-2">
        {card.promises.map((line) => (
          <li key={line} className="flex gap-2 text-[12px] leading-relaxed text-[#5a5246]">
            <span className="font-mono text-[#b3261e] flex-shrink-0">—</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </header>
  );
}