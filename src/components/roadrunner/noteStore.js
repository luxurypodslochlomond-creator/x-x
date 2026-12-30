// ── THE NOTES A MAN MAKES HIMSELF, ON THE PHONE HE IS HOLDING ────────────────
// Brian, 27 December: "easiest way in world missing bro... document etc vintage voice notes if
// needed so boss or cowboy can remember". He is right that the easiest way into a book is not a
// form: it is saying a thing out loud in the cab while it is still true, and having it still be
// there in three weeks when somebody asks what was said at the gate.
//
// So a note is a recording, kept in the same place the photographs are kept: this handset, in
// IndexedDB, never uploaded, never counted, never sent. There is no name to type, no title to
// invent and no account to sign into — the time it was made is the only label it needs, because
// the man who made it knows what he was looking at.
//
// Nothing here is a transcription. A machine's guess at what a driver said, printed as if it
// were what he said, is exactly the kind of confident wrong thing this book refuses: the note
// is his voice, and his voice is the record.
const DB_NAME = 'roadrunner-notes';
const DB_VERSION = 1;
const STORE = 'notes';

const supported = () => typeof indexedDB !== 'undefined';

const open = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const run = async (mode, work) => {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = work(tx.objectStore(STORE));
    tx.oncomplete = () => {
      db.close();
      resolve(request ? request.result : undefined);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
};

// `about` is the job number a note was made against, when it was made from a run. It is a
// string copied off the job, not a link: a note must still make sense in a year if the job it
// was made on has been taken off the sheet.
export async function saveNote(blob, seconds, about = '') {
  const record = {
    id: `note-${Date.now().toString(36)}`,
    made_on: new Date().toISOString(),
    seconds: Math.max(1, Math.round(seconds || 0)),
    about: String(about || '').slice(0, 40),
    blob,
  };
  await run('readwrite', (store) => store.put(record));
  return record;
}

export async function listNotes() {
  if (!supported()) return [];
  const all = (await run('readonly', (store) => store.getAll())) || [];
  return all.sort((a, b) => (a.made_on < b.made_on ? 1 : -1));
}

export async function deleteNote(id) {
  await run('readwrite', (store) => store.delete(id));
}