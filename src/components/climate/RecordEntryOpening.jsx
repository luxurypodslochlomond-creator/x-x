import React from 'react';
import { ArrowLeft } from 'lucide-react';
import RecordEntryHeroPlate from '@/components/climate/RecordEntryHeroPlate';
import RecordKindChip from '@/components/climate/RecordKindChip';
import EntryPictures from '@/components/climate/EntryPictures';

// The photograph and every published drawing share one reader, not two repeated blocks.
export default function RecordEntryOpening({ record, isSolution, back, backLabel = 'Back' }) {
  return (
    <div className="record-detail-image record-media-mount bg-record-paper">
      <div className="flex min-h-14 items-center justify-between gap-3 px-3 py-2">
        <RecordKindChip isSolution={isSolution} />
        {back && <button onClick={back} aria-label={backLabel} title={backLabel} className="flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm text-record-ink">
          <ArrowLeft className="h-[18px] w-[18px]" /><span>{backLabel}</span>
        </button>}
      </div>
      <EntryPictures entry={record} fallback={<div className="relative h-72 w-full lg:h-[420px]"><RecordEntryHeroPlate entry={record} isSolution={isSolution} /></div>} />
    </div>
  );
}