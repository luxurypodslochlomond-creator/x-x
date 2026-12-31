// ── THE RUN, AS HE WOULD SAY IT DOWN THE PHONE ────────────────────────────────
// Brian, 31 December: "when adding a run the forms don't feel like us, they feel linear —
// no intelligence." He was right, and the fault was not that the boxes were ugly. It was
// that the book knew the answer and still made him type it: it has done Scrabster to
// Heathrow for that customer before, it knows the plate he drives, and it sat there
// asking him all three from the beginning as though it had never met him.
//
// So the run is now said once, in the words a man actually uses — "scrabster to heathrow
// for norsea, sv70 abc" — and this file works out what it can.
//
// ── WHY THERE IS NO MODEL IN HERE ────────────────────────────────────────────
// This is the one place in the book where a wrong guess costs money, because a guessed
// customer or a guessed delivery address becomes an invoice. A model would be slower, cost
// credits, need a signal at the back of a trailer, and — the reason that settles it — could
// invent a place that is not on the sheet. This does the opposite: it splits the sentence
// on the words a haulier uses, matches what it finds against the places and customers the
// book already holds, and returns nothing it did not read. Every field it fills is shown
// back to him before anything is saved, and any field it could not read is simply left
// empty and asked for.
//
// The rule the whole book keeps applies here too: this fills blanks, and it never corrects
// a thing he typed himself.
const tidy = (value) =>
  String(value ?? '')
    .replace(/^[\s,;:.–—-]+/, '')
    .replace(/[\s,;:.–—-]+$/, '')
    .replace(/^(?:the|from|at|in|out of|ex)\s+/i, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

// A place he typed on a phone keyboard arrives lower case. It is given back with its first
// letter up so the sheet reads like a sheet, and nothing else is changed: the book has no
// business rewriting the name of a town.
const asWritten = (value) => (value ? value.charAt(0).toUpperCase() + value.slice(1) : value);

// The book's own spelling wins where it has one, so "heathrow" becomes the "Heathrow" that
// is already on thirty of his jobs. Two spellings of one place would split a remembered run
// into two and lose the whole point of remembering it.
const knownSpelling = (value, places = []) => {
  const found = places.find((place) => place.toLowerCase() === String(value).toLowerCase());
  return found || asWritten(value);
};

const plateIn = (text, units = []) => {
  const squashed = String(text).replace(/\s+/g, '').toUpperCase();
  const onBook = units.find((unit) => unit.reg && squashed.includes(String(unit.reg).replace(/\s+/g, '').toUpperCase()));
  if (onBook) return { vehicle_id: onBook.id, reg: onBook.reg };
  // A plate he has not put on the book yet still reads as a plate, so the run can be written
  // before the wagon is. It is only ever matched, never invented.
  const match = String(text).match(/\b([A-Z]{2}\d{2}\s?[A-Z]{3})\b/i);
  return match ? { vehicle_id: '', reg: match[1].toUpperCase() } : { vehicle_id: '', reg: '' };
};

// "for NorSea" — the customer is whatever follows the word for, to the end of the sentence,
// because that is how it is said: the places come first and who it is for comes last.
const customerIn = (text, customers = []) => {
  const said = text.match(/\bfor\s+(.+)$/i);
  if (said) return { customer: tidy(said[1]), rest: text.slice(0, said.index) };
  const known = customers.find((name) => name && new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(text));
  if (known) return { customer: known, rest: text.replace(new RegExp(`\\b${known.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i'), ' ') };
  return { customer: '', rest: text };
};

// "scrabster to heathrow", "scrabster > heathrow", "scrabster – heathrow". A route is two
// places with one of the words for "and then" between them, and nothing else is guessed.
const routeIn = (text) => {
  const match = String(text).match(/^(.*?)\s*(?:\bto\b|→|->|—>|>|–|-)\s*(.+)$/i);
  if (!match) return { from: '', to: '' };
  return { from: tidy(match[1]), to: tidy(match[2]) };
};

// ── WHAT THE BOOK MADE OF IT ─────────────────────────────────────────────────
// Everything read, and everything it could not read. The screen shows both: a run it half
// understood is not a run it pretends to have understood, and the empty ones are the only
// boxes he ever sees.
export function readTheRun(said, { places = [], customers = [], units = [] } = {}) {
  const text = String(said || '').trim();
  if (!text) return { from: '', to: '', customer: '', vehicle_id: '', reg: '', read: [], missing: ['from', 'to', 'customer'] };

  const plate = plateIn(text, units);
  const withoutPlate = plate.reg ? text.replace(new RegExp(plate.reg.replace(/\s+/g, '\\s?'), 'i'), ' ') : text;
  const who = customerIn(withoutPlate, customers);
  const route = routeIn(who.rest);

  const from = route.from ? knownSpelling(route.from, places) : '';
  const to = route.to ? knownSpelling(route.to, places) : '';
  const customer = who.customer ? knownSpelling(who.customer, customers) : '';

  const read = [];
  if (from) read.push('from');
  if (to) read.push('to');
  if (customer) read.push('customer');
  if (plate.reg) read.push('reg');

  return {
    from,
    to,
    customer,
    vehicle_id: plate.vehicle_id,
    reg: plate.reg,
    read,
    missing: ['from', 'to', 'customer'].filter((key) => !{ from, to, customer }[key]),
  };
}

// The run as the book would say it back, so he can check it at a glance instead of reading
// three boxes. Dashes, not arrows: this is a works plate, not a website.
export const saidBack = ({ from, to, customer, reg }) => {
  const way = from && to ? `${from} — ${to}` : from || to || '';
  return [way, customer && `for ${customer}`, reg].filter(Boolean).join(' · ');
};