// ── THE WIRE'S ORDER, TAKEN FROM WHAT EACH ENTRY SAYS ITSELF ───────────────────
// Brian, 3 December: "you sure order on the wire right bro?" It was not, and the fault was
// quiet. The list was ordered by the exact date field alone, so every entry whose origin
// gave only a month or a year fell to the bottom of the page — which put a story from
// October 2026 underneath one from 2017, and made the Wire look like it had lost its order.
//
// Nothing is guessed here. An entry with an exact date is placed by that date. An entry
// whose label gives a month and a year is placed at the start of that month, because that
// is as precisely as its own origin stated it. An entry that says only a year is placed in
// that year. And an entry that gives no date at all — "ongoing", or a source that states
// none — sits at the foot, in the order the record received it, rather than being given a
// date it never had.
//
// One exception is deliberate: an entry whose only date is the day somebody read the page
// ("Accessed 23 October 2026") is not dated by that. When a page was read is when the record
// visited it, not when the thing happened, and printing it as the date would be a small lie
// in the one place the record can least afford one.
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

export function statedMoment(entry) {
  const exact = Date.parse(entry?.when_date || '');
  if (!Number.isNaN(exact)) return exact;

  const label = String(entry?.when_label || '');
  if (!label || /accessed|not stated|undated|ongoing/i.test(label)) return null;

  const year = label.match(/\b(19|20)\d{2}\b/);
  if (!year) return null;
  const named = label.toLowerCase().match(new RegExp(MONTHS.join('|')));
  const month = named ? MONTHS.indexOf(named[0]) : 0;
  return Date.UTC(Number(year[0]), month, 1);
}

export default function inWireOrder(entries = []) {
  return [...entries].sort((a, b) => {
    const left = statedMoment(a);
    const right = statedMoment(b);
    if (left === null && right === null) return 0;
    if (left === null) return 1;
    if (right === null) return -1;
    return right - left;
  });
}