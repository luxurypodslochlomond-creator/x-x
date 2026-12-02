import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';
import { toWords, searchRecord, searchRecordAny, scoreMatches, readRooms, readRoll, readRecentDrawings } from '../../shared/climateRecordRead.ts';
import { matchRecordPages } from '../../shared/climateRecordAbout.ts';
import { allowRequest } from '../../shared/floodGate.ts';

// CLIMATE RECORD SEARCH — one query, every kind of entry the record holds.
// Public (no login required). Words are ANDed, so "seagrass scotland" finds entries
// holding both. The search reads the record through the same rule as the record's own
// pages (row-level security), so nothing held back for a human check can leak out here.
// If a reader's words find nothing and they are not searching in English, the query is
// translated once and tried again — no one is left outside because of their tongue.

// What a search reads. The origin is in here on purpose: a panel checking a body's work
// should be able to type that body's name and see every entry resting on it.
// Reading the record — which fields are searched, and how a query becomes words — lives in
// one shared module, so the search and the record's own answering engine can never disagree
// about what the record holds.
const searchAll = (base44: any, words: string[]) => searchRecord(base44, words, 12);

const countEntries = (f: any) => f.solutions.length + f.actions.length + f.gatherings.length + f.news.length;
const countRooms = (r: any) =>
  r.tracks.length + r.cartoons.length + r.people.length + r.photos.length + r.comments.length;

const shapePhoto = (i: any) => ({
  id: i.id,
  image_url: i.image_url,
  caption: i.caption || '',
  credit: i.credit || '',
});

// A comment is offered with the words its writer used and the name they signed, and with
// the entry it sits under so a reader can walk to it. Never the address they typed.
const shapeComment = (i: any) => ({
  id: i.id,
  content: i.content,
  author_name: i.author_name || 'A reader',
  entry_id: i.entry_id,
  entry_type: i.entry_type,
});

const shapeTrack = (i: any) => ({
  id: i.id,
  title: i.title,
  artist_name: i.artist_name,
  kind: i.kind || 'other',
  spec: i.spec || '',
});

const shapeCartoon = (i: any) => ({
  id: i.id,
  title: i.title || '',
  artist_name: i.artist_name,
  origin: i.origin || '',
  for_line: i.for_line || '',
});

// The roll is read through the shared reader, like every other room: it needs the service
// role and the closed guest list, and the record will not hand out who works here. It used to
// be written out inside this function, which meant this search could find a checker by name
// and the record's own answering engine could not. One reader now, both callers.
// A reader who types "checkers", "keepers" or "witnesses" is asking about the roll itself,
// and none of those words is in anybody's own line — so the plainest search for the people
// who check this record came back with nothing. When the words are about the roll, the roll
// answers: up to eight people, each with their own line and nothing else about them.
const ABOUT_ROLL = /^(check|checks|checker|checkers|checking|keeper|keepers|roll|witness|witnesses|volunteer|volunteers)/;

// Not one word a reader uses to ask for the drawings — wall, cartoon, drawing, hand — is
// written on a drawing, so a search for them found nothing while the wall stood in the next
// room. When the words are about the drawings, the newest published ones answer.
const ABOUT_THE_WALL = /^(drawing|drawings|cartoon|cartoons|cartoonist|cartoonists|wall|sketch|sketches|hand|hands)/;

const readRoomsWithRoll = async (base44: any, words: string[], anyOfWords: boolean, limit: number) => {
  const rooms = await readRooms(base44, words, anyOfWords, limit);
  let people = await readRoll(base44, words, anyOfWords);
  if (people.length === 0 && words.some((w) => ABOUT_ROLL.test(w))) {
    people = await readRoll(base44, [], false);
  }
  if (rooms.cartoons.length === 0 && words.some((w) => ABOUT_THE_WALL.test(w))) {
    rooms.cartoons = await readRecentDrawings(base44, limit);
  }
  return { ...rooms, people };
};

const shapeSolution = (i) => ({
  id: i.id,
  entry_type: i.entry_type,
  title: i.title,
  summary: i.summary,
  category: i.category,
  region: i.region_rough,
  country: i.country,
  source_name: i.source_name,
});

const shapeAction = (i) => ({
  id: i.id,
  title: i.title,
  description: i.description,
  action_type: i.action_type,
  region: i.region_rough,
  country: i.country,
  contact_link: i.contact_link,
  date: i.date,
});

const shapeGroup = (i) => ({
  id: i.id,
  name: i.name,
  topic: i.topic,
  region: i.region,
  description: i.description,
  contact_email: i.contact_email,
});

const shapeWire = (i) => ({
  id: i.id,
  headline: i.headline,
  what_changed: i.what_changed,
  when_label: i.when_label,
  where_label: i.where_label,
  source_name: i.source_name,
  source_url: i.source_url,
  verification: i.verification,
});

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const { q, lang } = await req.json();

    const query = String(q || '').trim().slice(0, 140);
    const words = toWords(query);
    if (words.length === 0) {
      return Response.json({ error: 'Type or say a few words to search the record.' }, { status: 400 });
    }

    if (!(await allowRequest(base44, req, 'search', 60))) {
      return Response.json({ error: 'A lot of searches from here at once. Give it a few minutes and try again.' }, { status: 429 });
    }

    let found = await searchAll(base44, words);
    let rooms = await readRoomsWithRoll(base44, words, false, 8);
    let total = countEntries(found) + countRooms(rooms);

    // Nothing on the record held every word. A question asked in plain speech ("what is
    // happening to seagrass meadows") must not come back empty because one word — "happening"
    // — is in no entry, so the record is read again on any of the words. Each entry offered
    // had to hold at least half of them, and the reader is told plainly that this is what
    // happened rather than being handed a silent approximation.
    let loose = false;
    if (words.length > 1 && total === 0) {
      const any = await searchRecordAny(base44, words, 24);
      const scored = {
        solutions: scoreMatches(any.solutions, 'ClimateSolution', words),
        actions: scoreMatches(any.actions, 'ClimateAction', words),
        gatherings: scoreMatches(any.gatherings, 'ClimateGroup', words),
        news: scoreMatches(any.news, 'ClimateNews', words),
      };
      const scoredRooms = await readRoomsWithRoll(base44, words, true, 8);
      const scoredTotal = countEntries(scored) + countRooms(scoredRooms);
      if (scoredTotal > 0) {
        found = scored;
        rooms = scoredRooms;
        total = scoredTotal;
        loose = true;
      }
    }
    let translatedFrom = null;
    let searched = words.join(' ');
    let usedWords = words;

    // Nothing in the reader's own words. If those words are not English, the entries
    // themselves may simply not be written in their tongue yet — so try once in English
    // rather than answering "nothing here".
    if (total === 0 && lang && !String(lang).toLowerCase().startsWith('en')) {
      try {
        const english = await base44.asServiceRole.integrations.Core.InvokeLLM({
          model: 'gemini_3_flash',
          prompt: `Translate this search query into plain English. Keep it a short search query, not a sentence. Return only the translation.\n\nQUERY: ${query}`,
          response_json_schema: {
            type: 'object',
            properties: { english: { type: 'string' } },
            required: ['english'],
          },
        });
        const enWords = toWords(english && english.english);
        if (enWords.length > 0) {
          const second = await searchAll(base44, enWords);
          const secondRooms = await readRoomsWithRoll(base44, enWords, false, 8);
          const secondTotal = countEntries(second) + countRooms(secondRooms);
          if (secondTotal > 0) {
            found = second;
            rooms = secondRooms;
            total = secondTotal;
            translatedFrom = english.english;
            searched = enWords.join(' ');
            usedWords = enWords;
          }
        }
      } catch (e) {
        console.error('climateSearch translate step failed:', e.message);
      }
    }

    return Response.json({
      query,
      searched,
      translatedFrom,
      total,
      loose,
      // The record's own pages, answering for the record itself — who is behind it, who
      // built it, how it is made, how to cite it. Kept apart from the sourced entries on
      // purpose: a page about the record is not evidence of anything on it.
      about: matchRecordPages(usedWords).map(({ path, label, title, line }) => ({ path, label, title, line })),
      results: {
        solutions: found.solutions.filter((i) => i.entry_type !== 'climate_crisis').map(shapeSolution),
        crises: found.solutions.filter((i) => i.entry_type === 'climate_crisis').map(shapeSolution),
        actions: found.actions.map(shapeAction),
        gatherings: found.gatherings.map(shapeGroup),
        wire: found.news.map(shapeWire),
        // A person on the roll, a piece of music given to the record, a drawing on its wall.
        // Each carries only what is already public — never an address, never a guest list.
        people: rooms.people,
        tracks: rooms.tracks.map(shapeTrack),
        cartoons: rooms.cartoons.map(shapeCartoon),
        photos: rooms.photos.map(shapePhoto),
        comments: rooms.comments.map(shapeComment),
      },
    });
  } catch (error) {
    console.error('climateSearch error:', error.message);
    return Response.json({ error: 'The record could not be searched just now. Please try again.' }, { status: 500 });
  }
}