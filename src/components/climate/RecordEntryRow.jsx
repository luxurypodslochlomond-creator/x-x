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
      <RecordEntryPicture image={image} />
      <div className="record-row-copy flex flex-1 flex-col">
        <div className="flex items-center gap-2.5">
          <span className="text-xs tabular-nums text-record-muted">{String(index + 1).padStart(2, '0')}</span>
          <RecordEntryKind item={item} />
        </div>
        <h3 className="record-row-title mt-3 leading-tight text-record-ink">{item.title}</h3>
        {item.summary && <p className="mt-3 text-sm leading-relaxed text-record-ink/80">{item.summary}</p>}
        {(item.source_name || item.country) && (
          <p className="record-meta mt-3 text-xs leading-relaxed text-record-muted">
            {[item.source_name, item.country].filter(Boolean).join(' · ')}
          </p>
        )}
        {!image.src && <span className="mt-3 text-xs text-record-muted">{image.missingLabel}</span>}
        <span className="mt-auto block pt-5 font-body text-xs font-bold text-record-mark">Read entry <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}