// ── READING THE RECORD ───────────────────────────────────────────────────────────
//
// One way to read the record, shared by everything that reads it: the record's search,
// and the record's own answering engine. They must see exactly the same entries, under
// exactly the same rule of access (row-level security), or they would disagree about what
// the record holds — and a record that disagrees with itself is worth nothing to a panel.

// Every word an entry carries, not only the headline: a photographer's name, a second
// source named beside the first, the person who signed it, the correction that was made in
// daylight. A reader who types any of those should land on the entry, because on this record
// they are part of what the entry says.
export const FIELDS: Record<string, string[]> = {
  ClimateSolution: ['title', 'summary', 'details', 'category', 'subcategory', 'region_rough', 'country', 'source_name', 'source_url', 'source_author', 'image_credit', 'corroborating_source', 'editor', 'correction_note'],
  ClimateAction: ['title', 'description', 'action_type', 'region_rough', 'country', 'source_url', 'category', 'corroborating_source', 'editor', 'correction_note'],
  ClimateGroup: ['name', 'topic', 'region', 'description'],
  ClimateNews: ['headline', 'what_changed', 'replicable', 'source_name', 'source_url', 'source_author', 'publisher_type', 'where_label', 'country', 'category', 'image_credit', 'corroborating_source', 'editor', 'correction_note'],
  // The music and the drawings. A track is searchable by the words of the song as well as
  // its title, and a set by its tracklist, because those are the words the giver gave.
  ClimateTrack: ['title', 'artist_name', 'statement', 'lyric', 'tracklist', 'kind', 'spec'],
  // ── A DRAWING IS FINDABLE BY THE COUNTRY IT WAS DRAWN IN ─────────────────────
  // It was not, and the miss was concrete: a reader typing "cameroon" into the record found
  // nothing, because the country sat on the drawing and was not among the words the search
  // read. A panel looking for a country's cartoonists, or a school looking for drawings from
  // its own region, should land on them — so the country is read like every other word on
  // the drawing. (Francis's own page is the proof it matters: two of his four are Cameroon.)
  ClimateCartoon: ['title', 'artist_name', 'origin', 'for_line', 'credit', 'country'],
  // The credited pictures, searched by what they show and by whose hand made them — a
  // photographer's name is part of what a picture says, and a panel looking for a body's
  // credited work should land on it.
  ClimatePhoto: ['caption', 'credit'],
  // What readers said under an entry. Only published comments are readable at all, and the
  // address a commenter typed is never in here: the words stand, the address stays theirs.
  ClimateComment: ['content', 'author_name'],
};

// Words that carry no meaning on their own. Dropped before the cap, so a question asked in
// plain speech keeps the words that matter: "who built this and how do I cite it" searches
// on "built" and "cite" instead of spending its whole allowance on "who, built, this, and,
// how, do" and losing the end of the sentence. A query made only of those words is used as
// typed, rather than answering that nothing was given.
export const STOP = new Set([
  'a', 'an', 'and', 'or', 'of', 'to', 'in', 'on', 'for', 'with', 'is', 'are', 'was', 'were',
  'be', 'been', 'do', 'does', 'did', 'who', 'whose', 'what', 'when', 'where', 'how', 'that',
  'this', 'these', 'those', 'it', 'its', 'i', 'me', 'my', 'we', 'our', 'you', 'your', 'can',
  'could', 'should', 'would', 'about', 'from', 'by', 'at', 'as', 'so', 'if', 'then', 'than',
]);

// A query is words, not a pattern. Anything that could break a search pattern is dropped
// rather than escaped, so a stray bracket can never make the record unsearchable.
const clean = (s: unknown): string[] => [
  ...new Set(
    String(s || '')
      .toLowerCase()
      .split(/\s+/)
      .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '').trim())
      .filter((w) => w.length > 1)
  ),
];

export const toWords = (s: unknown): string[] => {
  const all = clean(s);
  const meaningful = all.filter((w) => !STOP.has(w));
  return (meaningful.length > 0 ? meaningful : all).slice(0, 8);
};

export const andAll = (entity: string, words: string[]) => ({
  $and: words.map((w) => ({
    $or: FIELDS[entity].map((f) => ({ [f]: { $regex: w, $options: 'i' } })),
  })),
});

export interface RecordMatches {
  solutions: any[];
  actions: any[];
  gatherings: any[];
  news: any[];
}

// Every word must be present (AND), so "seagrass scotland" finds entries holding both.
export const searchRecord = async (base44: any, words: string[], limit = 12): Promise<RecordMatches> => {
  const [solutions, actions, gatherings, news] = await Promise.all([
    base44.entities.ClimateSolution.filter(andAll('ClimateSolution', words), { limit, sort: '-created_date' }),
    base44.entities.ClimateAction.filter(andAll('ClimateAction', words), { limit, sort: '-created_date' }),
    base44.entities.ClimateGroup.filter(andAll('ClimateGroup', words), { limit, sort: '-created_date' }),
    base44.entities.ClimateNews.filter(andAll('ClimateNews', words), { limit, sort: '-created_date' }),
  ]);
  return {
    solutions: solutions.items || [],
    actions: actions.items || [],
    gatherings: gatherings.items || [],
    news: news.items || [],
  };
};

// The second way to read the record: any of the words, not all of them. A question asked in
// plain speech ("what is happening to seagrass meadows?") must not come back empty because
// one of its words — "happening" — appears in no entry. This is only used when nothing held
// every word, and whoever asked is always told that this is what happened.
export const anyOf = (entity: string, words: string[]) => ({
  $or: words.flatMap((w) => FIELDS[entity].map((f) => ({ [f]: { $regex: w, $options: 'i' } }))),
});

export const searchRecordAny = async (base44: any, words: string[], limit = 24): Promise<RecordMatches> => {
  const [solutions, actions, gatherings, news] = await Promise.all([
    base44.entities.ClimateSolution.filter(anyOf('ClimateSolution', words), { limit, sort: '-created_date' }),
    base44.entities.ClimateAction.filter(anyOf('ClimateAction', words), { limit, sort: '-created_date' }),
    base44.entities.ClimateGroup.filter(anyOf('ClimateGroup', words), { limit, sort: '-created_date' }),
    base44.entities.ClimateNews.filter(anyOf('ClimateNews', words), { limit, sort: '-created_date' }),
  ]);
  return {
    solutions: solutions.items || [],
    actions: actions.items || [],
    gatherings: gatherings.items || [],
    news: news.items || [],
  };
};

// How much of the question an entry actually answers. An entry must hold at least half of
// the words that carry meaning — and at least one — to be offered as a partial match. The
// rest are left out rather than padded in, because a record that pads its own answers is
// exactly the thing this record exists not to be.
export const scoreMatches = (items: any[], entity: string, words: string[]): any[] => {
  const need = Math.max(1, Math.ceil(words.length / 2));
  return items
    .map((item) => ({
      item,
      hits: words.filter((w) => FIELDS[entity].some((f) => String(item[f] ?? '').toLowerCase().includes(w))).length,
    }))
    .filter((s) => s.hits >= need)
    .sort((a, b) => b.hits - a.hits)
    .map((s) => s.item);
};

// ── THE ROOMS THE ENTRY READER DOES NOT COVER ─────────────────────────────────────
// The music given to the record, the drawings on its wall, the credited pictures and what
// readers said under entries. They are held under the same rule as every entry — every word
// must be present, or any of them when nothing held every word — and they are read here
// rather than in each function, so the record's search and the record's own answering engine
// can never disagree about what the record holds.
//
// The roll is deliberately NOT in here. Reading it means reading the closed guest list, and
// only the function allowed to do that may do it.
export interface RoomMatches {
  tracks: any[];
  cartoons: any[];
  photos: any[];
  comments: any[];
}

export const readRooms = async (
  base44: any,
  words: string[],
  anyOfWords: boolean,
  limit = 8
): Promise<RoomMatches> => {
  const q = (entity: string) => (anyOfWords ? anyOf(entity, words) : andAll(entity, words));
  const [tracks, cartoons, photos, comments] = await Promise.all([
    base44.entities.ClimateTrack.filter(q('ClimateTrack'), { limit, sort: '-created_date' }),
    base44.entities.ClimateCartoon.filter(q('ClimateCartoon'), { limit, sort: '-created_date' }),
    base44.entities.ClimatePhoto.filter(q('ClimatePhoto'), { limit }),
    base44.entities.ClimateComment.filter(q('ClimateComment'), { limit, sort: '-created_date' }),
  ]);
  return {
    tracks: tracks.items || [],
    cartoons: cartoons.items || [],
    photos: photos.items || [],
    comments: comments.items || [],
  };
};

// ── THE ROLL, READ IN ONE PLACE ───────────────────────────────────────────────────
// The only people a reader may ever find by name are the ones who wrote a line for
// themselves. The guest list is closed, so this is read with the service role and then
// narrowed to the two things that are already public — a name, and that person's own words.
// No address leaves this module. A keeper who has not written a line is not findable at any
// price, which is why a search for their name can honestly come back with nothing: the
// record will not hand out who works here.
//
// It lived inside the search function, which meant the record's search could find a checker
// by name and the record's own answering engine could not — two readers of one record
// disagreeing about who is on it. That is the exact fault this whole module exists to stop,
// so the roll is read here now and both callers use this one function.
export const readRoll = async (base44: any, words: string[], anyOfWords: boolean) => {
  const page = await base44.asServiceRole.entities.ClimateChecker.list('-created_date', 200);
  const rows = page.items || page || [];
  const holdsWords = (hay: string) =>
    anyOfWords ? words.some((w) => hay.includes(w)) : words.every((w) => hay.includes(w));
  return rows
    .filter((r: any) => r.active !== false && String(r.public_line || '').trim())
    .filter((r: any) => holdsWords(`${r.name || ''} ${r.public_line}`.toLowerCase()))
    .slice(0, 8)
    .map((r: any) => ({
      id: r.id,
      name: r.name || 'On the record’s roll',
      role: r.is_keeper ? 'keeper' : 'checker',
      line: String(r.public_line).trim(),
    }));
};

// ── WHAT IS ON THE WALL, WHEN THE QUESTION IS ABOUT THE WALL ──────────────────────
// Not one of the words a reader uses to ask about the drawings — wall, cartoon, drawing,
// hand, cartoonist — is written on a drawing. A drawing carries its title, the hand that
// made it, where it came from and one line in the drawer's own words, and none of those is
// the word "drawing". So a keyword pass finds nothing, and the record told a reader it held
// nothing while a wall of drawings hung in the next room.
//
// When the question is about the drawings themselves, the newest published ones are read
// instead, so the answer can name the hands that gave them and say what the wall holds.
// Published only, through the same rule as every other room: nothing waiting for a keeper
// can be read out here.
export const readRecentDrawings = async (base44: any, limit = 8) => {
  const page = await base44.entities.ClimateCartoon.filter(
    { status: 'published' },
    { limit, sort: '-created_date' }
  );
  return page.items || [];
};