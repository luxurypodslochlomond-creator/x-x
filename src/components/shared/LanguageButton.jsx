import React from 'react';
import '@/components/climate/record-navigator.css';
import TonguePicker from '@/components/climate/TonguePicker';
import { useSiteLanguage } from '@/components/shared/SiteLanguage';

// ── ONE TONGUE, ONE DOOR, EVERYWHERE ────────────────────────────────────────────
// Brian, 8 December: "why we not using climate tongue coolasfuck on uf51 etc… the climate
// tongue design makes more sense to me." He was right, and there was never a reason: both
// doors already read and write the same choice, off the same storage key, from the same
// list of every tongue. Only the clothes differed — this one was written first, in plain
// monospace boxes, and the record's came later with the drawn mouth, the search that
// answers to a place as well as a tongue, and the red-on-yellow signal.
//
// So the platform's door is the record's door now: the same mark, the same list, the same
// panel. It keeps this file's name and its `tone`, so every place that already shows it —
// the nav, the SORTED header, CB51, PetSounds51, Learn51 — gets the better door without
// being touched. The mark takes its ink from whatever it is standing on: dark on paper,
// bone on a dark header. A tongue is never translated, so the whole door is marked
// data-no-translate: the reader must always be able to read their way back out.
export default function LanguageButton({ tone = 'dark', size = 22 }) {
  const { lang, autoLang, setLanguage, translating } = useSiteLanguage();
  const dark = tone === 'dark';

  return (
    <div
      data-no-translate
      className={`flex items-center gap-1 ${
        dark
          ? 'text-[#efe7d6] [&_.rec-tongue-mark]:text-[#efe7d6] [&_.rec-tongue-mark:hover]:text-[#ffd447]'
          : 'text-[#1a1612]'
      }`}
    >
      <TonguePicker
        lang={lang}
        detected={autoLang}
        onChange={setLanguage}
        tone={dark ? 'ink' : 'paper'}
        size={size}
        inline
      />
      {translating && <span className="animate-pulse text-[10px] leading-none">·</span>}
    </div>
  );
}