import { IMAGES } from '@/components/climate/categoryImages';

const artwork = new Set(Object.values(IMAGES));
const stockHost = /^https?:\/\/(?:images|source)\.unsplash\.com\//i;

// An entry's photo is never replaced with a category picture or the cover.
export function entryPhotoSource(entry) {
  const src = String(entry?.image_url || '').trim();
  return src && !stockHost.test(src) && !artwork.has(src) ? src : '';
}

export function directImageSource(src = '') {
  return src.replace(
    /^https:\/\/base44\.app\/api\/apps\/[^/]+\/files\/mp\/public\//,
    'https://media.base44.com/images/public/'
  );
}

// These are the SAME Commons files at display size, not substitute pictures.
export function recordImageCandidates(src) {
  if (!src) return [];
  const direct = directImageSource(src);
  const commons = direct.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/([a-f0-9]\/[^/]+\/.+\.(?:png|jpe?g))$/i);
  const thumb = commons ? `${commons[1]}/thumb/${commons[2]}/960px-${commons[2].split('/').pop()}` : null;
  return [...new Set([thumb, direct, src].filter(Boolean))];
}

export function uniqueEntryPhotos(entries) {
  const seen = new Set();
  return entries.filter(entry => {
    const src = directImageSource(entryPhotoSource(entry));
    if (!src || seen.has(src)) return false;
    seen.add(src);
    return true;
  });
}