import React from 'react';
import { Link } from 'react-router-dom';
import useRecordImage from '@/components/climate/useRecordImage';
import SubjectMark from '@/components/climate/SubjectMark';

// A fixed thumbnail slot: a failed picture cannot move the headline or load the cover.
export default function RecordPhoneEntry({ item }) {
  const image = useRecordImage(item, { compact: true });
  return (
    <Link to={`/ClimateDetail/${item.entry_type}/${item.id}`} className="record-phone-entry" aria-label={`Read ${item.title}`}>
      <span className="record-phone-picture" aria-hidden="true">
        {image.src ? <img src={image.src} alt="" width="160" height="160" loading="lazy" decoding="async" onError={image.onError} /> : <SubjectMark subject={item.category || 'all'} size={34} />}
      </span>
      <div className="record-phone-copy">
        <h3>{item.title}</h3>
        {(item.source_name || item.country) && <span className="record-phone-source">{[item.source_name, item.country].filter(Boolean).join(' · ')}</span>}
        {image.src && image.credit && <span className="record-phone-credit">{image.borrowed && !/^(Illustrative|Illustration|Cover artwork|Record artwork)/i.test(image.credit) ? `${image.label} · ` : ''}{image.credit}</span>}
        {!image.src && <span className="record-phone-credit">{image.missingLabel}</span>}
      </div>
    </Link>
  );
}