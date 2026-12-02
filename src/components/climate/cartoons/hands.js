// ── THE HANDS IN THE ROOM ─────────────────────────────────────────────────────
// Francis got his card when his cover went up on the wall. But on the 8th CartoonAFRICA
// biennial's own online session, on Sunday 29 November, the room met cartoonists who had sent
// nothing yet — and one of them, Mushi Mushi, asked everybody present for a joint series:
// "each cartoonist from his own country, one theme, one voice." That is this room's whole
// structure, said out loud by a man who had never seen it.
//
// So a hand is listed here as soon as the record can name them, and each carries their own
// country and their own sentence. Where the wall already holds a drawing of theirs, the card
// carries that drawing — their own, printed whole, never cropped and never borrowed.
//
// ── AND A COUNTRY IS NEVER GUESSED ────────────────────────────────────────────
// Every country below is printed because that hand gave it: in the session's own chat, or in
// the origin on their own drawing on the wall. Nobody is listed on the strength of how a name
// is spelled.
export const CARTOON_HANDS = [
  {
    slug: 'mushi-mushi',
    name: 'Mushi Mushi',
    country: 'Tanzania',
    role: 'FOUNDER · TANZANIA EDITORIAL CARTOONISTS ASSOCIATION (TECA)',
    words: 'We can do a joint cartoon series on democracy, youth, and good governance. Each cartoonist from his own country, one theme, one voice.',
    credit: 'HIS OWN WORDS, FROM THE BIENNIAL’S ONLINE SESSION',
    note: 'He asked the room for that series in front of everybody on the call. It is what this wall already is: one drawing from each hand, each in their own country, on the record.',
    about: 'TECA brings together editorial cartoonists in Tanzania to use humour and satire to promote democracy, accountability and freedom of expression.',
    find: 'Instagram · mushi_mushi_tz',
    link: 'https://www.instagram.com/mushi_mushi_tz',
    image: 'https://base44.app/api/apps/6889f31e76713b9cd47e043c/files/mp/public/6889f31e76713b9cd47e043c/2c67fe65f835d98228191c9aa693d89e_mushi-the-last-shadeFB_IMG_17953459785611500jpg.jpg',
    to: '/hand/mushi-mushi',
  },
  {
    slug: 'hanan-alkarargy',
    name: 'Hanan AlKarargy',
    country: 'Egypt',
    role: 'CARTOONIST · ALEXANDRIA',
    words: 'Through this symbolic image, I wanted to express the deep connection between people, their cultural identity, and their natural environment.',
    credit: 'HER OWN WORDS, ON HER DRAWING',
    note: '',
    about: 'Two of her drawings are on the wall, both from Alexandria, both sent by Francis with the biennial’s SDG cartoon campaign.',
    find: '',
    link: '',
    image: 'https://base44.app/api/apps/6889f31e76713b9cd47e043c/files/mp/public/6889f31e76713b9cd47e043c/860377f42d141f4ae1a354248d533e68_hanan-alexandria-a-city-worth-protecting.jpg',
    to: '/hand/hanan-alkarargy',
  },
  {
    slug: 'solomon-adetunji',
    name: 'Solomon Adetunji',
    country: 'Nigeria',
    role: '',
    words: 'Happy deliberations on an issue so relevant and significant to the existence of humanity. Cartoons!',
    credit: 'HIS OWN WORDS, FROM THE BIENNIAL’S ONLINE SESSION',
    note: '',
    about: '',
    find: '',
    link: '',
    image: '',
    to: '/hand/solomon-adetunji',
  },
  {
    slug: 'francis-umendu-odupute',
    name: 'Francis Umendu Odupute',
    country: 'Nigeria',
    role: 'CURATOR · 8TH CARTOONAFRICA INTERNATIONAL BIENNIAL',
    words: 'I am a visual artist and a journalist.',
    credit: '',
    note: '',
    about: 'He started the biennial in November 2012, drew the cover of the 2026 catalogue, and edits the book this room is gathering.',
    find: '',
    link: '',
    image: '',
    // His card and his page already exist, so this one points at them rather than making a second.
    to: '/ClimateCartoons/Francis',
  },
];

export function handBySlug(slug) {
  return CARTOON_HANDS.find((hand) => hand.slug === slug) || null;
}