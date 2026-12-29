import { heldForPapers } from '@/components/roadrunner/papers/paidPapers';
import { totalsOf } from '@/components/roadrunner/invoiceTotals';

// Queue observations, never claims about the customer's reason for non-payment.
export function moneyAtRisk({ invoices = [], jobs = [] }) {
  const held = [], late = [], unsent = [];
  for (const ticket of invoices) {
    if (!ticket || ticket.status === 'paid') continue;
    const findings = heldForPapers({ invoice: ticket });
    const paperwork = findings.filter((finding) => finding.kind === 'paperwork');
    const row = { ticket, amount: totalsOf(ticket).total };
    // A paperwork question must not hide a sent invoice's recorded overdue date.
    if (findings.some((finding) => finding.key === 'late')) {
      late.push({ ...row, reason: 'Past recorded due date', others: paperwork.length });
    } else if (paperwork.length) {
      held.push({ ...row, reason: paperwork[0].title, others: paperwork.length - 1 });
    } else if (ticket.status === 'draft') {
      unsent.push({ ...row, reason: 'Not sent yet', others: 0 });
    }
  }
  const byDate = (a, b) => String(a.ticket.due_on || a.ticket.created_date || '').localeCompare(String(b.ticket.due_on || b.ticket.created_date || ''));
  late.sort(byDate); held.sort(byDate); unsent.sort(byDate);
  // No combined money figure: different currencies cannot honestly be added together.
  return { held, late, unsent, podsOut: jobs.filter((job) => !job.pod_returned).length, items: [...late, ...held, ...unsent] };
}