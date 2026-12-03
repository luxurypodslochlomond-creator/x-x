import { useState } from 'react';
import useRecordImage from '@/components/climate/useRecordImage';

// Use only the entry's own photograph or the thumbnail of its actual source film.
const sourceFilmId = (source = '') => {
  const match = String(source).match(/^https:\/\/(?:www\.)?(?:youtu\.be\/([\w-]{11})(?:[?/#]|$)|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)([\w-]{11})(?:[?&#/]|$))/i);
  return match?.[1] || match?.[2] || null;
};

export default function useWireImage(entry) {
  const record = useRecordImage(entry, { entryOnly: true, noDrawing: true });
  const [failedFilm, setFailedFilm] = useState(null);
  const id = sourceFilmId(entry?.source_url);
  if (record?.src) return record;
  if (!id || failedFilm === id) return null;
  return {
    src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    isFilm: true,
    sourceUrl: entry.source_url,
    onError: () => setFailedFilm(id),
  };
}