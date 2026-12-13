import React from 'react';
import { Link } from 'react-router-dom';
import useRecordEntryMedia from '@/components/climate/useRecordEntryMedia';
import RecordMediaImage from '@/components/climate/RecordMediaImage';
import { RoomMarkSolution, RoomMarkCrisis } from '@/components/climate/RoomMarks';

const STANDING = { single_source: 'One origin says so', corroborated: 'Two independent origins agree', official_record: 'The body itself put this on the record' };

export default function RecordPhoneLead({ entry }) {
  const image = useRecordEntryMedia(entry);
  const href = `/ClimateDetail/${entry.entry_type}/${entry.id}`;
  const solution = entry.entry_type === 'solution';
  const Mark = solution ? RoomMarkSolution : RoomMarkCrisis;
  return (
    <>
      <div aria-hidden="true" className="record-eq-stroke" />
      <article className="record-eq-entry" data-record-layout="compact">
        {image.src && <Link to={href} className="record-eq-visual" aria-label={`Open ${entry.title}`}>
          <figure className="m-0">
            <RecordMediaImage image={image} alt={image.alt} priority unobscured className="record-eq-picture" imageClassName="block h-auto w-full object-contain" />
            <figcaption>{image.credit || 'Image credit not supplied'}</figcaption>
          </figure>
        </Link>}
        <span className="record-eq-kind flex items-center gap-2">
          <span aria-hidden="true"><Mark size={28} /></span>
          {solution ? 'Solution' : 'Crisis'} · one entry, whole
        </span>
        <h2>{entry.title}</h2>
        <p className="record-eq-source">
          {entry.source_name || 'named on the entry'}
          <a href={entry.source_url} target="_blank" rel="noopener noreferrer"> source ↗</a>
        </p>
        <p className="record-eq-facts">
          {STANDING[entry.verification] || STANDING.single_source}{' · '}
          {entry.editor ? `signed ${entry.editor}` : 'unsigned — and the record says so'}
        </p>
        <Link to={href} className="record-eq-open">Open this entry →</Link>
      </article>
    </>
  );
}