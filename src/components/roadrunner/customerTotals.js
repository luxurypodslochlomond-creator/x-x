import { totalsOf } from './invoiceTotals';

// ── WHAT EACH CUSTOMER OWES ───────────────────────────────────────────────────
// A pile of tickets is not an account. A man can have forty of them on the book and still
// not be able to answer the only question his customer's accounts department ever asks:
// what is outstanding, and what is late. So the tickets are gathered by the name they are
// owed by, and each customer gets a line with three figures and a date on it.
//
// Late is worked out from the ticket's own due date and nothing else. No due date, no
// late: a ticket with no date on it has not broken a promise, and inventing one here would
// put a red figure against a customer who has done nothing wrong.
const todayKey = () => new Date().toISOString().slice(0, 10);

export const isLate = (invoice, today = todayKey()) => {
  if (!invoice || invoice.status === 'paid') return false;
  const due = String(invoice.due_on || '').slice(0, 10);
  if (!due) return false;
  return due < today;
};

// How far past its own date a ticket is, in whole days. Only ever asked of one that is
// already late, so it answers 0 for anything that is not: a ticket with no date, a paid
// one, a draft that has not gone anywhere.
export const daysLate = (invoice, today = todayKey()) => {
  if (!isLate(invoice, today)) return 0;
  const due = new Date(`${String(invoice.due_on).slice(0, 10)}T00:00:00`);
  const now = new Date(`${today}T00:00:00`);
  if (Number.isNaN(due.getTime()) || Number.isNaN(now.getTime())) return 0;
  return Math.max(0, Math.round((now - due) / 86400000));
};

const byDate = (a, b) => String(a.issued_on || '').localeCompare(String(b.issued_on || ''));

export function customerTotals(invoices) {
  const map = new Map();

  for (const invoice of invoices || []) {
    const name = String(invoice.customer_name || '').trim();
    if (!name) continue;
    const key = name.toLowerCase();
    const held = map.get(key) || { name, invoices: [], drafts: [], invoiced: 0, paid: 0, outstanding: 0, overdue: 0, latest: null };
    const total = totalsOf(invoice).total;

    if (invoice.status === 'draft') {
      // A draft is not owed by anybody yet, so it never reaches the statement — but the
      // desk still counts it, so nobody thinks a ticket has vanished.
      held.drafts.push(invoice);
    } else {
      held.invoices.push(invoice);
      held.invoiced += total;
      if (invoice.status === 'paid') held.paid += total;
      else {
        held.outstanding += total;
        if (isLate(invoice)) held.overdue += total;
      }
      if (!held.latest || String(invoice.issued_on || '') > String(held.latest.issued_on || '')) held.latest = invoice;
    }
    map.set(key, held);
  }

  return [...map.values()]
    .map((held) => ({
      ...held,
      invoices: [...held.invoices].sort(byDate),
      invoiced: Math.round(held.invoiced * 100) / 100,
      paid: Math.round(held.paid * 100) / 100,
      outstanding: Math.round(held.outstanding * 100) / 100,
      overdue: Math.round(held.overdue * 100) / 100,
    }))
    .filter((held) => held.invoices.length || held.drafts.length)
    .sort((a, b) => b.outstanding - a.outstanding || a.name.localeCompare(b.name));
}