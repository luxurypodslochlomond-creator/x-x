import { useSyncExternalStore } from 'react';

const QUERY = '(max-width: 639px)';
const snapshot = () => window.matchMedia(QUERY).matches;
const serverSnapshot = () => false;
function subscribe(listener) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

export default function useRecordPhone() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}