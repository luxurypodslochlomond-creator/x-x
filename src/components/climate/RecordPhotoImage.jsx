import React, { useState } from 'react';
import { storeClimatePhotos } from '@/components/climate/climatePhotoCache';

// Keep the frame still, and save only a photograph the reader actually loaded.
export default function RecordPhotoImage({ photo, priority = false }) {
  const [state, setState] = useState('loading');
  return (
    <span className="record-photo-image relative block aspect-[3/2] w-full overflow-hidden bg-record-bone">
      {state !== 'loaded' && <span className="absolute inset-0 flex items-center justify-center px-3 text-center font-body text-xs leading-relaxed text-record-muted">{state === 'failed' ? 'Photograph unavailable' : 'Loading photograph…'}</span>}
      {state !== 'failed' && <img
        src={photo.display_url || photo.image_url}
        alt={photo.caption || 'Photograph on the record'}
        width="900"
        height="600"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable="false"
        onLoad={() => { setState('loaded'); void storeClimatePhotos([photo]); }}
        onError={() => setState('failed')}
        className="absolute inset-0 h-full w-full object-cover"
      />}
    </span>
  );
}