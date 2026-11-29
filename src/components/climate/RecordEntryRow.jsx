import React from 'react';
import { Link } from 'react-router-dom';
import useRecordImage from '@/components/climate/useRecordImage';
import RecordEntryPicture from '@/components/climate/RecordEntryPicture';
import RecordEntryKind from '@/components/climate/RecordEntryKind';
import recordKindOf from '@/components/climate/recordKinds';

// ── THE PICTURE ON THE PLATE IS THE PICTURE BEHIND THE DOOR ────────────────────
// Brian, 29 November: "click solutions theres no images on some of the entries but click
// through images are there." He had found a real disagreement, and it was ours.
//
// This row asked only for a photograph saved with the entry (`entryOnly`), so the four
// entries that have none printed a bare line of paper — while their own pages, asking the
// ordinary question, showed a picture. Two answers to one question, and the reader is the
// one who sees both. Worse, a plate with no picture collapses to a single column, so every
// one of those four broke the alternating mosaic around it: the "out of sorts" feeling was
// a rhythm with holes in it.
//
// So the row asks the same question the entry's own page asks. Where an entry has a
// photograph of its own, that is what shows; where it has none, the stand-in is drawn and
// NAMED as a stand-in in the credit under it — "Illustrative photograph · Unsplash" or
// "Record artwork" — which is the promise this record has always made: never a picture
// pretending to be of something it is not. Nothing is invented, and nothing is blank.
export default function RecordEntryRow({ item, index = 0, flip = false }) {
  const image = useRecordImage(item);
  const hasImage = Boolean(image.src);
  return (
    <Link
      to={`/ClimateDetail/${item.entry_type}/${item.id}`}
      data-has-image={hasImage}
      data-record-kind={recordKindOf(item.entry_type)}
      className={`record-entry-row group grid items-start gap-7 border-t border-record-ink/25 py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark ${hasImage ? 'grid-cols-[minmax(0,6fr)_minmax(0,5fr)]' : 'grid-cols-1'}`}
    >
      {hasImage && <RecordEntryPicture image={image} className={flip ? 'order-2' : 'order-1'} />}
      <div className={`record-row-copy min-w-0 self-center ${hasImage && flip ? 'order-1' : 'order-2'}`}>
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] tabular-nums text-record-muted">{String(index + 1).padStart(2, '0')}</span>
          <RecordEntryKind item={item} />
        </div>
        <h3 className="record-row-title mt-2 leading-tight text-record-ink group-hover:text-record-red">{item.title}</h3>
        {item.summary && <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-record-ink/80">{item.summary}</p>}
        {(item.source_name || item.country) && (
          <p className="record-meta mt-3 text-xs leading-relaxed text-record-muted">
            {[item.source_name, item.country].filter(Boolean).join(' · ')}
          </p>
        )}
        {!hasImage && <span className="mt-3 block text-xs text-record-muted">{image.missingLabel}</span>}
      </div>
    </Link>
  );
}