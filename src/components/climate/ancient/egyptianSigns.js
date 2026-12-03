// ── THE SIGNS THEMSELVES ──────────────────────────────────────────────────────
// Brian, 3 December: "we do have hieroglyphics bro, people know how to translate them so we
// should be able to bro … I noticed before we could a bit." He is right that the script is
// readable — and the record can do one honest thing with it, which is this.
//
// Every character below is a real Egyptian hieroglyph. None of them was typed from memory or
// drawn by the record: each was looked up by its Gardiner number in the Unicode Character
// Database (Egyptian Hieroglyphs, U+13000–U+1342F) and is written here by code point, so the
// sign in the browser is the sign in the sign list. A wrong sign on a wall is worse than no
// sign, because a reader who cannot check it would take it for the record's word.
//
// What this writes is the convention museums have used for two centuries to write a modern
// name: by sound, one sign to a consonant, the vowels carried by the nearest reed or chick,
// enclosed in a cartouche as a scribe enclosed a foreign name. It is NOT a translation into
// Egyptian, and it never claims to be. Every sign carries its Gardiner number and its sound
// underneath, so a scholar can check the whole thing in one pass — which is the door the
// record wants open for the Egyptologist who has offered to read for it.
//
// What it deliberately does not do: set a whole page of English into hieroglyphs. Egyptian
// has no words for most of what this record says, and a model filling that gap would be
// inventing an inscription. The record would rather write one true name than a false page.

const sign = (cp, gardiner, sound, name) => ({
  ch: String.fromCodePoint(cp), gardiner, sound, name,
});

// The consonants, each the sign the sign lists give it.
const VULTURE = sign(0x13000, 'A1', 'ꜣ', 'vulture');
const REED = sign(0x131CB, 'M17', 'j', 'reed');
const CHICK = sign(0x13171, 'G43', 'w', 'quail chick');
const OWL = sign(0x13153, 'G17', 'm', 'owl');
const WATER = sign(0x13216, 'N35', 'n', 'water');
const MOUTH = sign(0x1308B, 'D21', 'r', 'mouth');
const LOAF = sign(0x133CF, 'X1', 't', 'loaf of bread');
const BASKET = sign(0x133A1, 'V31', 'k', 'basket with a handle');
const CLOTH = sign(0x132F4, 'S29', 's', 'folded cloth');
const FOREARM = sign(0x1309D, 'D36', 'ꜥ', 'forearm');
const VIPER = sign(0x13191, 'I9', 'f', 'horned viper');
const FOOT = sign(0x130C0, 'D58', 'b', 'foot');
const STOOL = sign(0x132AA, 'Q3', 'p', 'stool');
const HAND = sign(0x130A7, 'D46', 'd', 'hand');
const BOLT = sign(0x13283, 'O34', 'z', 'door bolt');
const SHELTER = sign(0x13254, 'O4', 'h', 'reed shelter');
const WICK = sign(0x1339B, 'V28', 'ḥ', 'wick of twisted flax');
const LION = sign(0x130ED, 'E23', 'l', 'lion');
const STAND = sign(0x133BC, 'W11', 'g', 'jar stand');
const HILL = sign(0x1320E, 'N29', 'q', 'hill');
const POOL = sign(0x13219, 'N37', 'š', 'garden pool');
const DRILL = sign(0x13351, 'U28', 'ḏ', 'fire drill');

// Three whole words the record can spell without guessing, for the same reason: each is a
// single sign whose reading is not in dispute.
export const WORDS = {
  life: sign(0x132F9, 'S34', 'ꜥnḫ', 'ankh — “life”'),
  good: sign(0x13124, 'F35', 'nfr', 'heart and windpipe — “good, beautiful”'),
  sun: sign(0x131F3, 'N5', 'rꜥ', 'sun — “Rê, day”'),
  eye: sign(0x13079, 'D4', 'jr', 'eye — “to see”'),
  house: sign(0x13254, 'O4', 'pr', 'reed shelter — “house”'),
};

// A letter to a sign, the way the museum charts do it. Vowels have no signs of their own in
// Egyptian, so they are carried by the reed (j) and the chick (w), which is what those signs
// were for. Where English has two letters for one sound (c, q, x, v) the nearest Egyptian
// consonant is used, and the reading underneath says so.
const LETTERS = {
  a: VULTURE, b: FOOT, c: BASKET, d: HAND, e: REED, f: VIPER, g: STAND, h: SHELTER,
  i: REED, j: REED, k: BASKET, l: LION, m: OWL, n: WATER, o: CHICK, p: STOOL,
  q: HILL, r: MOUTH, s: CLOTH, t: LOAF, u: CHICK, v: VIPER, w: CHICK, x: CLOTH,
  y: REED, z: BOLT, ' ': null, '-': null, "'": null,
};

// Accents and digraphs are folded to the letters Egyptian actually had: sh, th, kh and ch
// become the single consonant nearest to them rather than two signs pretending to be one.
const FOLD = [
  [/sh/g, 'š'], [/th/g, 't'], [/kh/g, 'h'], [/ch/g, 'k'], [/ph/g, 'f'], [/ck/g, 'k'],
  [/qu/g, 'q'], [/ll/g, 'l'], [/ss/g, 's'], [/ee/g, 'i'], [/oo/g, 'u'],
];

const EXTRA = { 'š': POOL, 'ḥ': WICK, 'ḏ': DRILL, 'ꜥ': FOREARM, 'ꜣ': VULTURE };

/**
 * A name, by sound. Returns one entry per sign, each carrying the letter it stands for, the
 * sign itself, its Gardiner number and its sound — so the page can print the reading under
 * the cartouche and a scholar can check every sign without leaving the record.
 */
export function writeBySound(name) {
  let text = String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  FOLD.forEach(([from, to]) => { text = text.replace(from, to); });
  const out = [];
  for (const letter of text) {
    const found = EXTRA[letter] || LETTERS[letter];
    if (!found) continue;
    out.push({ letter, ...found });
  }
  return out;
}

/** The reading, the way an Egyptologist writes it: b-r-j-ꜣ-n. */
export function readingOf(signs) {
  return (signs || []).map((s) => s.sound).join('-');
}

/** Is this one of the tongues written in hieroglyphs? Hieratic and demotic are not: different
 *  sign sets, and neither is in the Unicode block this file draws from. */
export function isEgyptianTongue(code) {
  const asked = String(code || '').trim().toLowerCase();
  return asked === 'egy' || asked === 'hieroglyph' || asked === 'hieroglyphs'
    || asked === 'ancient egyptian' || asked === 'middle egyptian' || asked === 'egyptian';
}