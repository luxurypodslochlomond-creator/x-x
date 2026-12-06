// ── A CARD FOR ONE HAND ─────────────────────────────────────────────────────────
// THE SOUND has a door for artists, built properly and then shut: Janine asked in November
// that music not be invited, so nobody could give anything. That is why the room feels like
// nobody's — not the colours, not the player. There is no hand in it.
//
// A card is the opposite of a form. It is one address, sent to one musician, that says what
// this room promises them and then gets out of the way. The card is not a page of the site
// and it is not in the nav: it is an invitation, and an invitation names the person it is for.
//
// Nothing here is written in the artist's voice. The record never puts words in a mouth: the
// card speaks as the record, and everything the artist gives is quoted exactly as given.
const CARDS = {
  'dillon-squire': {
    slug: 'dillon-squire',
    name: 'Dillon Squire',
    role: 'the first record in the room',
    // Said by the record, about itself, to him.
    statement:
      'The room is empty until your record is in it, and it is empty on purpose: nothing goes up here that a person did not stand. This address is yours. It takes the master itself, reads what it really is, and keeps your name on it.',
    // The three things he is being promised, before he is asked for anything.
    promises: [
      'Free to hear, by anyone, with no account and nothing to buy.',
      'The master whole — the file you give is the file that is served, never converted, never trimmed.',
      'Your name on it, your words quoted as yours, no plays counted and no cut taken by anyone.',
    ],
  },
};

export default function cardFor(slug) {
  return CARDS[String(slug || '').toLowerCase()] || null;
}