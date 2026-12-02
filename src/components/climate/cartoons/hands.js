// ── THE HANDS FROM THE BIENNIAL'S ONLINE SESSION ──────────────────────────────
// Francis got his card when his cover went up on the wall. But on the 8th CartoonAFRICA
// biennial's own online session, on Sunday 29 November, the room met cartoonists who have
// sent nothing yet — and one of them, Mushi Mushi, asked everybody present for a joint
// series: "each cartoonist from his own country, one theme, one voice." That is this room's
// whole structure, said out loud by a man who had never seen it. A hand like that should be
// sendable before they have drawn anything for us.
//
// So: one card per hand, carrying their own name, their own country and their own sentence.
//
// Everything below is only what the person published themselves, in the session's own chat.
// A country is written because they said it. A sentence is quoted because they typed it, and
// it is never tidied, shortened into a slogan or translated. A hand with no country has none
// — the record does not guess where somebody is from.
export const CARTOON_HANDS = [
  {
    slug: 'mushi-mushi',
    name: 'Mushi Mushi',
    country: 'Tanzania',
    role: 'FOUNDER · TANZANIA EDITORIAL CARTOONISTS ASSOCIATION (TECA)',
    words: 'We can do a joint cartoon series on democracy, youth, and good governance. Each cartoonist from his own country, one theme, one voice.',
    note: 'He asked the room for that series in front of everybody on the call. It is what this wall already is: one drawing from each hand, each in their own country, on the record.',
    about: 'TECA brings together editorial cartoonists in Tanzania to use humour and satire to promote democracy, accountability and freedom of expression.',
    find: 'Instagram · mushi_mushi_tz',
    link: 'https://www.instagram.com/mushi_mushi_tz',
  },
  {
    slug: 'solomon-adetunji',
    name: 'Solomon Adetunji',
    country: 'Nigeria',
    role: '',
    words: 'Happy deliberations on an issue so relevant and significant to the existence of humanity. Cartoons!',
    note: '',
    about: '',
    find: '',
    link: '',
  },
];

export function handBySlug(slug) {
  return CARTOON_HANDS.find((hand) => hand.slug === slug) || null;
}