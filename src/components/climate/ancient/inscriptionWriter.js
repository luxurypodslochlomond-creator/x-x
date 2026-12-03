// ── WRITING A NAME IN A SCRIPT THAT CAN HONESTLY WRITE IT ─────────────────────
// One rule for every old script on the record: the signs are real, the method is the method
// the scribes used, and the reading is printed underneath so anyone can check it. Nothing
// here asks a model for anything — the whole thing is a table lookup, so the same name gives
// the same inscription on every device, today and in ten years.
import { writeBySound as writeEgyptian, isEgyptianTongue } from './egyptianSigns.js';
import { PHOENICIAN, ARAMAIC, UGARITIC, OLD_PERSIAN, CUNEIFORM } from './scriptTables.js';

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

// English spellings folded to the sounds these scripts actually had. A name is written by
// sound, so "ph" is p, "sh" is one consonant, and a double letter is one letter.
const FOLD = [
  [/sh/g, 'š'], [/th/g, 't'], [/kh/g, 'h'], [/ch/g, 'k'], [/ph/g, 'f'],
  [/ck/g, 'k'], [/qu/g, 'q'], [/ll/g, 'l'], [/ss/g, 's'], [/ee/g, 'i'],
  [/oo/g, 'u'], [/ou/g, 'u'], [/ai/g, 'a'], [/ay/g, 'a'],
];

export function fold(name) {
  let text = String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  FOLD.forEach(([from, to]) => { text = text.replace(from, to); });
  return text.replace(/[^a-zšḥṭṣḫḏꜥꜣ -]/g, '');
}

// ── THE THREE ALPHABETS OF CONSONANTS ─────────────────────────────────────────
// Phoenician, Aramaic and Ugaritic write consonants. A vowel is not written at all, which is
// not a gap in the record's work — it is what the script does, and a name written with vowels
// invented for it would be a different name. A word that opens on a vowel opens on aleph,
// which is exactly what a scribe did.
const ABJAD_LETTERS = {
  phoenician: { ʾ: 'alf', b: 'bet', g: 'gaml', d: 'delt', h: 'het', w: 'wau', z: 'zai', ḥ: 'het', ṭ: 'tet', y: 'yod', k: 'kaf', l: 'lamd', m: 'mem', n: 'nun', s: 'semk', ʿ: 'ain', p: 'pe', ṣ: 'sade', q: 'qof', r: 'rosh', š: 'shin', t: 'tau' },
  aramaic: { ʾ: 'aleph', b: 'beth', g: 'gimel', d: 'daleth', h: 'he', w: 'waw', z: 'zayin', ḥ: 'heth', ṭ: 'teth', y: 'yodh', k: 'kaph', l: 'lamedh', m: 'mem', n: 'nun', s: 'samekh', ʿ: 'ayin', p: 'pe', ṣ: 'sadhe', q: 'qoph', r: 'resh', š: 'shin', t: 'taw' },
  ugaritic: { ʾ: 'alpa', b: 'beta', g: 'gamla', d: 'delta', h: 'ho', w: 'wo', z: 'zeta', ḥ: 'hota', ṭ: 'tet', y: 'yod', k: 'kaf', l: 'lamda', m: 'mem', n: 'nun', s: 'samka', ʿ: 'ain', p: 'pu', ṣ: 'sade', q: 'qopa', r: 'rasha', š: 'shin', t: 'to' },
};

// The Latin letters a reader types, and the sound each one is taken to be.
const SOUND_OF = {
  a: 'ʾ', b: 'b', c: 'k', d: 'd', e: 'ʾ', f: 'p', g: 'g', h: 'h', i: 'ʾ', j: 'y', k: 'k',
  l: 'l', m: 'm', n: 'n', o: 'ʾ', p: 'p', q: 'q', r: 'r', s: 's', t: 't', u: 'w', v: 'w',
  w: 'w', x: 's', y: 'y', z: 'z', š: 'š', ḥ: 'ḥ', ṭ: 'ṭ', ṣ: 'ṣ', ḫ: 'ḥ', ḏ: 'z', ʿ: 'ʿ',
};

function writeAbjad(name, table, key) {
  const letters = ABJAD_LETTERS[key];
  const text = fold(name);
  const signs = [];
  let first = true;
  for (const letter of text) {
    if (letter === ' ' || letter === '-') { first = true; continue; }
    if (VOWELS.has(letter)) {
      // A word that opens on a vowel needs a seat: aleph. Inside a word the vowel is simply
      // not written, because these scripts do not write it.
      if (first) { const seat = table[letters['ʾ']]; if (seat) signs.push({ ...seat, sound: 'ʾ' }); }
      first = false;
      continue;
    }
    const sound = SOUND_OF[letter];
    const signName = sound && letters[sound];
    const sign = signName && table[signName];
    if (sign) signs.push({ ...sign, sound });
    first = false;
  }
  return { signs, missing: 0 };
}

// ── THE TWO SYLLABARIES ──────────────────────────────────────────────────────
// Cuneiform and Old Persian write whole syllables. The writer takes the longest sign it can
// at each point, and where a consonant has no vowel after it, it uses that consonant's sign
// with the inherent a — the same compromise a scribe made, not an invention of this record.
function writeSyllabary(name, table) {
  const text = fold(name).replace(/[ -]/g, '');
  const signs = [];
  const missing = [];
  let i = 0;
  while (i < text.length) {
    let hit = null;
    let take = 0;
    for (const len of [3, 2, 1]) {
      const chunk = text.slice(i, i + len);
      if (chunk.length === len && table[chunk]) { hit = { ...table[chunk], sound: chunk }; take = len; break; }
    }
    if (!hit) {
      const soft = VOWELS.has(text[i]) ? null : table[`${text[i]}a`];
      if (soft) { hit = { ...soft, sound: `${text[i]}a`, softened: true }; take = 1; }
    }
    if (hit) { signs.push(hit); i += take; } else { missing.push(text[i]); i += 1; }
  }
  return { signs, missing: missing.length };
}

// ── WHAT EACH TONGUE IS WRITTEN IN ───────────────────────────────────────────
export const SCRIPTS = {
  egyptian: {
    label: 'Egyptian hieroglyphs', font: 'Noto Sans Egyptian Hieroglyphs', frame: 'cartouche',
    method: 'alphabetic',
    note: 'Egyptian had no letters for the vowels, so they ride on the reed and the chick, as the museum charts have it.',
  },
  cuneiform: {
    label: 'Cuneiform', font: 'Noto Sans Cuneiform', frame: 'tablet',
    method: 'syllabic',
    note: 'Written syllable by syllable, the way Sumerian, Akkadian, Babylonian and Hittite were written. A consonant with no vowel after it takes the sign with the inherent a.',
  },
  oldPersian: {
    label: 'Old Persian cuneiform', font: 'Noto Sans Old Persian', frame: 'tablet',
    method: 'syllabic',
    note: 'The syllabary cut at Behistun: consonants with their vowels, and the inherent a where a cluster would fall.',
  },
  phoenician: {
    label: 'Phoenician', font: 'Noto Sans Phoenician', frame: 'line',
    method: 'abjad',
    note: 'An alphabet of consonants only. The vowels are not written here, because the scribes did not write them — and a vowel invented for the sake of the eye would be a different name.',
  },
  aramaic: {
    label: 'Imperial Aramaic', font: 'Noto Sans Imperial Aramaic', frame: 'line',
    method: 'abjad',
    note: 'An alphabet of consonants only, the script of the empire’s own letters. The vowels are not written, because they were not written.',
  },
  ugaritic: {
    label: 'Ugaritic', font: 'Noto Sans Ugaritic', frame: 'tablet',
    method: 'abjad',
    note: 'Thirty signs cut in clay at Ras Shamra, consonants only. Where Ugaritic writes ʾa, ʾi and ʾu as signs of their own, this record leaves the vowels alone rather than guessing which seat was meant.',
  },
};

const TONGUES = {
  egyptian: ['egy', 'hieroglyph', 'hieroglyphs', 'ancient egyptian', 'middle egyptian', 'egyptian'],
  cuneiform: ['sux', 'akk', 'bab', 'hit', 'annunaki', 'sumerian', 'akkadian', 'babylonian', 'hittite', 'cuneiform'],
  oldPersian: ['peo', 'old persian', 'persian cuneiform'],
  phoenician: ['phn', 'phoenician'],
  aramaic: ['arc', 'aramaic', 'imperial aramaic'],
  ugaritic: ['uga', 'ugaritic'],
};

/** Which writing a tongue is written in, or null where the record cannot honestly write it. */
export function scriptFor(code) {
  const asked = String(code || '').trim().toLowerCase();
  if (isEgyptianTongue(asked)) return 'egyptian';
  for (const [key, codes] of Object.entries(TONGUES)) if (codes.includes(asked)) return key;
  return null;
}

/** A name, written in the tongue's own script. Null when the record will not fake it. */
export function writeName(code, name) {
  const key = scriptFor(code);
  if (!key || !String(name || '').trim()) return null;
  const script = SCRIPTS[key];
  if (key === 'egyptian') {
    const signs = writeEgyptian(name).map((s) => ({ ch: s.ch, name: s.gardiner, sound: s.sound }));
    return { key, script, signs, missing: 0, reading: signs.map((s) => s.sound).join('-') };
  }
  const table = { cuneiform: CUNEIFORM, oldPersian: OLD_PERSIAN, phoenician: PHOENICIAN, aramaic: ARAMAIC, ugaritic: UGARITIC }[key];
  const written = script.method === 'abjad' ? writeAbjad(name, table, key) : writeSyllabary(name, table);
  return {
    key, script, signs: written.signs, missing: written.missing,
    reading: written.signs.map((s) => s.sound).join('-'),
  };
}