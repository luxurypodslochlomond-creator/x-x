// ── THE BOOK, OUT OF THE PHONE ────────────────────────────────────────────────
// The book lives on one device, which is the point — nothing leaves the hand it was written
// in — and it is also the one thing that could lose a year's work: a phone dropped in a
// yard, a browser cleared, a handset replaced. A ledger with one copy is not a ledger, it is
// a bet.
//
// So the whole shelf comes out as one file: every ticket, every paper's address, every
// version, in the plainest possible shape, which is what the phone already holds. It goes
// wherever the man puts it — a memory card, a laptop, a message to himself — and it comes
// back the same way.
//
// Putting one back only ever adds. It will not overwrite a ticket that is already here,
// because the version on the phone may be newer than the version in the file, and quietly
// replacing the newer one with the older one is the exact fault this file exists to prevent.
const KEY = 'roadrunner:book:v1';

const shelf = () => {
  try {
    const held = JSON.parse(localStorage.getItem(KEY) || 'null');
    return {
      invoices: Array.isArray(held?.invoices) ? held.invoices : [],
      revisions: Array.isArray(held?.revisions) ? held.revisions : [],
    };
  } catch {
    return { invoices: [], revisions: [] };
  }
};

export function exportBook() {
  const { invoices, revisions } = shelf();
  const payload = {
    what: 'roadrunner book',
    saved_on: new Date().toISOString(),
    invoices,
    revisions,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `roadrunner-book-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  return invoices.length;
}

export async function restoreBook(file) {
  const held = JSON.parse(await file.text());
  if (!held || !Array.isArray(held.invoices)) throw new Error('not a roadrunner book');

  const now = shelf();
  const invoices = [...now.invoices];
  const revisions = [...now.revisions];
  const known = new Set(invoices.map((invoice) => invoice.id));
  const kept = new Set(revisions.map((revision) => revision.id));
  let added = 0;

  for (const invoice of held.invoices) {
    if (!invoice?.id || known.has(invoice.id)) continue;
    invoices.push(invoice);
    known.add(invoice.id);
    added += 1;
  }
  for (const revision of held.revisions || []) {
    if (!revision?.id || kept.has(revision.id)) continue;
    revisions.push(revision);
    kept.add(revision.id);
  }

  try {
    localStorage.setItem(KEY, JSON.stringify({ invoices, revisions }));
  } catch {
    throw new Error('no room');
  }
  return added;
}