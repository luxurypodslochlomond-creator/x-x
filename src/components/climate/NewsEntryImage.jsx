import React from 'react';
import ArtworkShareButton from '@/components/climate/ArtworkShareButton';
import NewsPlate from '@/components/climate/wire/NewsPlate';
import useWireImage from '@/components/climate/wire/useWireImage';
import { useDrawingsForEntry } from '@/components/climate/cartoons/useDrawingForEntry';
import { recordAddress } from '@/components/climate/recordAddress';
import { wireAddress } from '@/components/climate/recordSlug';

// ── THE ACCOUNT OPENS ON THE PICTURE THE CARD PROMISED ─────────────────────────
// Brian, 3 December: the wire's cards were carrying a drawing made about an entry and the
// full account behind them was not — so a reader tapped a drawing and arrived at a page with
// no drawing on it. The same decision is made here as on the card, through the same component,
// so the picture cannot disagree with itself between the shelf and the page.
export default function NewsEntryImage({ entry, preview = false }) {
  const photo = useWireImage(entry);
  const drawings = useDrawingsForEntry(entry.id);

  if (!photo?.src && drawings.length) {
    return (
      <div className={`news-entry-image${preview ? ' news-entry-image-preview' : ''}`}>
        <NewsPlate entry={entry} photo={photo} drawings={drawings} />
      </div>
    );
  }

  if (!entry.image_url) return entry.image_credit ? <p className="news-picture-note">Picture credited, not held here · {entry.image_credit}</p> : null;
  return (
    <figure className={`news-entry-image${preview ? ' news-entry-image-preview' : ''}`}>
      <img src={entry.image_url} alt={entry.headline} loading="lazy" decoding="async" />
      {entry.image_credit && <figcaption>{entry.image_credit}</figcaption>}
      <ArtworkShareButton id={entry.id} imageUrl={entry.image_url} title={entry.headline} credit={entry.image_credit} source={entry.source_name} link={recordAddress(wireAddress(entry))} />
    </figure>
  );
}