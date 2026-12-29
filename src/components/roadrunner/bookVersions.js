import { book } from '@/components/roadrunner/bookStore';

// ── A KEPT VERSION, IN ONE PLACE ─────────────────────────────────────────────
// A photograph of a document, not a draft of one: written once, never tidied.
//
// This lived inside the book's page, which was fine while the page was the only thing that
// ever changed a ticket. It is not any more: filing a paper onto its ticket is a change to
// that ticket like any other, and a change that skipped the version would be the one fault
// this ledger cannot have — a rate, a total or a document that moved with nothing kept of
// what it was before. So the rule is in one file now and every path uses it.
export const keepVersion = async (before) => {
  const kept = {
    invoice_id: before.id,
    invoice_number: before.invoice_number || '',
    customer_name: before.customer_name || '',
    customer_email: before.customer_email || '',
    customer_address: before.customer_address || '',
    customer_ref: before.customer_ref || '',
    jobs: before.jobs || [],
    documents: before.documents || [],
    // ── AND WHAT CAME OFF IT ────────────────────────────────────────────────────
    // A kept version that held the papers but not the withdrawals would show a customer a
    // cleaner ticket than the one that actually existed. It is the same record, so it travels
    // with it — the whole point of a photograph of a document is that nothing was airbrushed.
    papers_taken_off: before.papers_taken_off || [],
    payment_pack: before.payment_pack || null,
    vat_rate: before.vat_rate ?? 0,
    subtotal: before.subtotal ?? 0,
    vat_amount: before.vat_amount ?? 0,
    total: before.total ?? 0,
    status: before.status || 'draft',
    notes: before.notes || '',
    payment_details: before.payment_details || '',
    reprice_note: before.reprice_note || '',
    saved_on: new Date().toISOString(),
  };
  if (before.issued_on) kept.issued_on = before.issued_on;
  if (before.due_on) kept.due_on = before.due_on;
  await book.RoadrunnerRevision.create(kept);
};