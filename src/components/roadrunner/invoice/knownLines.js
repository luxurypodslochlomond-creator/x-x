// ── THE RATES YOU HAVE ALREADY CHARGED ────────────────────────────────────────
// A haulier's week is a handful of runs done over and over, and every one of them has a
// rate he agreed months ago. Retyping "1 load ex Scrabster to Heathrow" and its price for
// the fourth time this month is where a quiet mistake gets made — a nought short, or last
// year's money on this year's diesel.
//
// So the book reads the lines it has already written and remembers each one by what was
// done, with the rate that was last charged for it. Nothing new is stored, nothing leaves
// the phone, and nothing is ever put on a ticket by itself: a remembered line is offered
// as a stub he taps, and the stub arrives as an ordinary editable line he can change.
//
// The newest line speaks for a rate, because a rate changes and the newest is the one he
// last agreed. A line with no price on it is not remembered — a rate of nothing is not a
// rate, it is a line he had not finished.

const clean = (value) => String(value ?? '').trim();
const keyOf = (description) => clean(description).toLowerCase();

export function knownLines(invoices) {
  const map = new Map();

  for (const invoice of invoices || []) {
    const written = clean(invoice.issued_on) || clean(invoice.created_date);
    for (const line of invoice.jobs || []) {
      const description = clean(line.description);
      const price = Number(line.unit_price);
      if (!description || !Number.isFinite(price) || price <= 0) continue;

      const key = keyOf(description);
      const held = map.get(key) || {
        key, description, unit: '', price: 0, vat: '', last: '', count: 0,
      };
      held.count += 1;

      if (written >= held.last) {
        held.last = written;
        held.description = description;
        held.price = price;
        held.unit = clean(line.unit) || held.unit;
        held.vat = clean(line.vat_rate) === '' ? '' : line.vat_rate;
      }

      map.set(key, held);
    }
  }

  return [...map.values()].sort((a, b) => String(b.last).localeCompare(String(a.last)));
}

// A stub becomes a line, and a line is a line: everything on it is editable, the date is
// left for him because a line must say the day the load was actually driven, and the
// quantity starts at one because that is what a rate is a rate for.
export function lineFromKnown(known) {
  return {
    date: '',
    job_no: '',
    description: known.description,
    goods: '',
    quantity: 1,
    unit: known.unit || 'loads',
    unit_price: known.price,
    vat_rate: known.vat ?? '',
  };
}