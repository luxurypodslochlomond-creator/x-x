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

export function draftJobLine(job) {
  return { source_job_id: job.id, job_link_mode: 'linked', date: '', job_no: job.job_no || '', description: `${job.from || ''} → ${job.to || ''}${job.via ? ` via ${job.via}` : ''}`,
    goods: '', quantity: 1, unit: 'loads', unit_price: '', vat_rate: '' };
}