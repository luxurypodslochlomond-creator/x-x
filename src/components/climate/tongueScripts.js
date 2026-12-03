// ── WHICH SYSTEM EACH TONGUE IS WRITTEN IN ──────────────────────────────────────
// Brian, 3 December: the marks hit his soul, and only five tongues had one. The honest way to
// give every tongue a mark is not to invent a symbol per people — that would be the record
// drawing somebody's identity for them — but to mark the SYSTEM the tongue is written in.
// A script is a fact about a tongue, checkable, and it is the same fact for a whole family.
//
// Where a tongue's script is its own — Egyptian, Sumerian, Akkadian, Babylonian, Hittite, Old
// Persian, Rongorongo, Annunaki — the deeper mark it already carried wins, and this file has
// nothing to say about it. tongueMarks.jsx checks its own marks first.
//
// Latin is the default because most of this list is written in it, and because a tongue that
// has been romanised still deserves a mark rather than a gap.
const BY_SCRIPT = {
  cyrillic: ['ru', 'uk', 'be', 'bg', 'mk', 'sr', 'kk', 'ky', 'tg', 'mn', 'tt', 'ce', 'ba', 'cv', 'sah', 'os', 'av', 'rue'],
  greek: ['el', 'grc'],
  armenian: ['hy'],
  georgian: ['ka'],
  hebrew: ['he', 'yi'],
  arabic: ['ar', 'arz', 'fa', 'ur', 'ps', 'ks', 'sd', 'ug', 'ku', 'bal', 'pnb'],
  syriac: ['arc'],
  devanagari: ['hi', 'mr', 'ne', 'bho', 'mai', 'awa', 'hne', 'sa'],
  bengali: ['bn', 'as', 'syl'],
  gurmukhi: ['pa'],
  gujarati: ['gu'],
  odia: ['or'],
  tamil: ['ta'],
  telugu: ['te'],
  kannada: ['kn'],
  malayalam: ['ml'],
  sinhala: ['si'],
  thai: ['th'],
  lao: ['lo'],
  khmer: ['km'],
  myanmar: ['my'],
  tibetan: ['bo'],
  han: ['zh', 'zh-TW', 'yue', 'nan', 'wuu', 'hak', 'cjy', 'hsn', 'gan'],
  kana: ['ja'],
  hangul: ['ko'],
  ethiopic: ['am', 'ti'],
  cherokee: ['chr'],
  syllabics: ['iu', 'cr'],
  tifinagh: ['zgh'],
  thaana: ['dv'],
  coptic: ['cop'],
  phoenician: ['phn'],
};

// Keys are folded to lower case on the way in, because the codes are asked for in lower case —
// 'zh-TW' would otherwise miss and Traditional Chinese would wear the Latin mark.
const LOOKUP = Object.entries(BY_SCRIPT).reduce((all, [script, codes]) => {
  codes.forEach((code) => { all[String(code).toLowerCase()] = script; });
  return all;
}, {});

export function scriptOf(code) {
  return LOOKUP[String(code || '').toLowerCase()] || 'latin';
}