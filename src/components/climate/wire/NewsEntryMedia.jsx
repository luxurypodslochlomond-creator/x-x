import React from 'react';
import NewsPlate from '@/components/climate/wire/NewsPlate';
import useWireImage from '@/components/climate/wire/useWireImage';
import { useWireDrawings } from '@/components/climate/wire/WireMediaProvider';
import ArtworkShareButton from '@/components/climate/ArtworkShareButton';
import { recordAddress } from '@/components/climate/recordAddress';
import { wireAddress } from '@/components/climate/recordSlug';

export default function NewsEntryMedia({ entry, preview = false }) {
  const photo = useWireImage(entry);
  const drawings = useWireDrawings(entry.id);
  // The full account already has its tap-to-play source film; do not print it twice.
  if (photo?.isFilm) return null;
  if (!photo?.src && !drawings.length) return entry.image_credit ? <p className="news-picture-note">Picture credited, not held here · {entry.image_credit}</p> : null;
  return <div className={`news-entry-image${preview ? ' news-entry-image-preview' : ''}`}>
    <NewsPlate entry={entry} photo={photo} drawings={drawings} lead />
    {photo?.src && !photo.isFilm && <ArtworkShareButton id={entry.id} imageUrl={photo.src} title={entry.headline} credit={photo.credit} source={entry.source_name} link={recordAddress(wireAddress(entry))} />}
  </div>;
}