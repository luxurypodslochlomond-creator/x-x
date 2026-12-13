import useRecordImage from '@/components/climate/useRecordImage';
import useDrawingForEntry from '@/components/climate/cartoons/useDrawingForEntry';
import cartoonImageSource from '@/components/climate/cartoons/cartoonImageSources';

// Use only the entry's photograph or a drawing explicitly joined to it by a custodian.
// The existing drawing loader shares one request across the whole page.
export default function useRecordEntryMedia(entry) {
  const photograph = useRecordImage(entry);
  const drawing = useDrawingForEntry(entry?.id);
  const artwork = useRecordImage(drawing ? { ...drawing, image_url: cartoonImageSource(drawing) } : null);
  if (photograph.src) return { ...photograph, alt: entry?.title || '', mediaType: 'photograph' };
  if (artwork.src) return {
    ...artwork,
    alt: drawing.title || `A drawing by ${drawing.artist_name}`,
    mediaType: 'drawing',
    credit: `Drawing about this entry · ${drawing.artist_name}${drawing.credit ? ` · ${drawing.credit}` : ''}`,
  };
  return photograph;
}