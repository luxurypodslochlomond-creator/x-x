import { heldForPapers } from '@/components/roadrunner/papers/paidPapers';

// ── THE BOOK READS ITSELF ─────────────────────────────────────────────────────
// Brian, 29 December: "how can we automate all of this without hours of bullshit and
// zero errors... for all drivers... and makes sense in the brain of a cowboy who has a
// transportation business."
//
// The answer is not more software. It is that a man should never have to go looking.
// The rules that decide whether a ticket can be paid already live in one place — they
// are what the invoice's own "held for papers" panel reads — so the same rules are run
// over every open ticket here, and the book answers the only question that matters on a
// Monday morning: what is my money waiting for?
//
// Nothing is guessed. A ticket is on this list only because of something written on it:
// no signature among its papers, a customs reference with no CMR, zero VAT with no
// reverse-charge wording, a date gone by. Every line can be checked by hand, which is
// what makes it worth automating at all — an error a man cannot see is worse than no
// automation.
const day = (value) => (value ? String(value).slice(0, 10) : '');
const today = () => new Date().toISOString().slice(0, 10);

export function moneyAtRisk({ invoices = [], jobs = [] }) {
  const held = [];
  const late = [];
  const unsent = [];

  for (const ticket of invoices) {
    if (!ticket || ticket.status === 'paid') continue;

    const findings = heldForPapers({
      invoice: ticket,
      papers: ticket.documents || [],
      jobs: ticket.jobs || [],
    });
    const blockers = findings.filter((finding) => finding.stops);
    const amount = Number(ticket.total) || 0;
    const row = { ticket, amount };

    if (blockers.length) {
      held.push({ ...row, reason: blockers[0].title, others: blockers.length - 1 });
      continue;
    }
    if (ticket.status === 'draft') {
      unsent.push({ ...row, reason: 'Not sent yet', others: 0 });
      continue;
    }
    const due = day(ticket.due_on);
    if (due && due < today()) {
      late.push({ ...row, reason: `Past due since ${due}`, others: 0 });
    }
  }

  const byMoney = (a, b) => b.amount - a.amount;
  held.sort(byMoney);
  late.sort(byMoney);
  unsent.sort(byMoney);

  const sum = (rows) => rows.reduce((total, row) => total + row.amount, 0);

  return {
    held,
    late,
    unsent,
    podsOut: jobs.filter((job) => !job.pod_returned).length,
    heldMoney: sum(held),
    lateMoney: sum(late),
    items: [...held, ...late, ...unsent],
  };
}