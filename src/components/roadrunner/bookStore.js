// ── THE BOOK ON THE DEVICE ────────────────────────────────────────────────────
// The book used to live on the server, behind an admin door: a haulier had to sign in as
// a keeper of the whole platform to open his own invoices, and a man at a gate on a phone
// with no signal could not open his own book at all. That was the wrong way round. A
// ledger of money owed to a named person by a named person is not platform data — it is
// the haulier's own paperwork, and it belongs on the phone in his pocket.
//
// So the book is kept here, on the device, in the same browser that typed it. No sign-in,
// no server, no door. It opens in a yard with no signal because there is nothing to fetch.
//
// What that means, said plainly, because it matters: this book is one device's book. The
// phone that typed a ticket is the phone that holds it. That is the point — nothing leaves
// the hand it was written in — and it is also the one thing to know before it is relied on
// for a year's accounts.
//
// The shape of a record is unchanged, so everything built on it — the sheet, the PDF, the
// versions, the drawer — reads exactly what it read before. Only the shelf it sits on has
// moved.
import { connectWork } from '@/components/roadrunner/workLinks';
import { keepSafetyCopy } from '@/components/roadrunner/safetyCopy';

const KEY = 'roadrunner:book:v1';

// ── THE BOOK ANNOUNCES ITSELF ────────────────────────────────────────────────
// A ledger that only tells the room it was written in is a ledger a man has to walk around.
// Every write here says so once, in this tab, to anything listening — the sheet, the trucks,
// the readings, the digestion, the drawer. No polling and no timer: a phone in a pocket
// costs nothing, and a lay-by with no signal behaves exactly as it does on a desk.
const listeners = new Set();

export const subscribeToBook = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const announceBook = () => {
  listeners.forEach((fn) => {
    // A listener that throws must never stop the write that just happened, nor the other
    // rooms waiting behind it. The book is already saved; this is only the telling.
    try {
      fn();
    } catch {
      /* Nothing to do. */
    }
  });
};

const blank = () => ({ invoices: [], revisions: [], jobs: [], vehicles: [], drivers: [] });

// ── THE BOOK IS PARSED ONCE, NOT ONCE PER QUESTION ───────────────────────────
// Every room asks the book its own questions — the sheet asks for the jobs, then the invoices
// behind them, then the wagons — and until now each question went back to the disk: the whole
// book was read out of storage, parsed, and every job re-linked to every invoice, again and
// again, for one page. Nine times on the job sheet alone. On a phone that is the pause between
// tapping a door and seeing anything, and it grows with the book: a year of tickets reads
// slower than a week of them.
//
// So the parsed book is held here, in memory, for as long as the app is open. It is dropped the
// moment anything else changes it — a save, a hand-over taken in, another window writing the
// same book — so it can never show a figure that is not on the phone. Nothing is written from
// here: every change still goes through write() below, which saves first and then tells the
// rooms. What this removes is the re-reading, not the saving.
let kept = null;

// For anything that writes the book's storage without going through write() — the hand-over in
// bookBackup.js does exactly that — so the next question is answered from the disk, not memory.
export const forgetBook = () => {
  kept = null;
};

const readFromDisk = () => {
  try {
    const held = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!held || !Array.isArray(held.invoices)) return blank();
    return connectWork({
      invoices: held.invoices,
      revisions: Array.isArray(held.revisions) ? held.revisions : [],
      // ── THE SHEET SITS ON THE SAME SHELF ──
      // A book kept before the job sheet existed has no jobs key at all, and that is not a
      // fault to repair: it gets an empty sheet and every invoice it already held stays put.
      jobs: Array.isArray(held.jobs) ? held.jobs : [],
      readings: held.readings && typeof held.readings === 'object' ? held.readings : null,
      // ── THE WAGONS SIT ON THE SAME SHELF ──
      // A book kept before the wagon's page existed has no vehicles key, and that is not a
      // fault to repair: it gets an empty yard and every ticket it already held stays put.
      vehicles: Array.isArray(held.vehicles) ? held.vehicles : [],
      // ── AND THE MEN SIT ON IT TOO ──
      // Brian, 29 December: "bro needs to be able to add trucks etc bro and drivers bro".
      // A driver is not a wagon and must not be filed as one: his card, his CPC and his
      // medical are dates of his own, and a fleet that can only hold plates is a fleet with
      // half the risk missing. A book kept before this key existed simply gets an empty shelf.
      drivers: Array.isArray(held.drivers) ? held.drivers : [],
    });
  } catch {
    // A book that cannot be read is not a book that should be wiped: the caller gets an
    // empty shelf and nothing on disk is touched.
    return blank();
  }
};

const read = () => {
  if (!kept) kept = readFromDisk();
  return kept;
};

const write = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Nothing was saved, so nothing in memory may claim otherwise: the next question goes
    // back to the disk and gets what is actually on the phone.
    kept = null;
    // No room left on the device. The screen still works for this session; it is the one
    // honest failure this store has, and it is not silent on the way out.
    throw new Error('This phone has no room left to keep the book. Free some space and save again.');
  }

  // ── AND THE BOOK IS LINKED AGAIN, HERE, ONCE ──
  // Reading from the disk used to re-link every job to the invoice that billed it, so a ticket
  // written a moment ago was connected the next time any room asked. Holding the book in memory
  // would have taken that away, leaving a new job's lamp reading yesterday's answer. So the
  // linking happens on the save instead of on every question — the same work, done once.
  try {
    kept = connectWork(state);
  } catch {
    // If the book cannot be linked, it is not held in memory at all: the next room reads it
    // off the phone and works it out there, which is exactly what happened before.
    kept = null;
  }

  // ── AND IT KEEPS A COPY OF ITSELF, ONCE A DAY ──
  // The first write of a new day keeps the whole book as it stood beside it, so a ticket
  // deleted by a wrong tap can be put back without a server. See safetyCopy.js for what
  // this copy does and does not survive — it never leaves the phone.
  keepSafetyCopy(state);
  announceBook();
};

const stamp = () => new Date().toISOString();
const newId = () => `rr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

// Newest first, the way the book has always been read, and by whichever date the caller
// asked for — a ticket is ordered by when it was written, a version by when it was kept.
const ordered = (rows, sort) => {
  const field = String(sort || '-created_date').replace(/^-/, '');
  const newestFirst = String(sort || '-created_date').startsWith('-');
  return [...rows].sort((a, b) => {
    const left = a[field] || '';
    const right = b[field] || '';
    if (left === right) return 0;
    return (left < right ? -1 : 1) * (newestFirst ? -1 : 1);
  });
};

const withLimit = (rows, limit) => (limit ? rows.slice(0, limit) : rows);

export const bookInvoices = {
  // Same call shape the server had, so the pages that read the book did not have to change
  // their minds about how a book is read.
  list: (options = {}) => withLimit(ordered(read().invoices, options.sort), options.limit),

  filter: (query = {}, options = {}) => {
    const rows = read().invoices.filter((invoice) =>
      Object.entries(query).every(([key, value]) => invoice[key] === value)
    );
    return withLimit(ordered(rows, options.sort), options.limit);
  },

  create: (data) => {
    const state = read();
    const record = { ...data, id: newId(), created_date: stamp(), updated_date: stamp() };
    state.invoices = [record, ...state.invoices];
    write(state);
    return record;
  },

  update: (id, data) => {
    const state = read();
    const index = state.invoices.findIndex((invoice) => invoice.id === id);
    if (index === -1) throw new Error('That ticket is not in this phone’s book any more.');
    const record = { ...state.invoices[index], ...data, id, updated_date: stamp() };
    state.invoices[index] = record;
    write(state);
    return record;
  },

  delete: (id) => {
    const state = read();
    state.invoices = state.invoices.filter((invoice) => invoice.id !== id);
    // A ticket's versions go with it. A version of nothing is not a record, it is litter.
    state.revisions = state.revisions.filter((revision) => revision.invoice_id !== id);
    write(state);
  },
};

export const bookRevisions = {
  list: (options = {}) => withLimit(ordered(read().revisions, options.sort), options.limit),

  filter: (query = {}, options = {}) => {
    const rows = read().revisions.filter((revision) =>
      Object.entries(query).every(([key, value]) => revision[key] === value)
    );
    return withLimit(ordered(rows, options.sort), options.limit);
  },

  create: (data) => {
    const state = read();
    const record = { ...data, id: newId(), created_date: stamp() };
    state.revisions = [record, ...state.revisions];
    write(state);
    return record;
  },
};

// ── THE JOB SHEET'S OWN SHELF ─────────────────────────────────────────────────
// James's page, 15 December: a job is written down before it is priced. So a job lives
// here in its own right — its own number, its own run, its own three ticks — instead of only
// existing because it was billed. An invoice can be made from the jobs that are finished.
export const bookJobs = {
  list: (options = {}) => withLimit(ordered(read().jobs, options.sort), options.limit),

  filter: (query = {}, options = {}) => {
    const rows = read().jobs.filter((job) =>
      Object.entries(query).every(([key, value]) => job[key] === value)
    );
    return withLimit(ordered(rows, options.sort), options.limit);
  },

  create: (data) => {
    const state = read();
    const record = { ...data, id: newId(), created_date: stamp(), updated_date: stamp() };
    state.jobs = [record, ...state.jobs];
    write(state);
    return record;
  },

  update: (id, data) => {
    const state = read();
    const index = state.jobs.findIndex((job) => job.id === id);
    if (index === -1) throw new Error('That job is not on this phone’s sheet any more.');
    const record = { ...state.jobs[index], ...data, id, updated_date: stamp() };
    state.jobs[index] = record;
    write(state);
    return record;
  },

  delete: (id) => {
    const state = read();
    state.jobs = state.jobs.filter((job) => job.id !== id);
    write(state);
  },
};

// ── THE READINGS ─────────────────────────────────────────────────────────────
// The numbers a driver already owns: the hours off his own tacho and the two dates off his own
// wagon. Kept as one record on the device, because they are one answer to one question — what
// will stop me first — and because there is nothing here that should ever be sent anywhere to
// be watched. One record, not a history: the book needs the current figures, not a log of him.
export const bookReadings = {
  get: () => read().readings || null,
  save: (data) => {
    const state = read();
    state.readings = { ...data, updated_date: stamp() };
    write(state);
    return state.readings;
  },
};

// ── THE WAGON'S OWN SHELF ────────────────────────────────────────────────────
// James's third note, 15 December: the motor has a life no job owns — tests, inspections,
// calibrations, papers, insurance. It sits here beside the jobs because it is the same book
// and the same phone, and because a wagon's dates are nobody else's business.
//
// One record is one wagon. Its lines are kept inside it rather than in a table of their own,
// so a wagon is written or read in one move and a phone on a bad signal cannot end up with a
// line belonging to a wagon it has never heard of.
export const bookVehicles = {
  list: (options = {}) => withLimit(ordered(read().vehicles, options.sort), options.limit),

  get: (id) => read().vehicles.find((vehicle) => vehicle.id === id) || null,

  create: (data) => {
    const state = read();
    const record = { ...data, lines: data.lines || [], id: newId(), created_date: stamp(), updated_date: stamp() };
    state.vehicles = [record, ...state.vehicles];
    write(state);
    return record;
  },

  update: (id, data) => {
    const state = read();
    const index = state.vehicles.findIndex((vehicle) => vehicle.id === id);
    if (index === -1) throw new Error('That wagon is not on this phone’s book any more.');
    const record = { ...state.vehicles[index], ...data, id, updated_date: stamp() };
    state.vehicles[index] = record;
    write(state);
    return record;
  },

  delete: (id) => {
    const state = read();
    state.vehicles = state.vehicles.filter((vehicle) => vehicle.id !== id);
    write(state);
  },
};

// ── THE MEN'S OWN SHELF ─────────────────────────────────────────────────────
// Brian, 29 December: "and drivers bro". A driver is the other half of a fleet, and the half
// that takes the licence away just as fast: a card out of date or a CPC not done stops a man
// earning exactly the way an expired test stops a wagon. So he is kept like a wagon — a name,
// a number to ring him on, and the dates that are his — and read by the same lamp maths, so
// nothing in the product has to learn a second way of counting days.
//
// One record is one man. His dates live inside him for the same reason a wagon's do: a phone
// on a bad signal must never end up with a date belonging to somebody it has never heard of.
export const bookDrivers = {
  list: (options = {}) => withLimit(ordered(read().drivers || [], options.sort), options.limit),

  get: (id) => (read().drivers || []).find((driver) => driver.id === id) || null,

  create: (data) => {
    const state = read();
    const record = { ...data, lines: data.lines || [], id: newId(), created_date: stamp(), updated_date: stamp() };
    state.drivers = [record, ...(state.drivers || [])];
    write(state);
    return record;
  },

  update: (id, data) => {
    const state = read();
    const drivers = state.drivers || [];
    const index = drivers.findIndex((driver) => driver.id === id);
    if (index === -1) throw new Error('That driver is not on this phone’s book any more.');
    const record = { ...drivers[index], ...data, id, updated_date: stamp() };
    drivers[index] = record;
    state.drivers = drivers;
    write(state);
    return record;
  },

  delete: (id) => {
    const state = read();
    state.drivers = (state.drivers || []).filter((driver) => driver.id !== id);
    write(state);
  },
};

// ── ANOTHER WINDOW ON THE SAME BOOK ──────────────────────────────────────────
// Two tabs, or the saved app beside a browser tab, are the same book on the same phone. When
// one of them saves, the browser tells the other — so the held copy is dropped and the rooms
// are told. Without this, holding the book in memory would have made a second window show
// yesterday's figures; a cleared storage arrives with a null key and is the same news.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== KEY && event.key !== null) return;
    kept = null;
    announceBook();
  });
}

// One name for the shelf, so a page can say which book it means without importing two
// things and remembering which is which.
export const book = {
  RoadrunnerInvoice: bookInvoices,
  RoadrunnerRevision: bookRevisions,
  RoadrunnerJob: bookJobs,
  RoadrunnerReadings: bookReadings,
  RoadrunnerVehicle: bookVehicles,
  RoadrunnerDriver: bookDrivers,
};