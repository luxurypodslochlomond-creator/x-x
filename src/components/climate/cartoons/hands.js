// ── THE HANDS IN THE ROOM ─────────────────────────────────────────────────────
// Francis got his card when his cover went up on the wall. But on the 8th CartoonAFRICA
// biennial's own online session, on Sunday 29 November, the room met cartoonists who have
// sent nothing yet — and one of them, Mushi Mushi, asked everybody present for a joint
// series: "each cartoonist from his own country, one theme, one voice." That is this room's
// whole structure, said out loud by a man who had never seen it.
//
// So a hand is listed here as soon as the record can name them from their own words.
//
// ── AND A COUNTRY IS NEVER GUESSED ────────────────────────────────────────────
// Every country below is printed because that hand said it, in the session's own chat or on
// their own page: Mushi said Tanzania, Solomon said Nigeria, and Francis's biennial is in
// Benin City. Hanan Alkarargy, Grace Ese Obakina, Lina, Giddy and Sree all spoke and none of
// them said where they are — so none of them is listed with a country, and none of them is
// left out because of it either. A name that is spelled like a place is not a place: the
// record does not read a person's country off their surname.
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
    to: '/hand/mushi-mushi',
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
    to: '/hand/solomon-adetunji',
  },
  {
    slug: 'francis-umendu-odupute',
    name: 'Francis Umendu Odupute',
    country: 'Nigeria',
    role: 'CURATOR · 8TH CARTOONAFRICA INTERNATIONAL BIENNIAL',
    words: 'I am a visual artist and a journalist.',
    note: '',
    about: 'He started the biennial in November 2012, drew the cover of the 2026 catalogue, and edits the book this room is gathering.',
    find: '',
    link: '',
    // His card and his page already exist, so this one points at them rather than making a second.
    to: '/ClimateCartoons/Francis',
  },
];

export function handBySlug(slug) {
  return CARTOON_HANDS.find((hand) => hand.slug === slug) || null;
}