import React from 'react';

// ── EVERY TONGUE NOW CARRIES A MARK, CUT BY THE RECORD'S HAND ───────────────────
// Brian, 3 December: "there are small symbols on the language tongue... but only next to a
// few, like Ancient Egyptian and Annunaki... should we do that to them all or are you not for
// a reason? The symbols and marks hit my soul bro."
//
// The reason only five had one was written down and still holds: those five are written in
// systems this record cannot print — hieroglyphs, cuneiform, rongorongo — so the drawing stands
// in for a script that would have arrived as an empty box. Every other tongue was already in its
// own living letters, and the letters were the mark.
//
// But he is right that the list should feel like one hand all the way down, and there is an
// honest way to do it that invents nothing: mark every tongue by the SYSTEM it is written in.
// That is a fact about a tongue, not a symbol invented for a people — Latin, Cyrillic, Arabic,
// Devanagari, Han, Hangul, Ge'ez, Cherokee syllabary, Inuktitut syllabics, Tifinagh, Thaana.
// A tongue whose script is its own (Egyptian, Sumerian, Rongorongo) keeps the deeper mark it
// already had, because there the system and the tongue are the same thing.
//
// Cut to the same rule as every other mark on this record: solid printed masses, nothing drawn
// in a line, and exactly one part in the record's red — the part that is the point. Shapes in
// this file, so they render on every device ever made, at any size, in any tongue.
const FRAME = { viewBox: '0 0 40 40', fill: 'none', 'aria-hidden': 'true' };
const MASS = { fill: 'currentColor', stroke: 'none' };
const RED = { className: 'text-record-mark', fill: 'currentColor', stroke: 'none' };

// Latin — the stem, its foot, and the crossbar in red: the letter this record is written in.
const MarkLatin = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="17" y="5" width="4.2" height="26" {...MASS} />
    <rect x="17" y="15" width="15" height="3.6" {...RED} />
    <rect x="10" y="31" width="18" height="3.4" {...MASS} />
  </svg>
);

// Cyrillic — two stems standing together with the red falling between them.
const MarkCyrillic = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="10" y="6" width="4.2" height="24" {...MASS} />
    <rect x="26" y="6" width="4.2" height="24" {...MASS} />
    <path d="M14.2 25 L30.2 17 L30.2 22 L14.2 30 Z" {...RED} />
  </svg>
);

// Greek — the delta, and the bar that makes it a letter rather than a triangle.
const MarkGreek = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path d="M20 6 L34 32 H6 Z" {...MASS} />
    <rect x="9" y="24" width="22" height="3.6" {...RED} />
  </svg>
);

// Armenian — three strokes of the alphabet's own ladder, the middle one in red.
const MarkArmenian = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="9" y="7" width="4" height="26" {...MASS} />
    <rect x="18" y="7" width="4" height="26" {...RED} />
    <rect x="27" y="7" width="4" height="26" {...MASS} />
    <rect x="9" y="18.4" width="22" height="3.4" {...MASS} />
  </svg>
);

// Georgian — the rounded loop, and the red tail that runs under it.
const MarkGeorgian = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M20 6a11 11 0 1 1 0 22 11 11 0 0 1 0-22Zm0 5.6a5.4 5.4 0 1 0 0 10.8 5.4 5.4 0 0 0 0-10.8Z" {...MASS} />
    <rect x="6" y="30.6" width="28" height="3.6" {...RED} />
  </svg>
);

// Hebrew — the square hand, the lower bar in red.
const MarkHebrew = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="7" y="7" width="26" height="4.2" {...MASS} />
    <rect x="7" y="16" width="4.2" height="16" {...MASS} />
    <rect x="28.8" y="16" width="4.2" height="16" {...MASS} />
    <rect x="7" y="28.6" width="26" height="4.2" {...RED} />
  </svg>
);

// Arabic — the rising stroke, and the dot above it in red: the dot is the whole signature.
const MarkArabic = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="5" y="24.4" width="30" height="4.2" {...MASS} />
    <path d="M9 24.4C13 14.6 24 9.4 35 12.4 L35 17.6 C26 15.4 18.4 19 15.4 24.4 Z" {...MASS} />
    <rect x="19.6" y="3.4" width="5.4" height="5.4" {...RED} />
  </svg>
);

// Syriac — the curve with its two dots beneath, in red: the hand the scrolls were written in.
const MarkSyriac = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="5" y="20.6" width="30" height="4.2" {...MASS} />
    <path d="M9 20.6C12 11.6 24 7.4 34.6 10.6 L34.6 15.8 C26.6 13.4 18.6 16.2 15.4 20.6 Z" {...MASS} />
    <rect x="15" y="28" width="4.4" height="4.4" {...RED} />
    <rect x="23" y="28" width="4.4" height="4.4" {...RED} />
  </svg>
);

// Devanagari — the headstroke that holds the line, the stem hanging from it, the red dot.
const MarkDevanagari = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="4" y="8.4" width="32" height="3.8" {...MASS} />
    <rect x="17.4" y="8.4" width="4" height="20" {...MASS} />
    <rect x="17.4" y="24.4" width="12" height="3.6" {...MASS} />
    <rect x="9" y="12.2" width="4.4" height="4.4" {...RED} />
  </svg>
);

// Bengali — the same headstroke, a rounder stem, and the red in the bowl.
const MarkBengali = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="4" y="8.4" width="32" height="3.8" {...MASS} />
    <rect x="17.4" y="8.4" width="4" height="10" {...MASS} />
    <circle cx="19.4" cy="22" r="6.4" {...MASS} />
    <rect x="6" y="27" width="6.4" height="4" {...RED} />
  </svg>
);

// Gurmukhi — the headstroke with a hook turned under it.
const MarkGurmukhi = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="4" y="8.4" width="32" height="3.8" {...MASS} />
    <rect x="17.4" y="8.4" width="4" height="12" {...MASS} />
    <rect x="11" y="16.4" width="10.4" height="3.6" {...MASS} />
    <rect x="11" y="16.4" width="3.6" height="8" {...MASS} />
    <rect x="24" y="22" width="9" height="3.6" {...RED} />
  </svg>
);

// Gujarati — the headstroke, and a bowl hung from it without a stem.
const MarkGujarati = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="4" y="8.4" width="32" height="3.8" {...MASS} />
    <path d="M13 12.2h14v9a7 7 0 0 1-14 0Z" {...MASS} />
    <rect x="17" y="27" width="6" height="4" {...RED} />
  </svg>
);

// Odia — the headstroke over a rounded roof, the red beneath it.
const MarkOdia = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="4" y="8.4" width="32" height="3.8" {...MASS} />
    <path d="M9 25a11 11 0 0 1 22 0v3.4H9Z" {...MASS} />
    <rect x="16.6" y="30.4" width="6.8" height="4" {...RED} />
  </svg>
);

// Tamil — the loop and the cross-stroke: the letter that opens the alphabet.
const MarkTamil = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="11" y="6.4" width="6" height="27" {...MASS} />
    <rect x="17" y="12" width="12" height="6" {...MASS} />
    <rect x="18" y="18" width="16" height="3.6" {...RED} />
    <rect x="26" y="21.6" width="4" height="12" {...MASS} />
  </svg>
);

// Telugu — the rounded hook with its red mark beneath.
const MarkTelugu = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="11" y="6" width="16" height="4.2" {...MASS} />
    <rect x="11" y="6" width="4.2" height="12" {...MASS} />
    <circle cx="22" cy="22" r="7" {...MASS} />
    <rect x="16.6" y="31" width="6.8" height="3.8" {...RED} />
  </svg>
);

// Kannada — the squared hook, hung with its red mark.
const MarkKannada = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="8" y="7" width="4.2" height="26" {...MASS} />
    <rect x="8" y="7" width="20" height="4.2" {...MASS} />
    <rect x="23.8" y="7" width="4.2" height="13" {...MASS} />
    <rect x="12.2" y="16" width="15.8" height="4.2" {...MASS} />
    <rect x="14" y="30.6" width="12" height="3.6" {...RED} />
  </svg>
);

// Malayalam — the curve that turns back on itself, with the red in the turn.
const MarkMalayalam = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="10" y="6.4" width="4.2" height="16" {...MASS} />
    <rect x="25.8" y="6.4" width="4.2" height="16" {...MASS} />
    <rect x="10" y="22.4" width="20" height="4.2" {...MASS} />
    <rect x="14" y="31" width="12" height="3.6" {...RED} />
  </svg>
);

// Sinhala — the round bowl, the red set under it.
const MarkSinhala = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M20 5.4a11.6 11.6 0 1 1 0 23.2 11.6 11.6 0 0 1 0-23.2Zm0 5.8a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6Z" {...MASS} />
    <rect x="13" y="31" width="14" height="3.8" {...RED} />
  </svg>
);

// Thai — the loop at the head of the letter, and the red that stands beside it.
const MarkThai = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M19 6a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" {...MASS} />
    <rect x="17" y="19.4" width="4.2" height="15" {...MASS} />
    <rect x="8" y="23" width="6.4" height="6.4" {...RED} />
  </svg>
);

// Lao — the same round hand, turned the other way.
const MarkLao = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M21 6a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" {...MASS} />
    <rect x="18.8" y="19.4" width="4.2" height="15" {...MASS} />
    <rect x="26" y="23" width="6.4" height="6.4" {...RED} />
  </svg>
);

// Khmer — the stacked cluster, the red at the foot of it.
const MarkKhmer = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="12" y="5" width="16" height="3.8" {...MASS} />
    <rect x="15" y="10.6" width="10" height="3.8" {...MASS} />
    <rect x="12" y="16.2" width="16" height="3.8" {...MASS} />
    <path d="M10 21.8h20v6.4a10 10 0 0 1-20 0Z" {...MASS} />
    <rect x="17" y="31.6" width="6" height="3.4" {...RED} />
  </svg>
);

// Myanmar — the circle with its tail: the letters are drawn round, not upright.
const MarkMyanmar = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M17 5a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" {...MASS} />
    <rect x="28" y="13" width="7" height="4" {...RED} />
    <rect x="31.4" y="13" width="3.6" height="14" {...MASS} />
  </svg>
);

// Tibetan — the headstroke, the two stems under it, and the red vowel above.
const MarkTibetan = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="5" y="12.4" width="30" height="3.6" {...MASS} />
    <rect x="14" y="16" width="4.4" height="13" {...MASS} />
    <rect x="23" y="16" width="4.4" height="13" {...MASS} />
    <rect x="11" y="29" width="19.4" height="3.6" {...MASS} />
    <rect x="8" y="4.6" width="5" height="5" {...RED} />
  </svg>
);

// Han — two strokes crossing, the red one carried through: the mark every Chinese hand begins with.
const MarkHan = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="5" y="17.6" width="30" height="4.4" {...MASS} />
    <rect x="17.8" y="5" width="4.4" height="30" {...RED} />
    <rect x="9" y="30.4" width="6.4" height="3.4" {...MASS} />
  </svg>
);

// Kana — the stroke, its turn, and the red that ends it.
const MarkKana = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="9" y="7" width="4.4" height="13" {...MASS} />
    <rect x="9" y="16.4" width="15" height="4" {...MASS} />
    <rect x="24" y="16.4" width="4.4" height="12" {...MASS} />
    <rect x="11" y="27" width="6" height="6" {...RED} />
  </svg>
);

// Hangul — a block and the line that opens it: letters built, not drawn.
const MarkHangul = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="6" y="6" width="13" height="4" {...MASS} />
    <rect x="6" y="6" width="4" height="14" {...MASS} />
    <rect x="6" y="16" width="13" height="4" {...MASS} />
    <rect x="15" y="6" width="4" height="14" {...MASS} />
    <rect x="26" y="6" width="4.2" height="22" {...MASS} />
    <rect x="26" y="14.6" width="10" height="3.8" {...RED} />
    <rect x="6" y="27" width="13" height="3.8" {...MASS} />
    <rect x="6" y="33" width="13" height="3.2" {...MASS} />
  </svg>
);

// Ge'ez — the fidel's grid: every letter a shape with its own arm, so the mark is a block of them.
const MarkEthiopic = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="7" y="7" width="4" height="12" {...MASS} />
    <rect x="7" y="7" width="10" height="3.6" {...MASS} />
    <rect x="18" y="7" width="4" height="12" {...MASS} />
    <rect x="18" y="15.4" width="10" height="3.6" {...MASS} />
    <rect x="29" y="7" width="4" height="12" {...MASS} />
    <rect x="7" y="23.4" width="26" height="4" {...RED} />
    <rect x="7" y="30.4" width="18" height="3.4" {...MASS} />
  </svg>
);

// Cherokee — the tall stroke and the loop: a syllabary invented by one man in 1821.
const MarkCherokee = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="8" y="5" width="4.4" height="30" {...MASS} />
    <path fillRule="evenodd" clipRule="evenodd" d="M24 6.4a10.6 10.6 0 1 1 0 21.2 10.6 10.6 0 0 1 0-21.2Zm0 5.2a5.4 5.4 0 1 0 0 10.8 5.4 5.4 0 0 0 0-10.8Z" {...MASS} />
    <rect x="19" y="30.4" width="15" height="4" {...RED} />
  </svg>
);

// Inuktitut and Cree — the syllabics: a triangle standing on its stem, the red the sound inside.
const MarkSyllabics = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path d="M20 5 L32 22 H8 Z" {...MASS} />
    <rect x="17.8" y="22" width="4.4" height="14" {...MASS} />
    <rect x="17" y="12" width="6" height="4" {...RED} />
  </svg>
);

// Tifinagh — the cross the Tuareg have always written, with the red at its centre.
const MarkTifinagh = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="17.8" y="5" width="4.4" height="30" {...MASS} />
    <rect x="5" y="17.8" width="30" height="4.4" {...MASS} />
    <rect x="16.4" y="16.4" width="7.2" height="7.2" {...RED} />
  </svg>
);

// Thaana — the stroke and the dot beneath it: the vowels live under the letters.
const MarkThaana = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="9" y="6" width="4.4" height="20" {...MASS} />
    <rect x="13.4" y="6" width="10" height="4.2" {...MASS} />
    <rect x="13.4" y="6" width="4.2" height="20" {...MASS} />
    <rect x="13.4" y="21.8" width="10" height="4.2" {...MASS} />
    <rect x="17" y="29.6" width="6" height="5" {...RED} />
  </svg>
);

// Coptic — the ankh's own geometry, with the red at the crossing.
const MarkCoptic = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M20 4.4a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2Zm0 3.6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" {...MASS} />
    <rect x="17.8" y="17.6" width="4.4" height="18.4" {...MASS} />
    <rect x="8" y="19.4" width="24" height="4.2" {...RED} />
  </svg>
);

// Phoenician — the angular abjad: straight strokes only, the red carried on one of them.
const MarkPhoenician = ({ size = 15, className = '' }) => (
  <svg {...FRAME} width={size} height={size} className={className}>
    <rect x="8" y="6" width="4.4" height="28" {...MASS} />
    <rect x="12.4" y="6" width="12" height="4.4" {...MASS} />
    <rect x="12.4" y="19.4" width="12" height="4.4" {...RED} />
    <rect x="24.4" y="6" width="4.4" height="26" {...MASS} />
  </svg>
);

export const SCRIPT_MARKS = {
  latin: MarkLatin,
  cyrillic: MarkCyrillic,
  greek: MarkGreek,
  armenian: MarkArmenian,
  georgian: MarkGeorgian,
  hebrew: MarkHebrew,
  arabic: MarkArabic,
  syriac: MarkSyriac,
  devanagari: MarkDevanagari,
  bengali: MarkBengali,
  gurmukhi: MarkGurmukhi,
  gujarati: MarkGujarati,
  odia: MarkOdia,
  tamil: MarkTamil,
  telugu: MarkTelugu,
  kannada: MarkKannada,
  malayalam: MarkMalayalam,
  sinhala: MarkSinhala,
  thai: MarkThai,
  lao: MarkLao,
  khmer: MarkKhmer,
  myanmar: MarkMyanmar,
  tibetan: MarkTibetan,
  han: MarkHan,
  kana: MarkKana,
  hangul: MarkHangul,
  ethiopic: MarkEthiopic,
  cherokee: MarkCherokee,
  syllabics: MarkSyllabics,
  tifinagh: MarkTifinagh,
  thaana: MarkThaana,
  coptic: MarkCoptic,
  phoenician: MarkPhoenician,
};