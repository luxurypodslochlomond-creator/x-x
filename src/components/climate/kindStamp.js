// ── ONE VOCABULARY FOR THE KINDS OF THING ON THE RECORD ────────────────────────
// The record names four kinds of entry — a crisis, a solution, an action and a group —
// and it names them in three places that are drawn differently but must never say
// different words or wear different inks: the card on the record, the entry's own page,
// and the stamp on the Wire.
//
// Those three used to keep a copy of the words each. The Wire's copy said Emergency,
// Milestone and Initiative for a while, so the same three facts needed two vocabularies
// depending on which room a reader was standing in, and the only way to notice was to
// walk between the rooms. The stored ids are still the old ones — they sit in the records,
// the filters and every entry people have already sent in — so they are translated here,
// once, instead of in every screen that prints a kind.
//
// The marks went through the same fault on 3 December and were given one hand; this is
// the same answer for the word that goes beside the mark.
const KINDS = {
  crisis: { word: 'Crisis', tone: 'text-record-red' },
  solution: { word: 'Solution', tone: 'text-record-botanical' },
  action: { word: 'Action', tone: 'text-record-action' },
  group: { word: 'Group', tone: 'text-record-ink' },
  // ── WHAT AN ENTRY WEARS WHEN NOBODY HAS SAID WHAT IT IS ──────────────────────
  // This used to be 'Action', so a kind that had been mistyped, half-written or never set
  // was printed to a reader as a deed somebody had done. Brian, 3 December: "honesty
  // coolasfuck always". The word is now the truth and the ink is the quiet one, because a
  // record that has not placed an entry should say so in the quietest voice on the page.
  unplaced: { word: 'Unclassified', tone: 'text-record-muted' },
};

const SAME_IDEA = {
  climate_crisis: 'crisis',
  emergency: 'crisis',
  problem: 'crisis',
  milestone: 'solution',
  fix: 'solution',
  initiative: 'action',
  actions: 'action',
  gatherings: 'group',
  groups: 'group',
};

export default function stampFor(kind) {
  return KINDS[SAME_IDEA[kind] || kind] || KINDS.unplaced;
}