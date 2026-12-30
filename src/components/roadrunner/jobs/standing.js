// ── STANDING TIME, KEPT AS TWO STAMPS ─────────────────────────────────────────
// Brian, 30 December: what actually costs a driver money is not the driving. It is the four
// hours on a bay that nobody agreed to, and the night held at a border with the fridge
// running — which is billed afterwards as an argument rather than as a figure.
//
// So a wait is stamped where it happens: one tap on, one tap off, and the book keeps the two
// times. Nothing is guessed, no rate is invented, and no location is recorded — the phone is
// not being watched, it is only being told when the man pressed. What the wait is worth is
// his to price, so the wait arrives on the invoice as a line with the hours already in it and
// the money left blank.
//
// The two kinds are the two waits a haulier actually argues about: a bay, and a border.

// `word` is what the button says when he presses it — a thing he is doing, not a category.
// `said` is how the wait is described afterwards, on the job and on the invoice.
export const WAIT_KINDS = [
  { key: 'bay', word: 'on a bay now', said: 'on a bay' },
  { key: 'border', word: 'held at a border', said: 'at a border' },
  // ── THE THIRD WAIT, WHICH IS NOT THE DRIVER'S FAULT ──
  // Brian, 30 December: pulled into an inland border facility or a border control post after
  // check-in. It is a hold like the other two and it costs the same hours, but it is a different
  // fact on the record — a man diverted for a sanitary inspection has not been sitting on a bay
  // and has not been held at the fence either. Kept as its own kind so the office can say which
  // it was without anybody reconstructing it from a note.
  { key: 'customs', word: 'pulled for customs', said: 'at customs' },
];

export const kindWord = (key) =>
  (WAIT_KINDS.find((kind) => kind.key === key) || WAIT_KINDS[0]).said;

// Every stamp on the job that has a start. A record with no start is not a wait and is
// ignored rather than repaired: the book never invents a time.
export const waitsOn = (job) =>
  (Array.isArray(job?.waits) ? job.waits : []).filter((wait) => wait && wait.from);

export const openWait = (job) => waitsOn(job).find((wait) => !wait.to) || null;

export const closedWaits = (job) => waitsOn(job).filter((wait) => wait.to);

// The time of day as it is said out loud: 14:20.
export const clockOf = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
};

export const spanOf = (wait) =>
  `${clockOf(wait?.from)}–${wait?.to ? clockOf(wait.to) : '…'}`;

// ── THE ARITHMETIC, WHICH IS THE WHOLE POINT ─────────────────────────────────
// A running wait is measured against now; a closed one against its own end. Never against a
// rounded guess, and never against the clock on a server this book has never spoken to.
export const minutesOf = (wait, now = Date.now()) => {
  const from = new Date(wait?.from).getTime();
  const to = wait?.to ? new Date(wait.to).getTime() : now;
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return 0;
  return Math.round((to - from) / 60000);
};

// 45m · 2h 45m · 4h. Short enough to sit on a row, exact enough to argue with.
export const waitWords = (minutes) => {
  const total = Math.max(0, Math.round(Number(minutes) || 0));
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (!hours) return `${rest}m`;
  return rest ? `${hours}h ${rest}m` : `${hours}h`;
};

export const hoursOf = (minutes) => Math.round((minutes / 60) * 100) / 100;

const dayOf = (iso) => String(iso || '').slice(0, 10);

// ── WHAT A CLOSED WAIT BECOMES ON AN INVOICE ────────────────────────────────
// One line per wait, not one total: a man held twice in a week should be able to see both,
// price them differently, and delete the one that was his own fault. The quantity is the
// hours worked out from his own two stamps, and the rate is left empty because only he knows
// what his detention is agreed at — this book does not invent a rate.
export const standingLines = (job) =>
  closedWaits(job).map((wait) => {
    const minutes = minutesOf(wait);
    return {
      source_job_id: job?.id || '',
      job_link_mode: 'linked',
      date: dayOf(wait.from),
      job_no: job?.job_no || '',
      description: `standing time — ${waitWords(minutes)} ${kindWord(wait.kind)} (${spanOf(wait)})`,
      goods: '',
      quantity: hoursOf(minutes),
      unit: 'hours',
      unit_price: '',
      vat_rate: '',
    };
  });