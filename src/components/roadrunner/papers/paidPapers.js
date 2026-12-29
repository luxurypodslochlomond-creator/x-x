import { packReadiness, PACK_STATES } from '@/components/roadrunner/papers/paymentPackRules';

// Observable book facts, not a decision that a customer may withhold payment.
export function heldForPapers({ invoice = {}, papers, jobs } = {}) {
  const ticket = { ...invoice, documents: papers ?? invoice.documents ?? [], jobs: jobs ?? invoice.jobs ?? [] };
  const readiness = packReadiness(ticket);
  const findings = [];
  if (!readiness.confirmed) findings.push({
    key: 'requirements', kind: 'paperwork', stops: false,
    title: 'Customer requirements not confirmed',
    why: 'This book has no confirmed customer checklist for the current invoice and loads.',
    doThis: 'Record the customer instructions and confirm the list below.',
  });
  for (const row of readiness.rows) {
    if (row.state === 'checked') continue;
    findings.push({
      key: `requirement-${row.id}`, kind: 'paperwork', stops: readiness.confirmed,
      title: PACK_STATES[row.state], detail: row.label || '',
      why: 'The customer checklist is the basis for this check, not a filename or a guessed legal requirement.',
      doThis: 'Link the requested file and review the original against the correct load.',
    });
  }
  for (const [field, key, title, why, doThis] of [
    ['customer_ref', 'ref', 'No customer reference recorded', 'The customer reference field on this invoice is empty.', 'Check whether the customer requests a PO or job reference.'],
    ['payment_details', 'pay', 'No payment details recorded', 'The payment details field on this invoice is empty.', 'Check whether the customer already has the agreed payment details.'],
    ['due_on', 'due', 'No due date recorded', 'This book cannot calculate days past due without a recorded date. It has not inferred a legal payment term.', 'Record the agreed due date if known.'],
  ]) {
    if (!String(ticket[field] || '').trim()) findings.push({ key, kind: 'invoice', stops: false, title, why, doThis });
  }
  const due = String(ticket.due_on || '').slice(0, 10);
  const date = new Date(`${due}T00:00:00`);
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  if (ticket.status === 'sent' && /^\d{4}-\d{2}-\d{2}$/.test(due) && !Number.isNaN(date.getTime()) && due < today) findings.push({
    key: 'late', kind: 'date', stops: false, title: 'Past recorded due date',
    why: 'Compared with the due date saved on this sent invoice. No statutory interest or legal deadline is inferred.',
    doThis: 'Check payment received and agreed terms before chasing.',
  });
  return findings;
}

export const STOPPING = (findings) => (findings || []).filter((finding) => finding.stops).length;