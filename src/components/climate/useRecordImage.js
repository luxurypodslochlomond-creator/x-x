import { useState } from 'react';
import { entryPhotoSource, recordImageCandidates } from '@/components/climate/recordImageSource';

// One rule on the phone, the desk and the entry: the actual photo or no photo.
// Failures belong to this entry AND this URL, not the next record in a reused view.
export default function useRecordImage(entry) {
  const source = entryPhotoSource(entry);
  const key = `${entry?.id || ''}:${source}`;
  const [failure, setFailure] = useState({ key: '', urls: [] });
  const failed = failure.key === key ? failure.urls : [];
  const src = recordImageCandidates(source).find(url => !failed.includes(url));
  return {
    src,
    credit: src ? entry?.image_credit : undefined,
    borrowed: false,
    illustrative: false,
    label: 'Photograph',
    missingLabel: source ? 'Photograph unavailable' : 'No entry photograph supplied',
    onError: () => {
      if (!src) return;
      setFailure(previous => ({
        key,
        urls: [...new Set([...(previous.key === key ? previous.urls : []), src])],
      }));
    },
  };
}