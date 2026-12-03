import React, { useState } from 'react';
import Inscription from './Inscription';
import { writeName, scriptFor, SCRIPTS } from './inscriptionWriter';

// ── WHAT THE RECORD CAN HONESTLY DO IN AN OLD SCRIPT ─────────────────────────
// Shown inside the tongue picker the moment a tongue with an old script is chosen — because
// choosing Babylonian and finding the whole page still in English is what made Brian ask, on
// 3 December, whether the record had broken. It has not. The record will not set a page of
// English into a script that cannot spell it, and it will not invent signs to fill the gap.
// What it can do is cut a name, which is exactly what a scribe did with a name that was not
// his own — in real signs, with the reading printed underneath for anyone who wants to check.
export default function AncientNameBand({ theme, code }) {
  const { divide, dim, field } = theme;
  const [name, setName] = useState('');
  const key = scriptFor(code);
  if (!key) return null;
  const script = SCRIPTS[key];
  const written = writeName(code, name);

  return (
    <div className={`flex-shrink-0 px-3 py-2.5 border-b ${divide}`}>
      <p className={`text-[9px] font-black font-mono uppercase tracking-[0.18em] ${dim}`}>
        A name, cut in {script.label}
      </p>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Type a name — yours, or the record's"
        aria-label={`A name to cut in ${script.label}`}
        autoComplete="off"
        spellCheck={false}
        className={`mt-1.5 w-full border px-2 py-2 min-h-[38px] text-[16px] sm:text-[12px] font-mono outline-none ${field}`}
      />
      {written ? (
        <div className="mt-2 flex justify-center"><Inscription written={written} size={28} /></div>
      ) : (
        <p className={`mt-1.5 text-[10.5px] leading-relaxed ${dim}`}>{script.note}</p>
      )}
      {written && written.missing > 0 && (
        <p className={`mt-1.5 text-[10px] leading-relaxed ${dim}`}>
          {written.missing === 1 ? 'One sound' : `${written.missing} sounds`} in this name {written.missing === 1 ? 'has' : 'have'} no sign
          in this script, so {written.missing === 1 ? 'it is' : 'they are'} left out rather than invented.
        </p>
      )}
      {written && <p className={`mt-1.5 text-[10.5px] leading-relaxed ${dim}`}>{script.note}</p>}
    </div>
  );
}