import React from 'react';
import { Link } from 'react-router-dom';
import useRecordEntryMedia from '@/components/climate/useRecordEntryMedia';
import RecordMediaImage from '@/components/climate/RecordMediaImage';
import RecordKindStamp from '@/components/climate/RecordKindStamp';
import recordKindOf from '@/components/climate/recordKinds';
import { RoomMarkSolution, RoomMarkCrisis } from '@/components/climate/RoomMarks';

export default function RecordPhoneEntry({ item, priority = false }) {
  const image = useRecordEntryMedia(item);
  const Mark = item.entry_type === 'solution' ? RoomMarkSolution : RoomMarkCrisis;
  return (
    <Link to={`/ClimateDetail/${item.entry_type}/${item.id}`} className="record-phone-entry" data-has-image={Boolean(image.src)} data-record-kind={recordKindOf(item.entry_type)} aria-label={`Read ${item.title}`}>
      {image.src && <figure className="record-phone-art">
        <RecordMediaImage image={image} alt={image.alt} priority={priority} unobscured className="record-phone-picture" imageClassName="block h-auto w-full object-contain" />
        <figcaption className="record-phone-credit">{image.credit || 'Image credit not supplied'}</figcaption>
      </figure>}
      <div className="record-phone-copy">
        <div className="record-phone-entry-line">
          <span className="flex items-center gap-2"><span aria-hidden="true"><Mark size={28} /></span><RecordKindStamp kind={item.entry_type} /></span>
          {item.country && <span className="record-phone-location">{item.country}</span>}
        </div>
        <h3>{item.title}</h3>
        {item.source_name && <span className="record-phone-source">{item.source_name}</span>}
        {!image.src && image.missingLabel === 'Photograph unavailable' && <span className="record-phone-credit">{image.missingLabel}</span>}
      </div>
    </Link>
  );
}