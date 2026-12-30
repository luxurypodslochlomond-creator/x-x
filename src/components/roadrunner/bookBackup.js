// ── THE BOOK, HANDED OVER WITHOUT LOSING A LINE OF IT ────────────────────────
// The book lives on one device, and that is the point: nothing leaves the hand it was written
// in. But a book that cannot leave the phone is not a book an office can work from, and a
// ledger with one copy is a bet, not a ledger.
//
// So the whole shelf comes out as one file — every ticket, every version, every job, every
// wagon, every driver, the readings — and it comes back the same way. Three rules make that
// safe rather than hopeful:
//
//   THE SEAL. Every hand-over carries a SHA-256 fingerprint of the book inside it. The sender
//   reads the first block of it down the phone; the receiver sees the same block after the file
//   is opened. If the two do not match, the file is not the file, and nothing is written. That
//   is how a man proves zero loss without trusting anybody's word, including ours.
//
//   THE SEALED ENVELOPE. A hand-over can be locked with a passphrase (PBKDF2-SHA-256, 210,000
//   rounds, AES-GCM-256). The file can then be sent through anything at all — a message, a
//   memory stick, an email that sits on a server — and it opens to nobody without the words.
//   The passphrase never leaves the two people, and is never stored.
//
//   NOTHING IS EVER OVERWRITTEN. Taking a book in only ever adds records this phone has never
//   seen. A newer version of a ticket already here is not replaced by an older one out of a
//   file, because that is the exact fault this file exists to prevent.
import { announceBook, forgetBook } from '@/components/roadrunner/bookStore';
import { safetyCopy } from '@/components/roadrunner/safetyCopy';

const KEY = 'roadrunner:book:v1';
const WHAT = 'roadrunner handover';
const VERSION = 2;
const ROUNDS = 210000;

// ── WHEN A COPY WAS LAST TAKEN ──────────────────────────────────────────────
// A file in a phone's downloads folder is only a copy if somebody knows when they last made
// one. This is that note, and nothing else: a date, kept beside the book, read by the sheet so
// it can say in plain words that the record has never left the handset.
const COPY_KEY = 'roadrunner:book:lastcopy';
export const lastCopy = () => {
  try {
    return localStorage.getItem(COPY_KEY) || '';
  } catch {
    return '';
  }
};

const text = (value) => new TextEncoder().encode(value);
const hex = (buffer) =>
  Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');

// ── A FINGERPRINT HAS TO BE OF THE SAME BYTES EVERY TIME ─────────────────────
// JSON.stringify keeps the order keys were written in, so the same book can produce two
// different strings and therefore two different fingerprints. Keys are sorted here, deeply,
// so the seal is of the contents and not of the order somebody happened to type them.
const canonical = (value) => {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.keys(value)
      .sort()
      .reduce((out, key) => {
        if (value[key] !== undefined) out[key] = canonical(value[key]);
        return out;
      }, {});
  }
  return value;
};

export const readWholeBook = () => {
  try {
    const held = JSON.parse(localStorage.getItem(KEY) || 'null');
    return {
      invoices: Array.isArray(held?.invoices) ? held.invoices : [],
      revisions: Array.isArray(held?.revisions) ? held.revisions : [],
      jobs: Array.isArray(held?.jobs) ? held.jobs : [],
      vehicles: Array.isArray(held?.vehicles) ? held.vehicles : [],
      drivers: Array.isArray(held?.drivers) ? held.drivers : [],
      readings: held?.readings && typeof held.readings === 'object' ? held.readings : null,
    };
  } catch {
    return { invoices: [], revisions: [], jobs: [], vehicles: [], drivers: [], readings: null };
  }
};

export const countsOf = (book) => ({
  tickets: book.invoices.length,
  versions: book.revisions.length,
  jobs: book.jobs.length,
  vehicles: book.vehicles.length,
  drivers: book.drivers.length,
  readings: book.readings ? 1 : 0,
});

export const sealOf = async (book) => {
  const digest = await crypto.subtle.digest('SHA-256', text(JSON.stringify(canonical(book))));
  return hex(digest);
};

const derive = async (passphrase, salt) => {
  const base = await crypto.subtle.importKey('raw', text(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ROUNDS, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
};

// ── OUT OF THE PHONE ─────────────────────────────────────────────────────────
// Returns the counts and the seal so the page can print them. The file is written by the
// browser, which is the only place it can be written without a server.
export async function handOverBook({ passphrase = '' } = {}) {
  const book = readWholeBook();
  const counts = countsOf(book);
  const total = counts.tickets + counts.jobs + counts.vehicles + counts.drivers;
  if (!total) throw new Error('nothing on the book yet');
  const seal = await sealOf(book);

  let envelope = { what: WHAT, version: VERSION, made_on: new Date().toISOString(), seal, book };
  let encrypted = false;

  if (passphrase.trim()) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await derive(passphrase.trim(), salt);
    const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, text(JSON.stringify(book)));
    envelope = {
      what: WHAT,
      version: VERSION,
      made_on: new Date().toISOString(),
      seal,
      encrypted: true,
      kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations: ROUNDS, salt: toBase64(salt) },
      iv: toBase64(iv),
      data: toBase64(new Uint8Array(sealed)),
    };
    encrypted = true;
  }

  const blob = new Blob([JSON.stringify(envelope, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `roadrunner-handover-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  // The copy itself is what matters; this is only the note that it happened, so the sheet can
  // stop saying it never has. If the browser refuses to keep the note, the file still went.
  try {
    localStorage.setItem(COPY_KEY, new Date().toISOString());
  } catch {
    /* Nothing to do: the hand-over succeeded, which is the part that counts. */
  }
  return { counts, seal, encrypted };
}

// ── A YEAR OF TICKETS IS MEGABYTES, AND A SPREAD OF THAT MANY ARGUMENTS IS A CRASH ──
// `String.fromCharCode(...bytes)` throws on a large book, which would have failed on exactly
// the hand-over that mattered — the big one at the end of the year. Chunked, it cannot.
const toBase64 = (bytes) => {
  let binary = '';
  const chunk = 0x8000;
  for (let at = 0; at < bytes.length; at += chunk) {
    binary += String.fromCharCode(...bytes.subarray(at, at + chunk));
  }
  return btoa(binary);
};

const fromBase64 = (value) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0));

// ── INTO THE PHONE ───────────────────────────────────────────────────────────
// The seal is checked before a single record is written. A file whose seal does not match its
// own contents is refused whole, because a book that half-loads is worse than one that does
// not load at all.
export async function openHandover(file, passphrase = '') {
  const held = JSON.parse(await file.text());
  if (!held || held.what !== WHAT || !held.seal) throw new Error('not a roadrunner handover');

  let book = held.book;
  if (held.encrypted) {
    if (!passphrase.trim()) throw new Error('that hand-over is locked');
    const key = await derive(passphrase.trim(), fromBase64(held.kdf.salt));
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromBase64(held.iv) },
      key,
      fromBase64(held.data)
    );
    book = JSON.parse(new TextDecoder().decode(plain));
  }
  if (!book || !Array.isArray(book.invoices)) throw new Error('not a roadrunner handover');

  const actual = await sealOf(book);
  if (actual !== held.seal) throw new Error('the seal does not match');
  return { book, seal: held.seal, encrypted: Boolean(held.encrypted), verified: true };
}

// ── PUTTING IT IN WITHOUT BREAKING WHAT IS ALREADY HERE ──────────────────────
const SHELVES = [
  ['invoices', 'tickets'],
  ['revisions', 'versions'],
  ['jobs', 'jobs'],
  ['vehicles', 'wagons'],
  ['drivers', 'drivers'],
];

export function mergeBook(incoming) {
  let state;
  try {
    state = JSON.parse(localStorage.getItem(KEY) || 'null') || {};
  } catch {
    state = {};
  }

  const added = { tickets: 0, versions: 0, jobs: 0, wagons: 0, drivers: 0, readings: 0 };

  for (const [shelf, word] of SHELVES) {
    const here = Array.isArray(state[shelf]) ? state[shelf] : [];
    const known = new Set(here.map((record) => record?.id).filter(Boolean));
    const fresh = (Array.isArray(incoming[shelf]) ? incoming[shelf] : []).filter(
      (record) => record?.id && !known.has(record.id)
    );
    state[shelf] = [...here, ...fresh];
    added[word] = fresh.length;
  }

  // The readings are one record about one man's own hours. A hand-over may fill them when this
  // phone has none, and may never overwrite the numbers the hand holding the phone typed.
  const mine = state.readings && typeof state.readings === 'object' ? state.readings : null;
  if (!mine && incoming.readings) {
    state.readings = incoming.readings;
    added.readings = 1;
  }

  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    // This wrote the book's storage without going through the store's own save, so the copy
    // the store holds in memory is now out of date: drop it first, then tell the rooms, so
    // every room re-reads what is actually on the phone rather than what it held a moment ago.
    forgetBook();
    // A hand-over taken in has changed the book, so every room is told: the drawer that was
    // open shows the restored tickets the moment they land, rather than after a reload.
    announceBook();
  } catch {
    throw new Error('no room');
  }
  return added;
}

// ── PUTTING BACK THE COPY THE BOOK KEPT OF ITSELF ────────────────────────────
// The daily copy taken by safetyCopy.js is handed through the same door as any other
// hand-over, on purpose: it is sealed, it is checked, and it is merged rather than written
// over. So a restore can put back a ticket a wrong tap deleted, and can never roll a newer
// version of a ticket backwards — which is the fault this whole file exists to prevent.
export async function restoreSafetyCopy() {
  const copy = safetyCopy();
  if (!copy) throw new Error('no copy on this phone yet');
  const envelope = {
    what: WHAT,
    version: VERSION,
    made_on: copy.on,
    seal: await sealOf(copy.book),
    book: copy.book,
  };
  const file = new File([JSON.stringify(envelope)], 'roadrunner-safety-copy.json', {
    type: 'application/json',
  });
  const opened = await openHandover(file, '');
  return mergeBook(opened.book);
}