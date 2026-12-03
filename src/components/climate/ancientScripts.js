// ── ANCIENT SCRIPTS ──
// A script with no living speaker is not a gap in the record and not a puzzle for it to fill
// in. It is the place where the record stops and says so: nothing is invented in cuneiform or
// hieroglyphs, so the English stands while such a tongue is chosen, and the note below stands
// with it. That is not a claim that no one can read these scripts. It is the opposite: a
// reading is worth printing when a reader stands behind it, named, which is the door the
// scholar who worked on the Dead Sea Scrolls opens for this record.

const ANCIENT = [
  'hieroglyph', 'hieratic', 'egyptian demotic', 'ancient egyptian', 'middle egyptian', 'old egyptian', 'egy',
  'cuneiform', 'sumerian', 'akkadian', 'hittite', 'elamite', 'sux', 'akk',
  'babylonian', 'bab', 'hittite', 'hit', 'phoenician', 'phn', 'old persian', 'peo',
  'linear a', 'linear b', 'rongorongo', 'easter island', 'annunaki', 'anunnaki', 'proto-sinaitic', 'ugaritic', 'oracle bone',
  'maya glyph', 'mayan glyph', 'maya hieroglyph', 'mayan hieroglyph', 'maya script', 'mayan script',
];

// Said plainly, wherever such a tongue is read. It used to call itself a machine's attempt
// and warn that nobody alive could check it — which read as a fault and, worse, as a slight
// against the people who do read these scripts. Brian, 3 December: "doesn't feel right to me
// bro". The truth is smaller and better: the record does not invent words in a script no one
// speaks, and a reading it does print carries the name of the person who gave it.
export const ANCIENT_SCRIPT_NOTE =
  'No one alive speaks this tongue, so the record does not invent words in its script: the English stands. A quoted inscription is printed with its reading and the name of the reader who gave it.';

export function isAncientScript(text) {
  const asked = String(text || '').toLowerCase();
  if (!asked.trim()) return false;
  return ANCIENT.includes(asked) || ANCIENT.some(term => asked.includes(term));
}