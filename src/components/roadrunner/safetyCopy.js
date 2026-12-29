// ── THE BOOK KEEPS A COPY OF ITSELF ───────────────────────────────────────────
// The book lives on one phone, and that is the point — nothing leaves the hand it was written
// in. But a ledger with one copy is a bet, not a ledger, and the bet is a man's year of
// invoices against a dropped handset or a wrong tap that deletes a ticket.
//
// So the book takes a copy of itself, once a day, without being asked: the first time anything
// is written on a new day, the whole book as it stood is kept beside it. Yesterday can then be
// put back, which is the only way a mistake gets undone without a server.
//
// ── WHAT THIS IS AND IS NOT, SAID PLAINLY ────────────────────────────────────
// This copy sits on the same phone as the book. It survives a bad edit, an accidental delete
// and a broken save. It does NOT survive losing the phone or clearing the browser, and no
// amount of code on the device can change that. The copy that survives those is the file taken
// off the phone, which is why the front door offers both and says which is which.
//
// One copy, overwritten once a day, deliberately: five daily snapshots of a year's book would
// fill a phone's storage and the book itself would then fail to save, which is the exact fault
// this file exists to prevent.
const COPY_KEY = 'roadrunner:book:safety:v1';

// Local, never UTC: a copy kept in Glasgow belongs to the day on the wall in Glasgow.
const dayOf = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const shelf = (state) => ({
  invoices: Array.isArray(state?.invoices) ? state.invoices : [],
  revisions: Array.isArray(state?.revisions) ? state.revisions : [],
  jobs: Array.isArray(state?.jobs) ? state.jobs : [],
  vehicles: Array.isArray(state?.vehicles) ? state.vehicles : [],
  drivers: Array.isArray(state?.drivers) ? state.drivers : [],
  readings: state?.readings && typeof state.readings === 'object' ? state.readings : null,
});

// Called after a write has already succeeded. It must never be able to break that write, so
// every failure here is silent: a phone with no room left keeps the book and loses the copy.
export const keepSafetyCopy = (state) => {
  try {
    const today = dayOf();
    const held = JSON.parse(localStorage.getItem(COPY_KEY) || 'null');
    if (held?.on === today) return;
    localStorage.setItem(COPY_KEY, JSON.stringify({ on: today, book: shelf(state) }));
  } catch {
    /* No room, or nothing to keep. The book that was just written is the part that counts. */
  }
};

export const safetyCopy = () => {
  try {
    const held = JSON.parse(localStorage.getItem(COPY_KEY) || 'null');
    if (!held?.on || !held.book) return null;
    return { on: held.on, book: shelf(held.book) };
  } catch {
    return null;
  }
};