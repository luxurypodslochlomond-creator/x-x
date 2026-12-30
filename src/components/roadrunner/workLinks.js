import { clauseForTicket } from '@/components/roadrunner/pod/condition';

// Stable job IDs are authoritative. Older number-only links must be unique and name the same customer.
const text = (value) => String(value || '').trim();
const customer = (value) => text(value).toLowerCase();

export function workLinks(jobs = [], invoices = []) {
  const ids = new Map(jobs.map((job) => [job.id, job]));
  const numbers = new Map();
  jobs.forEach((job) => {
    const key = text(job.job_no);
    if (key) numbers.set(key, [...(numbers.get(key) || []), job]);
  });
  const links = new Map();
  invoices.forEach((invoice) => {
    (invoice.jobs || []).forEach((line) => {
      if (line.job_link_mode === 'unlinked') return;
      const candidates = numbers.get(text(line.job_no)) || [];
      const legacy = candidates.length === 1 && customer(candidates[0].customer) && customer(candidates[0].customer) === customer(invoice.customer_name) ? candidates[0] : null;
      const job = line.source_job_id ? ids.get(line.source_job_id) : legacy;
      if (!job) return;
      const matches = links.get(job.id) || [];
      if (!matches.some((item) => item.id === invoice.id)) links.set(job.id, [...matches, invoice]);
    });
  });
  return links;
}

export function connectWork(state) {
  const links = workLinks(state.jobs, state.invoices);
  return { ...state, jobs: state.jobs.map((job) => {
    const matches = links.get(job.id) || [];
    if (!matches.length && !job.invoice_link_managed) return job;
    const invoice = matches.length === 1 ? matches[0] : null;
    return { ...job, invoice_link_managed: matches.length > 0, invoice_conflict: matches.length > 1,
      linked_invoice_id: invoice?.id || '', linked_invoice_number: invoice?.invoice_number || '', linked_invoice_status: invoice?.status || '',
      invoice_sent: Boolean(invoice && ['sent', 'paid'].includes(invoice.status)), invoice_paid: invoice?.status === 'paid' };
  }) };
}

export function papersForJob(job, invoice, jobs = []) {
  if (!invoice) return [];
  const unique = jobs.filter((item) => text(item.job_no) === text(job.job_no)).length === 1;
  return (invoice.documents || []).filter((doc) => doc.source_job_id
    ? doc.source_job_id === job.id
    : unique && text(doc.job_no) && text(doc.job_no) === text(job.job_no));
}

// ── THE LINE THE CUSTOMER READS, WHICH IS THE LINE THE BOOTH READ ────────────
// This used to draft a blank line: the day was left empty and the goods were left empty, so a
// job that had been stamped at a border and had its MRN written into the phone produced an
// invoice with neither the day it was driven nor the declaration it moved under. The man then
// typed both in again by hand — which is the exact labour this product exists to delete, and
// the exact place a wrong MRN gets onto a customer's paperwork.
//
// So the two facts the job already holds are carried across:
//
//   the day it was driven — from the date the job was accepted, which is the only day the
//   sheet keeps and is a fact he typed, not one inferred. Without it the invoice cannot cut
//   itself into weeks, and a haulier checks his money a week at a time.
//
//   the customs reference — the MRN, GMR and ELO he wrote in at the gate, printed under the
//   job on the ticket in the field built for it. Nothing is added twice: a code already
//   sitting in his own goods line is left alone rather than printed beside itself.
const alreadySaid = (haystack, code) =>
  Boolean(code) && String(haystack || '').toLowerCase().includes(String(code).toLowerCase());

export function draftJobLine(job) {
  const customs = [
    ['MRN', job.mrn],
    ['GMR', job.gmr],
    ['ELO', job.elo],
  ]
    .filter(([, code]) => String(code || '').trim() && !alreadySaid(job.goods, code))
    .map(([label, code]) => `${label} ${String(code).trim()}`)
    .join(' · ');

  // ── AND WHAT WAS WRONG WITH IT, AS HE SAID IT ─────────────────────────────
  // A clause written at a gate and never printed is a clause the customer has never read, and a
  // customer who first hears about damage on the telephone will remember it as an excuse. So the
  // driver's own sentence goes onto the line it belongs to, word for word — the ticket is where
  // it stops being his note and starts being the record both of them hold.
  return { source_job_id: job.id, job_link_mode: 'linked', date: job.date_accepted || '', job_no: job.job_no || '', description: `${job.from || ''} → ${job.to || ''}${job.via ? ` via ${job.via}` : ''}`,
    goods: [String(job.goods || '').trim(), customs].filter(Boolean).join(' · '),
    condition_note: clauseForTicket(job),
    quantity: 1, unit: 'loads', unit_price: '', vat_rate: '' };
}