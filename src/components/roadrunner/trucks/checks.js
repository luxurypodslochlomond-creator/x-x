// ── THE WALK ROUND ────────────────────────────────────────────────────────────
// The first thing a traffic examiner asks for is not the tachograph and not the CMR. It is
// the daily check: did you look at the wagon before you moved it, and where is it written
// down? A man who did look, and wrote nothing, has the same paper as a man who did not look.
//
// So this is nine things, in the order a driver actually walks them, and one stamp. Not a
// form: a man standing in a yard in the rain at half five will not fill in a form, and a
// form he does not fill in is a form that proves he did not check. Nine chips and one
// button is thirty seconds and it leaves a clock on it.
//
// ── WHAT THIS IS NOT ─────────────────────────────────────────────────────────
// It is not a DVSA-approved record, it is not a legal opinion, and it does not decide
// whether a wagon is fit to go on the road. It is a note that a named hand looked at nine
// things at a stated time, kept on the phone that wrote it. Whether that satisfies an
// examiner is his call, not this book's.
//
// It is also not a tracker. Nothing here runs while he drives, nothing asks the phone where
// it is, and nothing leaves the device. The clock comes from the phone at the moment he
// presses the button, which is the only moment the book knows anything at all.

// The nine. His words, in the order he walks them: down the near side, round the back,
// up the off side, in the cab.
export const CHECK_ITEMS = [
  { key: 'lights', word: 'lights and indicators' },
  { key: 'tyres', word: 'tyres and wheel nuts' },
  { key: 'brakes', word: 'brakes and air' },
  { key: 'glass', word: 'mirrors, glass and wipers' },
  { key: 'load', word: 'load and straps' },
  { key: 'coupling', word: 'fifth wheel and lines' },
  { key: 'plates', word: 'plates, markers and spray' },
  { key: 'leaks', word: 'oil, water and diesel' },
  { key: 'tacho', word: 'tachograph and card' },
];

// ── HOW MANY ARE KEPT ON THE PHONE ───────────────────────────────────────────
// Sixty shift checks on one wagon is two months of days, which is more than a roadside
// wants and far more than a browser's storage should be asked to hold for a yard of eight.
// They ride on the wagon's own record, so they are in the backup, the handover and the
// daily safety copy without a line of new plumbing — and when the sixty roll over, the
// oldest goes. The paper is what a man keeps for the year; this is what he keeps for the
// morning.
export const CHECK_KEEP = 60;

const pad = (value) => String(value).padStart(2, '0');

// The day a check belongs to, in the phone's own local time — not UTC. A shift that starts
// at half five in Glasgow is on that day in Glasgow, and a book that filed it under
// yesterday because a server thought in UTC would be wrong in the one place it matters.
export const dayKey = (value = new Date()) => {
  const when = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(when.getTime())) return '';
  return `${when.getFullYear()}-${pad(when.getMonth() + 1)}-${pad(when.getDate())}`;
};

// The clock on the stamp, as a man reads a clock: 05:12, not "5:12 am".
export const timeWords = (iso) => {
  const when = new Date(iso);
  if (Number.isNaN(when.getTime())) return '';
  return `${pad(when.getHours())}:${pad(when.getMinutes())}`;
};

// Newest first, and never a sort: the newest is written at the front on the way in.
export const latestCheck = (vehicle) => {
  const kept = vehicle?.checks;
  return Array.isArray(kept) && kept.length ? kept[0] : null;
};

export const checkedToday = (vehicle) => {
  const last = latestCheck(vehicle);
  return Boolean(last && last.at && dayKey(last.at) === dayKey());
};

// What a chip says when it was found wrong — the item's own words, so a note in the book
// reads as the thing a man looked at and not as a key somebody invented.
export const faultWords = (keys = []) =>
  keys
    .map((key) => (CHECK_ITEMS.find((item) => item.key === key) || {}).word)
    .filter(Boolean);

// ── THE STAMP ────────────────────────────────────────────────────────────────
// One press, one record: when, what was found, and anything he wanted to add in his own
// words. The time is taken here rather than passed in, so nothing can stamp a check with a
// time it was not made.
export const stampCheck = (vehicle, { faults = [], note = '', by = '' } = {}) => {
  const check = {
    id: `chk_${Date.now().toString(36)}`,
    at: new Date().toISOString(),
    faults: faults.filter(Boolean),
    note: String(note || '').trim(),
    by: String(by || '').trim(),
  };
  return { ...vehicle, checks: [check, ...(vehicle?.checks || [])].slice(0, CHECK_KEEP) };
};