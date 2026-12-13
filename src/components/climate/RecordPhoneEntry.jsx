import React from 'react';
import { Link } from 'react-router-dom';
import useRecordImage from '@/components/climate/useRecordImage';
import RecordMediaImage from '@/components/climate/RecordMediaImage';

// A fixed thumbnail slot: a failed picture cannot move the headline or load the cover.
export default function RecordPhoneEntry({ item, priority = false }) {
  const image = useRecordImage(item, { entryOnly: true });
  return (
    <Link to={`/ClimateDetail/${item.entry_type}/${item.id}`} className="record-phone-entry" data-has-image={Boolean(image.src)} aria-label={`Read ${item.title}`}>
      {image.src && <RecordMediaImage image={image} priority={priority} className="record-phone-picture" imageClassName="block h-full w-full object-contain" />}
      <div className="record-phone-copy">
        <h3>{item.title}</h3>
        {(item.source_name || item.country) && <span className="record-phone-source">{[item.source_name, item.country].filter(Boolean).join(' · ')}</span>}
        {image.src && image.credit && <span className="record-phone-credit">{image.borrowed && !/^(Illustrative|Illustration|Cover artwork|Record artwork)/i.test(image.credit) ? `${image.label} · ` : ''}{image.credit}</span>}
        {!image.src && <span className="record-phone-credit">{image.missingLabel}</span>}
      </div>
    </Link>
  );
}