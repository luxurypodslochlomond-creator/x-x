// ── ANCIENT SCRIPTS ──
// The record carries machine wording into every tongue a reader asks for, ancient scripts
// included: hieroglyphs, cuneiform, Linear B. Nobody alive writes some of these, so a
// machine's wording in them cannot be checked by anyone — and the record never pretends
// otherwise. The note below stands on the page while such a tongue is chosen, so what a
// reader gets is the whole record in their script, marked honestly as a machine's attempt.
//
// A real inscription, quoted with its reading and its source named beside it, is still the
// stronger door, and that door stays open.

const ANCIENT = [
  'hieroglyph', 'hieratic', 'egyptian demotic', 'ancient egyptian', 'middle egyptian', 'old egyptian', 'egy',
  'cuneiform', 'sumerian', 'akkadian', 'hittite', 'elamite', 'sux', 'akk',
  'babylonian', 'bab', 'hittite', 'hit', 'phoenician', 'phn', 'old persian', 'peo',
  'linear a', 'linear b', 'rongorongo', 'easter island', 'annunaki', 'anunnaki', 'proto-sinaitic', 'ugaritic', 'oracle bone',
  'maya glyph', 'mayan glyph', 'maya hieroglyph', 'mayan hieroglyph', 'maya script', 'mayan script',
];

// Said plainly, wherever such a tongue is read.
// Said plainly, wherever such a tongue is read. It used to promise machine wording in the
// script and warn that nobody could check it — which is no longer what happens, and it made
// a deliberate refusal look like a fault. Brian, 3 December, choosing Babylonian: "not
// working". It is working exactly as the record promised: nothing is invented in a script no
// living reader can check, so the English stands, and the page says why.
export const ANCIENT_SCRIPT_NOTE =
  'This tongue is older than anyone alive can check, so the record leaves these words in English rather than inventing them. A quoted inscription, with its reading and its source named beside it, is the stronger door.';

export function isAncientScript(text) {
  const asked = String(text || '').toLowerCase();
  if (!asked.trim()) return false;
  return ANCIENT.includes(asked) || ANCIENT.some(term => asked.includes(term));
}