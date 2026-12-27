import { useMemo } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { entryPhotoSource } from '@/components/climate/recordImageSource';
import cartoonImageSource from '@/components/climate/cartoons/cartoonImageSources';

// Published joins only. Request another page explicitly, never silently cap a gallery.
export default function useEntryPictures(entry) {
  const id = entry?.entryId || entry?.id;
  const query = useInfiniteQuery({
    queryKey: ['entry-pictures', id],
    enabled: Boolean(id),
    initialPageParam: undefined,
    staleTime: 60000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: ({ pageParam }) => base44.entities.ClimateCartoon.filter(
      { status: 'published', crisis_id: id },
      { sort: '-created_date', limit: 24, cursor: pageParam, fields: ['title', 'artist_name', 'image_url', 'credit', 'country', 'for_line', 'source_url', 'goal', 'crisis_id', 'crisis_type'] },
    ),
    getNextPageParam: page => page.has_more ? page.next_cursor : undefined,
  });
  const drawings = useMemo(() => query.data?.pages.flatMap(page => page.items) || [], [query.data]);
  const pictures = useMemo(() => {
    const src = entryPhotoSource(entry);
    const photograph = src ? [{ id: `photo-${id}`, image_url: src, image_credit: entry.image_credit, caption: entry.title, mediaType: 'photograph', credit: entry.image_credit || 'No photograph credit supplied' }] : [];
    return [...photograph, ...drawings.map(drawing => ({
      ...drawing,
      image_url: cartoonImageSource(drawing),
      image_credit: drawing.credit,
      caption: drawing.title || `Drawing by ${drawing.artist_name}`,
      mediaType: 'drawing',
      credit: [drawing.artist_name, drawing.country, drawing.credit].filter(Boolean).join(' · '),
    }))];
  }, [entry, id, drawings]);
  return { ...query, drawings, pictures };
}