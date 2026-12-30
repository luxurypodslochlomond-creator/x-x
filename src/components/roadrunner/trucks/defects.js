// ── A FAULT WITH NOWHERE TO GO IS A NOTE ──────────────────────────────────────
// The walk round used to end at the note: a man found the near-side mirror hanging off, it
// was written down, and then nothing happened to it. That is the difference between a diary
// and a system. A defect is the same fault with three extra things on it — it stays open
// until a named hand says it is fixed, it carries the clock it was raised at, and it stops
// the wagon being called ready in the meantime.
//
// ── WHAT THIS IS NOT ─────────────────────────────────────────────────────────
// It is not a prohibition notice, it is not a DVSA decision, and it does not say what the
// law requires of him. It is the book's own rule: while a defect it considers serious is
// open, the book will not describe that wagon as ready. Whether a wagon may be driven is the
// driver's call and the examiner's, and always was.
//
// Nothing here leaves the phone either. A defect is a fact about a motor kept on the device
// that recorded it, in the same backup as the dates and the jobs.
import { CHECK_ITEMS } from '@/components/roadrunner/trucks/checks';

// ── WHICH FAULTS STOP THE WAGON ──────────────────────────────────────────────
// Five of the nine are the ones where "it will do for today" is how people get killed: a
// tyre, the brakes, the load, the coupling, and the lights. The other four still raise a
// defect — a wiper, a marker board, a leak, a tacho fault are all real work — but the book
// does not refuse the wagon for them, because a book that cries off the road over a marker
// lamp is a book nobody reads by the second week.
export const STOP_ITEMS = ['lights', 'tyres', 'brakes', 'load', 'coupling'];

// Forty defects on one wagon is more history than a phone should carry for a yard of eight.
export const DEFECT_KEEP = 40;

const itemWord = (key) => (CHECK_ITEMS.find((item) => item.key === key) || {}).word || key;

const stopsTheWagon = (key) => STOP_ITEMS.includes(key);

export const openDefects = (vehicle) =>
  (Array.isArray(vehicle?.defects) ? vehicle.defects : []).filter((defect) => !defect.fixed_at);

// One reading of the wagon, for the row in the yard and the head of the sheet.
// stop  — something serious is open, and the book will not call it ready.
// watch — real work is outstanding, but none of it stops the motor.
// clear — nothing open.
export const defectStanding = (vehicle) => {
  const open = openDefects(vehicle);
  if (!open.length) return 'clear';
  return open.some((defect) => defect.dangerous) ? 'stop' : 'watch';
};

// ── RAISING THEM ─────────────────────────────────────────────────────────────
// The same fault found on three mornings is one defect, not three. So a fault that already
// sits open on this wagon raises nothing new: the check itself already says he looked and
// found it again, and a list that grows every day is a list nobody signs off.
export const raiseDefects = (vehicle, { faults = [], note = '', by = '' } = {}) => {
  const open = openDefects(vehicle);
  const fresh = faults
    .filter(Boolean)
    .filter((key) => !open.some((defect) => defect.item === key));

  if (!fresh.length) return vehicle;

  const at = new Date().toISOString();
  const raised = fresh.map((key) => ({
    id: `df_${at}_${key}`,
    at,
    item: key,
    word: itemWord(key),
    note: String(note || '').trim(),
    dangerous: stopsTheWagon(key),
    by: String(by || '').trim(),
    fixed_at: '',
  }));

  return {
    ...vehicle,
    defects: [...raised, ...(Array.isArray(vehicle?.defects) ? vehicle.defects : [])].slice(0, DEFECT_KEEP),
  };
};

// ── AND SIGNING THEM OFF ─────────────────────────────────────────────────────
// Closed rather than deleted, because the reason a wagon sat still on the 12th is worth more
// in a year than the tidiness of the list. Reversible in one tap, because a thumb on a phone
// in the rain will eventually sign off the wrong line, and a book you cannot correct is a
// book you stop trusting.
export const signOffDefect = (vehicle, id) => ({
  ...vehicle,
  defects: (Array.isArray(vehicle?.defects) ? vehicle.defects : []).map((defect) =>
    defect.id === id ? { ...defect, fixed_at: new Date().toISOString() } : defect
  ),
});

export const reopenDefect = (vehicle, id) => ({
  ...vehicle,
  defects: (Array.isArray(vehicle?.defects) ? vehicle.defects : []).map((defect) =>
    defect.id === id ? { ...defect, fixed_at: '' } : defect
  ),
});