import React, { useEffect } from 'react';
import { writeBySound, readingOf } from './egyptianSigns';

// ── THE FONT, LOADED ONLY WHEN A CARTOUCHE IS ON THE PAGE ──────────────────────
// The signs are real characters, not pictures, so they need a font that has them. Most
// phones and Macs ship without one; Windows has Segoe UI Historic. Noto Sans Egyptian
// Hieroglyphs is the free font that covers the block everywhere, and it is fetched the first
// time a cartouche is actually shown — never on a page that has no hieroglyphs on it, because
// a font nobody reads is a weight every reader pays for.
const FONT_ID = 'record-hieroglyph-font';
const FONT_HREF = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Egyptian+Hieroglyphs&display=swap';

function useHieroglyphFont() {
  useEffect(() => {
    if (document.getElementById(FONT_ID)) return;
    const link = document.createElement('link');
    link.id = FONT_ID;
    link.rel = 'stylesheet';
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }, []);
}

const FACE = '"Noto Sans Egyptian Hieroglyphs", "Segoe UI Historic", "Noto Sans Symbols 2", serif';

/**
 * A name cut the way a scribe cut a foreign name: by sound, inside a cartouche.
 * Every sign carries its Gardiner number underneath, so the whole thing can be checked
 * against a sign list without trusting the record for a moment.
 */
export default function Cartouche({ name = '', size = 34, showReading = true, className = '' }) {
  useHieroglyphFont();
  const signs = writeBySound(name);
  if (!signs.length) return null;
  return (
    <figure className={`inline-flex flex-col items-center gap-1.5 ${className}`}>
      <div className="flex items-end gap-1 border-2 border-record-ink rounded-full px-4 pt-2 pb-1.5">
        {signs.map((s, i) => (
          <span key={`${s.gardiner}-${i}`} className="flex flex-col items-center gap-0.5">
            <span
              style={{ fontFamily: FACE, fontSize: size, lineHeight: 1.1 }}
              title={`${s.gardiner} · ${s.name} · ${s.sound}`}
            >{s.ch}</span>
            <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-record-muted">{s.gardiner}</span>
          </span>
        ))}
      </div>
      {showReading && (
        <figcaption className="text-center">
          <span data-no-translate className="block font-mono text-[11px] tracking-[0.14em] text-record-ink">{readingOf(signs)}</span>
          <span className="block mt-0.5 text-[10px] leading-snug text-record-muted">read by sound · signs from the Unicode sign list</span>
        </figcaption>
      )}
    </figure>
  );
}