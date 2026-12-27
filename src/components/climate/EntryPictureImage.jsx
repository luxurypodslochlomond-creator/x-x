import React from 'react';
import useRecordImage from '@/components/climate/useRecordImage';
import RecordMediaImage from '@/components/climate/RecordMediaImage';

export default function EntryPictureImage({ picture, onOpen }) {
  const image = useRecordImage(picture);
  return (
    <button type="button" onClick={onOpen} disabled={!image.src}
      aria-label={`Enlarge ${picture.caption}`}
      className="block aspect-[4/3] w-full shrink-0 snap-center bg-record-bone text-record-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-red">
      {image.src ? <RecordMediaImage image={image} alt={picture.caption} unobscured className="h-full w-full" imageClassName="block h-full w-full object-contain" />
        : <span className="p-4 text-sm">This image could not be opened.</span>}
    </button>
  );
}