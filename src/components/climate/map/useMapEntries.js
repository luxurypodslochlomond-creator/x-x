import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import cartoonImageSource from '@/components/climate/cartoons/cartoonImageSources';
import recordKindOf from '@/components/climate/recordKinds';

const common = ['country', 'source_url', 'created_date'];
const verified = ['category', 'verification', 'corroborating_source'];
/* ── THE PICTURE COMES WITH EVERY KIND, NOT ONLY WITH THE DRAWINGS ────────────────
   Brian, 27 December: "you sure crisis action solution all wired up properly even for
   multiple images bro". He was right to ask. A crisis, a solution and an action were the
   three things a reader most wants to see on a plate of the world, and they opened with a
   title and a paragraph while a drawing opened with the drawing. The picture was on the
   entry all along; the map simply never asked for it.
   So every kind brings its lead picture and the credit that travels with it. The credit is
   asked for in the same breath on purpose: the record never shows a picture without the
   hand that made it. */
const sources = [
  ['ClimateSolution', ['title', 'summary', 'entry_type', 'region_rough', 'source_name', 'source_date', 'editor', 'image_url', 'image_credit']],
  ['ClimateAction', ['title', 'description', 'date', 'contact_link', 'region_rough', 'editor', 'image_url', 'image_credit']],
  ['ClimateNews', ['headline', 'what_changed', 'where_label', 'source_name', 'editor', 'image_url', 'image_credit', 'about_entry_id', 'about_entry_title', 'about_entry_type']],
  // The picture comes with the record: a plate of a wall of drawings that shows no drawing
  // is a chart of something nobody can see.
  ['ClimateCartoon', ['title', 'artist_name', 'for_line', 'origin', 'credit', 'image_url', 'crisis_id', 'crisis_title', 'crisis_type']],
];
const types = ['solution', 'action', 'wire', 'cartoon'];

// Cache the public map, so Back restores the instrument rather than rebuilding it.
export default function useMapEntries() {
  return useQuery({
    queryKey: ['record-map-entries'],
    staleTime: 60000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: async () => {
      const query = { status: 'published' };
      const results = await Promise.all(sources.map(async ([entity, fields], i) => {
        // ── THE COUNT IS ONLY ASKED FOR WHEN THE PAGE CANNOT ANSWER IT ──────────
        // Every load made eight round trips: a page of entries and a count, for each of four
        // tables. A page that came back short of its own limit has already told us the total,
        // so the count was a second question with the same answer — and four needless round
        // trips are most of why this page felt slow on a phone. A full page still asks,
        // because only then is there more behind it than the page can see.
        const page = await base44.entities[entity].filter(query, { sort: '-created_date', limit: 200, fields: [...common, ...(i === 3 ? [] : verified), ...fields] });
        const total = page.has_more ? await base44.entities[entity].count(query) : page.items.length;
        return {
          total,
          entries: page.items.map((row) => {
            // The record's own vocabulary, read once: a crisis filed as `climate_crisis`,
            // `crisis` or `emergency` is a crisis on the plate, and a solution stays a
            // solution. Keyed on one stored string, any other spelling would have been
            // drawn as the wrong kind of mark in the wrong colour.
            const type = i === 0 ? (recordKindOf(row.entry_type) || types[i]) : types[i];
            return {
              ...row,
              id: `${type}-${row.id}`, entryId: row.id, type,
              title: row.title || row.headline || row.artist_name,
              summary: row.summary || row.description || row.what_changed || row.for_line || '',
              region: row.region_rough || row.where_label || row.origin,
              source_name: row.artist_name ? `Drawn by ${row.artist_name}` : row.source_name,
              ...(type === 'cartoon' ? { display_image_url: cartoonImageSource(row) } : {}),
              arrived: row.created_date,
            };
          }),
        };
      }));
      return { entries: results.flatMap((result) => result.entries), publishedTotal: results.reduce((sum, result) => sum + result.total, 0) };
    },
  });
}