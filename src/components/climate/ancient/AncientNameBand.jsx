import React, { useState } from 'react';
import Cartouche from './Cartouche';

// ── WHAT THE RECORD CAN HONESTLY DO IN HIEROGLYPHS ────────────────────────────
// Shown inside the tongue picker, under the search field, the moment Ancient Egyptian is
// chosen — because choosing it and finding the whole page still in English is what made
// Brian ask, on 3 December, whether the record had broken. It has not: the record will not
// set a page of English into a script it cannot spell it in. What it can do is cut a name,
// which is exactly what a scribe did with a name that was not Egyptian, and it does that
// with real signs and prints the reading for anyone who wants to check it.
export default function AncientNameBand({ theme }) {
  const { divide, dim, field } = theme;
  const [name, setName] = useState('');
  return (
    <div className={`flex-shrink-0 px-3 py-2.5 border-b ${divide}`}>
      <p className={`text-[9px] font-black font-mono uppercase tracking-[0.18em] ${dim}`}>
        A name, cut the way a scribe cut a foreign name
      </p>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Type a name — yours, or the record's"
        aria-label="A name to cut in hieroglyphs"
        autoComplete="off"
        spellCheck={false}
        className={`mt-1.5 w-full border px-2 py-2 min-h-[38px] text-[16px] sm:text-[12px] font-mono outline-none ${field}`}
      />
      {name.trim() ? (
        <div className="mt-2 flex justify-center"><Cartouche name={name} size={30} /></div>
      ) : (
        <p className={`mt-1.5 text-[10.5px] leading-relaxed ${dim}`}>
          Egyptian had no letters for these sounds, so the vowels ride on the reed and the chick,
          as the museum charts have it. Nothing on this page is invented: each sign is the sign
          the sign list gives, and its number is printed under it.
        </p>
      )}
    </div>
  );
}