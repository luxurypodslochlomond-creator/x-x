// ── ONE SHRINKING RULE FOR EVERY PICTURE THE RECORD IS HANDED ───────────────────
// A photograph straight from a phone camera is often 10–20 MB, and on a phone that is the
// difference between a picture appearing and a blank space. So it is shrunk here, in the
// browser, before it is ever stored — never afterwards, and never on a server the sender
// cannot see.
//
// This lived inside one form and was about to be copied into a second, which is how a
// record ends up treating the same photograph two different ways depending on which door
// it came through. It lives here once now, and every door that takes a picture reads it.
export const MAX_WIDTH = 1800; // wide enough to look sharp on a phone at 3× and on a desktop
export const QUALITY = 0.82; // the point where a photograph still looks like itself

export async function shrinkForWeb(file) {
  const bitmap = await window.createImageBitmap(file);
  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', QUALITY));
  bitmap.close?.();
  return new File([blob], `${(file.name || 'photo').replace(/\.[^.]+$/, '')}.jpg`, { type: 'image/jpeg' });
}

export const size = (bytes) => (bytes > 1024 * 1024 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`);