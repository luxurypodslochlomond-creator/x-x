import { shrinkPhoto } from '@/components/roadrunner/podStore';

// ── THE PAPER ITSELF, KEPT ON THE PHONE ──────────────────────────────────────
// The crossing room has always known which papers a man says he is carrying. It has never
// held the papers. A tick is a memory — "I believe the CMR is in the door pocket" — and at a
// barrier a memory is the one thing that cannot be handed over. The photograph is the thing.
//
// So each paper can carry its own picture, kept here in the browser's own database on this
// handset, exactly as a POD is. Not on a server, not in a bucket, nowhere a URL could point at
// it: a CMR carries a customer's name and a signature, and the man who owns the paperwork is
// the man holding the phone.
//
// The same trade is made and it is stated the same way: this is one device's paper. Clearing
// the browser's data takes it, and so does losing the handset. That is the cost of a document
// that was never uploaded, and it is still the right way round for a man's own wallet.
const DB_NAME = 'roadrunner-crossing';
const STORE = 'papers';
const VERSION = 1;

const open = () =>
  new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('no store on this phone'));
      return;
    }
    const request = indexedDB.open(DB_NAME, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'key' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

export async function savePaperPhoto(key, file, meta = {}) {
  // Shrunk to the size a document is actually read at, before it is kept — the same rule the
  // POD follows, and for the same reason: a year of four-megabyte photographs fills a phone.
  const blob = await shrinkPhoto(file);
  const db = await open();
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put({ key, blob, ...meta });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export async function getPaperPhoto(key) {
  const db = await open();
  try {
    return await new Promise((resolve, reject) => {
      const request = db.transaction(STORE, 'readonly').objectStore(STORE).get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
}

// Keys only, in one read: the room has to say which papers have a picture without pulling a
// two-megabyte CMR off the disk for every line on the page.
export async function listPaperKeys() {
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

export async function deletePaperPhoto(key) {
  const db = await open();
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}