// ── THE PICTURE OF THE POD, KEPT ON THE PHONE ─────────────────────────────────
// James's fourth note, 15 December: "the best way for a driver to send a POD in". The
// honest answer is that he should not have to send it anywhere. A proof of delivery is a
// photograph of a signature at a gate; the moment it is uploaded it is a copy of somebody
// else's signature sitting on a server, and the driver has gained nothing but a thing that can
// be lost, watched or asked for.
//
// So it is kept here, in the browser's own database on this handset, next to the book it
// belongs to. Not in the book's own record — a photograph is far too big for that shelf — and
// not on the server, not in a bucket, not anywhere a URL could point at it. The job record
// carries only the fact that a picture exists, when it was taken and how big it is; the pixels
// themselves never leave the device they were taken on.
//
// The one cost, said plainly because the book never hides one: this is one device's POD, the
// same as it is one device's book. Clearing the browser's data takes it, and so does losing the
// phone. That is the trade for a signature that was never uploaded anywhere, and it is the
// right way round for a man's own paperwork.
const DB_NAME = 'roadrunner-pods';
const STORE = 'pods';
const VERSION = 1;

const open = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'job_id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

// ── THE PHOTOGRAPH IS MADE SMALL BEFORE IT IS KEPT ───────────────────────────
// A modern phone camera writes a four-megabyte picture, and a phone that has been in a yard
// for a year has no room for a hundred of them. It is drawn once through a canvas at the size
// a signature is actually read at, and stored as a JPEG. Nothing is cropped and nothing is
// sharpened: it is the same photograph, kept at the size it needs to be.
//
// If the browser cannot decode the file at all — some handsets hand over a format the canvas
// will not take — the original is kept instead. A picture that is too big is a nuisance; a
// picture that was thrown away is a POD the driver no longer has.
export async function shrinkPhoto(file, max = 1600) {
  try {
    const bitmap = await window.createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext('2d');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const shrunk = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    return shrunk || file;
  } catch {
    return file;
  }
}

// ── NOTHING TAKEN IS EVER THROWN AWAY ────────────────────────────────────────
// This used to overwrite the held record, so "take another" destroyed the first photograph. On a
// paper trail that is the worst fault there is: the first shot is the one taken at the gate with
// the customer still standing there, and the second is the one taken in the cab afterwards
// because the first looked blurred. A re-take must sit BESIDE the original, never on top of it.
//
// So the record keeps the newest picture as its own blob — which is what the invoice copy and the
// hand-over send, because a man sends the one he chose — and the ones it replaced in `earlier`,
// capped at four. Read back, the phone can say how many times it was photographed, which is the
// honest answer to "is that the only copy?".
export async function savePod(jobId, blob, meta = {}) {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const store = tx.objectStore(STORE);
      let written = null;
      // The read happens inside the same transaction, so nothing can be written between the
      // looking and the putting — which is exactly the race that would lose a photograph.
      const held = store.get(jobId);
      held.onsuccess = () => {
        const before = held.result;
        const earlier = before?.blob
          ? [
              ...(before.earlier || []),
              { blob: before.blob, saved_at: before.saved_at || '', name: before.name || '', bytes: before.blob.size || 0 },
            ].slice(-4)
          : before?.earlier || meta.earlier || [];
        written = { job_id: jobId, blob, ...meta, earlier };
        store.put(written);
      };
      tx.oncomplete = () => resolve(written);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('The photograph was not written.'));
    });
  } finally {
    db.close();
  }
}

export async function getPod(jobId) {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const request = db.transaction(STORE, 'readonly').objectStore(STORE).get(jobId);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
}

// ── WHICH JOBS HAVE A PICTURE, WITHOUT OPENING ONE ───────────────────────────
// The "nothing missed" register has to know, for every job on the sheet, whether a photograph
// is actually sitting on this phone. Asking with getPod() would pull a two-megabyte JPEG off
// the disk for each job and throw the pixels away; this asks for the keys only, in one
// transaction, so a sheet of three hundred jobs costs one read and never touches a signature.
export async function listPodIds() {
  const db = await open();
  try {
    const keys = await new Promise((resolve, reject) => {
      const request = db.transaction(STORE, 'readonly').objectStore(STORE).getAllKeys();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
    return new Set(keys);
  } finally {
    db.close();
  }
}

export async function deletePod(jobId) {
  const db = await open();
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(jobId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}