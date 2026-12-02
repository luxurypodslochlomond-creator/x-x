// ── THE ORDER THE DRAWINGS HANG IN ───────────────────────────────────────────────
// The wall was sorted by when a row was typed into a table, which is not an order: it
// meant the last drawing entered opened the room, and the room had no argument at all.
// A wall is hung, not dumped. This is the hanging order — read top to bottom it says
// what the room is for:
//
//   the crisis in one frame → the heat → the cooling → the culture that sells it →
//   the weather → the baton → the fix at scale → the shift nobody saw → what was
//   already here → the game → the joke → the payoff → and last the tender one,
//   because a room that ends on fear leaves the reader with nothing to do.
//
// It is a person's editorial choice, kept in one place so it can be argued with and
// changed without touching the wall. Drawings that are not named here keep their own
// arrival order behind the hung ones — a new hand is never buried, and never displaces
// the room's opening either.
export const WALL_ORDER = [
  'A Tale of Two Cities',
  // Francis's test drawing. It used to sit second, beside the room's opening, so it could
  // be found on a call instead of at the bottom behind thirteen drawings. Now that the wall
  // is hung by hand it opens his own block instead, which does the same job better: his
  // room begins with him. It is still a rehearsal, not a finished submission — take this
  // line out (and the drawing off the wall) once he sends the real one with his own line.
  'Urbanisation and Sanitation…',
  // His second own drawing, sent the same afternoon: the egg under the hammer. It hangs
  // beside his first because a hand's own work belongs together at the head of its block,
  // not at the bottom behind the artists he gathered.
  'Last Wish',
  // ── FRANCIS'S CAMPAIGN, HANGING BEHIND HIS OWN DRAWING ───────────────────────
  // The CAIB SDG cartoon campaign is why this room exists, so the drawings he gathers for it
  // hang immediately behind his own test drawing, in the order he sends them: the Bafoussam
  // poster first, then the one that asks the reader to plant, then Mushi Mushi's three from
  // Tanzania, which arrived numbered 1 to 3 and keep that numbering here. This block grows
  // as he sends; the order below is his, not the record's.
  "Défenseurs de l'Environnement (Defenders of the Environment)",
  'Plant a Tree!',
  'The Last Shade',
  'Earth in ICU: The Only Medicine is a Tree',
  'Cutting Our Own Home',
  // Hanan AlKarargy's two from Alexandria, in the order the campaign numbered them: the city
  // held in one woman's hands, then the children who hold the shoreline. The second answers
  // the first, so they hang side by side and nothing is put between them.
  'Alexandria – A City Worth Protecting',
  'Together We Can Protect Our Coast – Alexandria',
  // A comic is a different shape from a single frame, and it hangs last in Francis's block
  // on purpose: it is the one drawing in the room that argues with its reader for six
  // panels before it lets them go, so it closes the body rather than interrupting it.
  'Beach Date Saved',
  "Heat's Got Nowhere to Hide!",
  'Keeping It Cool!',
  'The Cooler Influencer',
  'Rain Check!',
  'The Energy Relay',
  'Revolution EV-olution!',
  'The Transformation Nobody Saw Coming',
  'Hidden in Plain Sight',
  "The Game's Gone Green!",
  'Solar Thriller',
  'The Way to Live Longer!',
  'Love At First Light',

  // ── THE NAIROBI BODY, IN THE CURATOR'S OWN ORDER ─────────────────────────────
  // Zahid Rajan sent these four on 27 November in this sequence, and the sequence is his,
  // not the record's: Maddo's aeroplane first, because it is the joke that opens a door,
  // and then Gado's three — the stumped globe, the stumped Kenya, and the Earth crying
  // over El Niño to aliens who have seen it all before. Read in that order they move from
  // laughter to the ground under the reader's own feet to the weather, which is the
  // argument the body is making.
  'Ladies and gentlemen, this is your Captain speaking, we are now flying straight into a break in the Ozone layer - I hope you remembered to carry along some radiation suits!',
  'After destroying everything on the ground, mankind wants to destroy the Earth!',
  'Why Kenyans will become extinct...',
  "Never mind, it's the Earth again crying over El-Nino, the ghost they helped to create...!",
];

const key = (t) => String(t || '').trim().toLowerCase();

// ── THE WALL IS HUNG BY HAND ─────────────────────────────────────────────────────
// Thirteen drawings from one body and one from another, interleaved, does not read as a
// room of hands: it reads as one person's show with a guest dropped in the middle. So a
// hand keeps its own body of work together, and every hand gets the same room — the same
// size, the same three lines, the same way in.
//
// Not a ranking. CEEW's block is first because theirs is the body that opened the room
// and the workshop is theirs; the next hand hangs beside them, not beneath them. Inside a
// hand the editorial order below still runs, and a hand nobody has named keeps the order
// it arrived in — so Francis's room grows as he sends, and a stranger's drawing is never
// buried behind a hundred others.
// ── THE CAMPAIGN LEADS ───────────────────────────────────────────────────────────
// Brian, 27 November: "since CAIB event and Francis curating shout CAIB go first on the
// wall." He is right, and the reason is not rank. This room was opened FOR the biennial, the
// workshop on the 29th is its workshop, and the hands Francis gathered for it are what the
// room was built to hold. A visitor arriving before the event should meet the campaign the
// event is about, not a body that was already here. The others are not demoted: every hand
// still gets the same size, the same three lines and the same way in. Only who goes first
// has changed, and it changed because the room is Francis's room this week.
const HAND_CAIB = 0;
const HAND_CEEW = 1;
// The Nairobi body, gathered and sent by Zahid Rajan: Maddo and Gado, both of the Daily
// Nation, both looking at what was already being done to Kenya's ground in 1997 and 1998.
// Their own room, beside the other two, because a curator sending four drawings of his own
// country's record is not a scattering of strangers to be dropped at the bottom of the wall.
const HAND_AFRICA = 2;
const HAND_OTHER = 3;

const handOf = (cartoon) => {
  const said = `${cartoon.credit || ''} ${cartoon.artist_name || ''}`.toLowerCase();
  // Read CAIB first: its credit names Francis as curator, and a drawing that is both his
  // campaign's and his own hand still belongs to the campaign it was gathered for.
  if (said.includes('caib') || said.includes('francis') || said.includes('francodus')) return HAND_CAIB;
  if (said.includes('council on energy') || said.includes('what on earth')) return HAND_CEEW;
  if (said.includes('zahid') || said.includes('african press')) return HAND_AFRICA;
  return HAND_OTHER;
};

// ── WHAT WENT UP TODAY LEADS THE WALL TODAY ─────────────────────────────────────
// The hanging order above is an editorial argument, and it puts a drawing nobody has named
// yet at the end of the wall — which is the right place for it on an ordinary day and the
// wrong place on the day it goes up. Brian, the night before the workshop: "make sure can
// publish in almost real time". A keeper could publish a drawing sent in from the room and
// then show the room the wall, and the drawing would be thirty places down, behind every
// curated one: it went up, and nobody could see that it had.
//
// So anything that changed in the last day stands at the front of the wall, newest first,
// and settles into its hung place by the next day. It is not a promotion and it is not a
// ranking: it is the same rule a real gallery uses — the work that has just gone up is the
// work on the wall you walk in and see. Nothing is reordered on the record itself.
const A_DAY = 24 * 60 * 60 * 1000;

export const justUp = (cartoon) => {
  const at = new Date(cartoon.updated_date || cartoon.created_date || 0).getTime();
  return Number.isFinite(at) && Date.now() - at < A_DAY;
};

// Hand first, then the hanging order inside it, then the order it arrived.
export function orderWall(cartoons) {
  const rank = new Map(WALL_ORDER.map((title, i) => [key(title), i]));
  return cartoons
    .map((cartoon, i) => {
      const placed = rank.has(key(cartoon.title));
      return {
        cartoon,
        i,
        // ── ONLY A DRAWING NOBODY HAS NAMED YET CAN LEAD THE WALL ────────────────
        // The rule above was written for a drawing that arrives from the room: it has no
        // place in the hanging order, so without the lift it would sit thirty places down
        // behind every curated one on the day it went up. A drawing the wall has ALREADY
        // hung is a different case, and the rule was quietly wrong about it: correcting a
        // caption on a CEEW drawing lifted that drawing above the whole CAIB campaign for a
        // day, which is the one thing the room must not do while cartoonsafrica.org points
        // at it. Editing a caption is not putting something up. So the lift belongs to the
        // unplaced, and a placed drawing keeps the place it was given.
        up: placed ? 0 : justUp(cartoon) ? 1 : 0,
        hand: handOf(cartoon),
        rank: placed ? rank.get(key(cartoon.title)) : WALL_ORDER.length,
      };
    })
    .sort((a, b) => b.up - a.up || a.hand - b.hand || a.rank - b.rank || a.i - b.i)
    .map((entry) => entry.cartoon);
}