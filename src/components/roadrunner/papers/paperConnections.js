import { workLinks, papersForJob } from '@/components/roadrunner/workLinks';
import { packReadiness, PACK_STATES } from '@/components/roadrunner/papers/paymentPackRules';

// These are record checks, not legal requirements, proof of delivery, or confirmation of payment.
export function paperConnections(jobs = [], invoices = [], podIds = null) {
  const links = workLinks(jobs, invoices);
  const known = podIds instanceof Set;
  const issues = [];
  const push = (id, title, detail, to, action) => issues.push({ id, title, detail, to, action });
  jobs.forEach((job) => {
    const title = [job.job_no || 'Unnumbered job', job.customer].filter(Boolean).join(' · ');
    const matches = links.get(job.id) || [];
    const jobPath = `/roadrunner/jobs?job=${encodeURIComponent(job.id)}`;
    if (matches.length > 1) {
      matches.forEach((invoice) => push(`clash-${job.id}-${invoice.id}`, title, `More than one invoice refers to this job. Review the source-job link on ${invoice.invoice_number} before billing again.`, `/roadrunner/book?invoice=${encodeURIComponent(invoice.id)}`, 'Review invoice link'));
      return;
    }
    const invoice = matches[0];
    const files = papersForJob(job, invoice, jobs);
    if (files.some((file) => file.file_uri)) return;
    if (!known) return;
    const local = podIds.has(job.id);
    if (invoice) {
      push(`attach-${job.id}`, title, local ? `POD found on this device, but no file linked to this job on ${invoice.invoice_number}.` : `No file linked to this job on ${invoice.invoice_number}. Check what the customer requests.`, `/roadrunner/book?invoice=${encodeURIComponent(invoice.id)}`, local ? 'Attach the POD' : 'Check invoice papers');
    } else {
      push(`job-${job.id}`, title, local ? 'POD found on this device. No saved invoice is linked here; check before raising one.' : job.pod_returned ? 'POD marked returned, but no file found on this device.' : 'No POD file recorded here. The job may still be running; check delivery before chasing paperwork.', jobPath, local ? 'Open job & invoice' : 'Open job');
    }
  });
  invoices.forEach((invoice) => {
    const to = `/roadrunner/book?invoice=${encodeURIComponent(invoice.id)}`;
    const title = [invoice.invoice_number || 'Unnumbered invoice', invoice.customer_name].filter(Boolean).join(' · ');
    const readiness = packReadiness(invoice);
    if (!readiness.confirmed) push(`requirements-${invoice.id}`, title, 'Customer paperwork requirements are not confirmed against a recorded source.', to, 'Check payment pack');
    readiness.rows.filter((row) => row.state !== 'checked').forEach((row) => push(`requirement-${invoice.id}-${row.id}`, title, `${row.label || 'Unnamed requirement'}: ${PACK_STATES[row.state]}.`, to, 'Review requirement'));
    (invoice.documents || []).forEach((doc, index) => {
      const linked = doc.source_job_id
        ? (invoice.jobs || []).some((line) => line.source_job_id === doc.source_job_id)
        : doc.job_no && (invoice.jobs || []).filter((line) => String(line.job_no || '').trim() === String(doc.job_no).trim()).length === 1;
      const whole = readiness.rows.some((row) => row.scope === 'invoice' && row.file_uri === doc.file_uri);
      if (!doc.file_uri || (!linked && !whole)) push(`file-${invoice.id}-${index}`, title, !doc.file_uri ? `${doc.name || 'Document'} has no saved file reference.` : `${doc.name || 'Document'} is not linked to one load or a whole-invoice requirement.`, to, 'Link the file');
    });
  });
  return issues;
}