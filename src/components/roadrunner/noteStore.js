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
// ── THE VOICE STAYS THE RECORD. THE WORDS ARE THE MACHINE'S, AND SAY SO ──────
// This file used to refuse transcription outright, on the argument that a machine's guess at
// what a driver said, printed as if it were what he said, is the confident wrong thing this
// book exists to avoid. That argument is still right, and it is why nothing here is ever
// transcribed by itself.
//
// But it was only half the truth, and the missing half cost the man the use of his own note: a
// recording nobody plays is a note nobody reads, the office cannot search it, and "if needed so
// boss or cowboy can remember" was the whole reason he asked for it. So the note keeps his
// voice — playable, uncut, the authority — and a machine's reading is kept in its own field,
// labelled as what it is, and produced only when he presses the button for that one note. The
// two never merge: `text` is never presented as his sentence, and the audio is never replaced
// by it. The record says which is which, every time it is shown.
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
    // The machine's reading of this note, empty until he asks for it. Kept apart from the
    // recording on purpose — see the note at the top of this file.
    text: '',
  };
  await run('readwrite', (store) => store.put(record));
  return record;
}

// Writing the words onto a note that already exists, so the audio is never re-recorded and
// never re-uploaded just to add a reading of it.
export async function setNoteText(id, text) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    const store = tx.objectStore(STORE);
    const held = store.get(id);
    held.onsuccess = () => {
      const before = held.result;
      if (before) store.put({ ...before, text: String(text || '').trim().slice(0, 4000) });
    };
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function listNotes() {
  if (!supported()) return [];
  const all = (await run('readonly', (store) => store.getAll())) || [];
  return all.sort((a, b) => (a.made_on < b.made_on ? 1 : -1));
}

export async function deleteNote(id) {
  await run('readwrite', (store) => store.delete(id));
}