import React from 'react';
import { Link } from 'react-router-dom';
import useRecordEntryMedia from '@/components/climate/useRecordEntryMedia';
import RecordEntryPicture from '@/components/climate/RecordEntryPicture';
import RecordEntryKind from '@/components/climate/RecordEntryKind';

export default function RecordHoldingItem({ item, ratio = '16/10', plain = false }) {
  // A drawing made about this entry is its picture; the drawn plate stands where there is
  // neither a photograph nor a drawing. See the note in RecordEntryRow.
  const image = useRecordEntryMedia(item);
  return (
    <Link
      to={`/ClimateDetail/${item.entry_type}/${item.id}`}
      className={plain ? 'group block min-w-0' : 'group block border-t border-record-ink/25 py-4 first:border-t-0 first:pt-0'}
    >
      <RecordEntryPicture image={image} entry={item} ratio={ratio} />
      <div className="record-holding-copy mt-2">
        <RecordEntryKind item={item} />
        <h3 className="record-holding-small-title mt-1.5 leading-snug text-record-ink group-hover:text-record-red">{item.title}</h3>
        {item.source_name && <p className="record-meta mt-1.5 text-xs text-record-muted">{item.source_name}</p>}
      </div>
    </Link>
  );
}