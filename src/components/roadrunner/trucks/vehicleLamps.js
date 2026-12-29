// ── THE LAMP ON A WAGON'S OWN PAGE ────────────────────────────────────────────
// James's third note, 15 December: "look at integration of other data such as tachograph
// records, truck maintenance, trailer maintenance and compliance documents."
//
// That note is the only one of his five that does not hang off a job. The other four all
// belong to a load — a job number, a lamp on the job, a POD, a POD finding its job. This one
// belongs to the motor itself, and to a calendar, which is exactly why it is the one nobody
// builds and the one that takes the licence away.
//
// ── WHAT THIS FILE WILL NOT DO ────────────────────────────────────────────────
// It will not decide how often a wagon is inspected. Six weeks is the number most operators
// write on their undertaking and four is what a hard-worked fleet writes, and a number in an
// app is not an undertaking — it is a claim the app has no standing to make. So there are no
// intervals in here at all. A line is a name, a date the operator typed, and how often it
// comes round if he says so. The book counts days from that date and nothing else.
//
// What the book does own is the lead time, because that is a reading and not a regulation:
// amber at a month, red at a fortnight. A fortnight is the point at which a slot can still
// be booked. That is a judgement about diary, and it is stated on the page rather than hidden.
export const DAY = 86400000;

// Local, never UTC. A date typed in Glasgow is the date on the wall in Glasgow, and an
// ISO string built off toISOString() moves a day for anybody east of Greenwich.
export const iso = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export const today = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

export const daysUntil = (value) => {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  return Math.round((date - today()) / DAY);
};

// Four states, and each one means one thing. "no date" is deliberately its own state: a line
// with nothing on it is not clear, it is unknown, and painting it green would be a lie.
// `core` is the pale centre of the burning face — the bit that reads as white-hot through
// the glass. It is here rather than in the lamp so every lamp in the product burns the same
// way: one drawing, three inks.
export const LAMP_INK = {
  now: { lit: '#B3261E', core: '#FFD9D2', halo: 'rgba(179,38,30,0.26)' },
  soon: { lit: '#A96A00', core: '#FFEFC9', halo: 'rgba(169,106,0,0.26)' },
  clear: { lit: '#1E7A46', core: '#D8FFEA', halo: 'rgba(30,122,70,0.24)' },
  unset: { lit: 'rgba(18,19,15,0.26)', core: '#F5F2EA', halo: 'rgba(18,19,15,0.06)' },
};

export const LAMP_WORD = { now: 'now', soon: 'soon', clear: 'clear', unset: 'no date' };

export const lampFor = (value) => {
  const days = daysUntil(value);
  if (days === null) return { key: 'unset', days: null };
  if (days <= 14) return { key: 'now', days };
  if (days <= 30) return { key: 'soon', days };
  return { key: 'clear', days };
};

const ORDER = { now: 0, soon: 1, unset: 2, clear: 3 };

export const worstLamp = (lines = []) => {
  if (!lines.length) return 'unset';
  return lines.map((line) => lampFor(line.due_on).key).sort((a, b) => ORDER[a] - ORDER[b])[0];
};

// The nearest thing to a problem first, then the undated, then the clear ones. A page that
// lists dates in the order they were typed is a page a man has to read; this one he can see.
export const sortedLines = (lines = []) =>
  [...lines].sort((a, b) => {
    const left = lampFor(a.due_on);
    const right = lampFor(b.due_on);
    return ORDER[left.key] - ORDER[right.key] || (left.days ?? Infinity) - (right.days ?? Infinity);
  });

// The one line that decides where a wagon sits on the page: the nearest thing to a problem.
export const worstLine = (lines = []) => sortedLines(lines)[0] || null;

export const dayWords = (days) => {
  if (days === null || days === undefined) return '';
  if (days === 0) return 'today';
  if (days === 1) return 'tomorrow';
  if (days > 0) return `in ${days} days`;
  const over = Math.abs(days);
  return over === 1 ? '1 day over' : `${over} days over`;
};

export const dateWords = (value) => {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

// Marking a line done rolls it forward by its own interval, from the date it was due rather
// than from today, so a test done a week late does not walk the whole year a week late with it.
export const nextDate = (line) => {
  const every = Math.max(1, Number(line.every) || 1);
  const from = line.due_on ? new Date(`${line.due_on}T00:00:00`) : today();
  if (Number.isNaN(from.getTime())) return '';
  const next = new Date(from);
  if (line.repeat === 'weeks') next.setDate(next.getDate() + 7 * every);
  else if (line.repeat === 'months') next.setMonth(next.getMonth() + every);
  else if (line.repeat === 'years') next.setFullYear(next.getFullYear() + every);
  else return '';
  return iso(next);
};

// ── THE NAMES A HAULIER KEEPS, AND NOT ONE INTERVAL ──────────────────────────
// These are only offered as names to save a man typing. Every date and every interval behind
// them is his, because it is his undertaking and his maintenance provider, not this app's.
//
// ── AND A UNIT IS NOT A TRAILER ──────────────────────────────────────────────
// The one list was wrong, and it was wrong in the way that makes a page feel stupid: it
// offered "trailer test" on a tractor unit and "tacho calibration" on a trailer that has no
// tachograph and never will. A man who knows his fleet reads that and stops trusting the rest
// of it. So the chips follow the kind, because the papers do: the unit carries the MOT, the
// tachograph and the O-licence; the trailer carries its own test and its own registration, and
// has no driver, no card and no calibration. Both keep a safety inspection, because both get
// one. Nothing here is an interval and nothing is a regulation — they are names on a chip.
const UNIT_STARTERS = [
  'MOT',
  'safety inspection',
  'tacho calibration',
  'insurance',
  'O-licence',
  'waste carrier',
];

const TRAILER_STARTERS = [
  'trailer test',
  'safety inspection',
  'insurance',
  'trailer registration',
];

export const startersFor = (kind) => (kind === 'trailer' ? TRAILER_STARTERS : UNIT_STARTERS);

// ── WHAT RUNS WITH WHAT ──────────────────────────────────────────────────────
// A tractor unit earns nothing on its own and a trailer goes nowhere without one, so the two
// records point at each other. The link is kept on the unit (its own list of trailers) and read
// back from the trailer, so nothing is stored twice and a trailer can never be in two places at
// once in the book. This is a pairing of records, not a live hitch: the book does not know what
// is on the back this morning, and it will not pretend to.
export const trailersOf = (vehicle, all = []) =>
  (vehicle?.trailers || [])
    .map((id) => all.find((other) => other.id === id))
    .filter(Boolean);

export const pulledBy = (vehicle, all = []) =>
  vehicle?.id
    ? all.filter((other) => other.kind !== 'trailer' && (other.trailers || []).includes(vehicle.id))
    : [];

export const pairedWords = (vehicle, all = []) => {
  if (vehicle?.kind === 'trailer') {
    const units = pulledBy(vehicle, all).map((unit) => unit.reg).filter(Boolean);
    return units.length ? units.join(' · ') : '';
  }
  const trailers = trailersOf(vehicle, all).map((trailer) => trailer.reg).filter(Boolean);
  return trailers.join(' · ');
};

// ── AND THE MAN ON IT ────────────────────────────────────────────────────────
// A trailer is the other half of a motor; a man is the other half of a fleet, and the half that
// takes the licence away just as fast. So the pairing is kept the same way and in the same
// place: the unit carries the names of the men who drive it, and the man's own page reads back
// which wagons name him. Stored once, on the motor, so nobody ends up on two wagons because two
// pages were edited on two phones.
//
// It is a list rather than a single name on purpose. A small fleet double-shifts one unit and a
// good man covers another when somebody is off, and a book that could only hold one name would
// be wrong about the second man on the first morning he covered.
export const driversOf = (vehicle, all = []) =>
  (vehicle?.drivers || [])
    .map((id) => all.find((other) => other.id === id))
    .filter(Boolean);

export const unitsDrivenBy = (driver, all = []) =>
  driver?.id
    ? all.filter((vehicle) => vehicle.kind !== 'trailer' && (vehicle.drivers || []).includes(driver.id))
    : [];

export const drivenWords = (vehicle, drivers = []) =>
  driversOf(vehicle, drivers)
    .map((man) => man.name)
    .filter(Boolean)
    .join(' · ');

// ── THE ONE READING WORTH THE CROSSING ───────────────────────────────────────
// A wagon can be perfectly legal and still not go anywhere, because the man named on it has a
// card that ran out. That is two records on the book and one fact, and it is the fact a haulier
// misses: the motor's dates are green and the day is lost anyway. Nothing is stored to know it —
// the man's own worst date is already counted, so it is read here and said on the motor's row.
export const driverHeld = (vehicle, drivers = []) => {
  const men = driversOf(vehicle, drivers);
  const stopped = men.find((man) => worstLamp(man.lines || []) === 'now');
  return stopped || null;
};

export const sortedByWorst = (vehicles = []) =>
  [...vehicles].sort((a, b) => ORDER[worstLamp(a.lines)] - ORDER[worstLamp(b.lines)]);