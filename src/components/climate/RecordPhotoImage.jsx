import React from 'react';
import { storeClimatePhotos } from '@/components/climate/climatePhotoCache';
import useRecordImage from '@/components/climate/useRecordImage';
import RecordMediaImage from '@/components/climate/RecordMediaImage';

export default function RecordPhotoImage({ photo, priority = false }) {
  const image = useRecordImage({ ...photo, image_url: photo.display_url || photo.image_url });
  if (!image.src) return <span className="grid aspect-[3/2] w-full place-items-center bg-record-bone px-3 text-center font-body text-xs text-record-muted">Photograph unavailable</span>;
  return <RecordMediaImage
    image={{ ...image, onLoad: () => { void storeClimatePhotos([photo]); } }}
    alt={photo.caption || 'Photograph on the record'}
    priority={priority}
    className="record-photo-image aspect-[3/2] w-full overflow-hidden bg-record-bone"
    imageClassName="absolute inset-0 h-full w-full object-cover"
  />;
}