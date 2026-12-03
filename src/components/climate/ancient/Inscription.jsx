import React, { useEffect } from 'react';

// ── THE FONT, FETCHED ONLY WHEN A SCRIPT IS ACTUALLY ON THE PAGE ───────────────
// The signs are real characters, so they need a font that carries them. Most phones and Macs
// ship without one for these blocks; Noto's script faces are free and cover every block used
// here. Each is fetched the first time its script is shown, and never on a page that has no
// inscription on it, because a font nobody reads is a weight every reader pays for.
const FONTS = {
  egyptian: 'Noto Sans Egyptian Hieroglyphs',
  cuneiform: 'Noto Sans Cuneiform',
  oldPersian: 'Noto Sans Old Persian',
  phoenician: 'Noto Sans Phoenician',
  aramaic: 'Noto Sans Imperial Aramaic',
  ugaritic: 'Noto Sans Ugaritic',
};

function useScriptFont(key) {
  useEffect(() => {
    const family = FONTS[key];
    if (!family) return;
    const id = `record-script-font-${key}`;
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}&display=swap`;
    document.head.appendChild(link);
  }, [key]);
}

// A cartouche for the Egyptian, a tablet edge for the scripts cut in clay, a rule under the
// alphabets — three frames, because a hieroglyph is not a cuneiform sign and the page should
// not pretend they sit on the same kind of object.
const FRAMES = {
  cartouche: 'border-2 border-record-ink rounded-full px-4 pt-2 pb-1.5',
  tablet: 'border-2 border-record-ink rounded-sm px-3 pt-2 pb-1.5',
  line: 'border-b-2 border-record-ink px-1 pt-2 pb-1.5',
};

/**
 * One inscription: the signs, the name each sign carries in the standard, and the reading
 * underneath. The sign names are printed small under every sign because that is what makes
 * the thing checkable — a reader with a sign list can verify the whole name in one pass
 * without trusting the record for a moment.
 */
export default function Inscription({ written, size = 30 }) {
  const key = written?.key;
  useScriptFont(key);
  if (!written || !written.signs.length) return null;
  const face = `"${FONTS[key]}", "Segoe UI Historic", "Noto Sans Symbols 2", serif`;
  return (
    <figure className="inline-flex flex-col items-center gap-1.5 max-w-full">
      <div className={`flex items-end gap-1 max-w-full overflow-x-auto ${FRAMES[written.script.frame] || FRAMES.line}`}>
        {written.signs.map((sign, index) => (
          <span key={`${sign.name}-${index}`} className="flex flex-col items-center gap-0.5">
            <span style={{ fontFamily: face, fontSize: size, lineHeight: 1.15 }} title={`${sign.name} · ${sign.sound}`}>
              {sign.ch}
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.06em] text-record-muted whitespace-nowrap">
              {sign.name}
            </span>
          </span>
        ))}
      </div>
      <figcaption className="text-center">
        <span data-no-translate className="block font-mono text-[11px] tracking-[0.12em] text-record-ink break-all">
          {written.reading}
        </span>
        <span className="block mt-0.5 text-[10px] leading-snug text-record-muted">
          signs from the Unicode sign list · the reading is printed so it can be checked
        </span>
      </figcaption>
    </figure>
  );
}