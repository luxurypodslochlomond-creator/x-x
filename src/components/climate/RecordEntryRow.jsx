import React from 'react';
import { Link } from 'react-router-dom';
import useRecordImage from '@/components/climate/useRecordImage';
import RecordEntryPicture from '@/components/climate/RecordEntryPicture';
import RecordEntryKind from '@/components/climate/RecordEntryKind';
import recordKindOf from '@/components/climate/recordKinds';

// Desktop entries form one picture-led grid; the handset keeps its existing cards.
export default function RecordEntryRow({ item, index = 0, lead = false }) {
  const image = useRecordImage(item);
  return (
    <Link
      to={`/ClimateDetail/${item.entry_type}/${item.id}`}
      data-has-image={Boolean(image.src)}
      data-record-kind={recordKindOf(item.entry_type)}
      className={`record-entry-row group flex min-w-0 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark${lead ? ' record-entry-row--lead' : ''}`}
    >
      {/* The lead entry is on the first screen of its room, so its picture is asked
          for at once. It was being requested lazily like the thirtieth card, which is
          why the top of every room arrived a beat after the words. */}
      <RecordEntryPicture image={image} priority={lead} />
      <div className="record-row-copy flex flex-1 flex-col">
        <div className="flex items-center gap-2.5">
          <span className="text-xs tabular-nums text-record-muted">{String(index + 1).padStart(2, '0')}</span>
          <RecordEntryKind item={item} />
        </div>
        <h3 className="record-row-title mt-3 leading-tight text-record-ink">{item.title}</h3>
        {item.summary && <p className="mt-3 text-sm leading-relaxed text-record-ink/80">{item.summary}</p>}
        {!image.src && <span className="mt-3 text-xs text-record-muted">{image.missingLabel}</span>}
        {/* ── THE CARD ENDS ON ITS OWN FACTS ────────────────────────────────────────
            Every card used to finish on the same line — "Read entry →" — and a row of
            identical arrows down the page is the last thing that made this read as a feed.
            The whole card is the door and always was; the arrow said nothing the picture
            and the title had not already said, and it said it thirty times.
            So a card now ends on what the entry itself carries: its source, its country.
            That is the only line that differs from card to card, and it differs because
            the record differs, not because a template decided to. The first entry still
            leads the page on its own weight — a record has a lead, and that is the tight
            reason — and every card beneath it is filed as what it holds. */}
        {(item.source_name || item.country) && (
          <p className="record-meta mt-auto pt-5 text-xs leading-relaxed text-record-muted">
            {[item.source_name, item.country].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>
    </Link>
  );
}