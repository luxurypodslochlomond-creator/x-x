// Customer-recorded requirements only. Neither filenames, AI nor a tax rate prove a requirement.
const fields = (record, keys) => keys.map((key) => String(record?.[key] ?? ''));
const lineValues = (job) => fields(job, ['source_job_id', 'job_link_mode', 'date', 'job_no', 'description', 'goods', 'quantity', 'unit', 'unit_price', 'vat_rate']);
const context = (invoice) => [fields(invoice, ['invoice_number', 'customer_name', 'customer_ref', 'vat_rate']), (invoice.jobs || []).map(lineValues)];
export const packRequirements = (invoice) => Array.isArray(invoice?.payment_pack?.requirements) ? invoice.payment_pack.requirements : [];
export const PACK_STATES = { label: 'Name the required paper', scope: 'Choose its load again', missing: 'No file linked', review: 'Review the original', checked: 'Review recorded' };

export function packLoads(invoice) {
  return (invoice.jobs || []).map((job, index) => ({
    value: JSON.stringify([index, ...lineValues(job)]),
    label: [String(index + 1), job.job_no, job.description].filter(Boolean).join(' · '),
  }));
}

export function requirementsContext(invoice) {
  const pack = invoice.payment_pack || {};
  return JSON.stringify([context(invoice), String(pack.source || '').trim(), packRequirements(invoice).map(({ id, label, scope }) => [id, String(label || '').trim(), scope])]);
}

export function reviewContext(invoice, row) {
  const document = (invoice.documents || []).find((doc) => doc.file_uri === row.file_uri);
  return JSON.stringify([context(invoice), String(invoice.payment_pack?.source || '').trim(), String(row.label || '').trim(), row.scope, row.file_uri, document?.source_job_id || '', document?.job_no || '']);
}

export function requirementState(invoice, row) {
  if (!String(row.label || '').trim()) return 'label';
  if (row.scope !== 'invoice' && !packLoads(invoice).some((load) => load.value === row.scope)) return 'scope';
  if (!(invoice.documents || []).some((doc) => doc.file_uri && doc.file_uri === row.file_uri)) return 'missing';
  if (!row.checked_at || row.checked_context !== reviewContext(invoice, row)) return 'review';
  return 'checked';
}

export function packReadiness(invoice = {}) {
  const pack = invoice.payment_pack || {};
  const rows = packRequirements(invoice).map((row) => ({ ...row, state: requirementState(invoice, row) }));
  const canConfirm = Boolean(String(pack.source || '').trim() && String(invoice.customer_name || '').trim() && String(invoice.invoice_number || '').trim() && invoice.jobs?.length && rows.every((row) => !['label', 'scope'].includes(row.state)));
  const confirmed = canConfirm && Boolean(pack.confirmed_at) && pack.confirmed_context === requirementsContext(invoice);
  return { rows, canConfirm, confirmed, checked: rows.filter((row) => row.state === 'checked').length, complete: confirmed && rows.every((row) => row.state === 'checked') };
}

export function packScopeLabel(invoice, row) {
  return row.scope === 'invoice' ? 'Whole invoice' : packLoads(invoice).find((load) => load.value === row.scope)?.label || 'Load changed or not selected';
}

export function missingPapersText(invoice, t = (value) => value) {
  const readiness = packReadiness(invoice);
  const lines = [
    `${invoice.invoice_number || t('Invoice')} · ${invoice.customer_name || ''}`,
    `${t('Requirements source')}: ${invoice.payment_pack?.source || t('Not recorded')}`,
    readiness.confirmed ? t('Customer requirements confirmed by the operator.') : t('Customer requirements still need confirmation.'),
  ];
  readiness.rows.filter((row) => row.state !== 'checked').forEach((row) => {
    lines.push(`• ${row.label || t('Unnamed paper')} · ${row.scope === 'invoice' ? t('Whole invoice') : packScopeLabel(invoice, row)}: ${t(PACK_STATES[row.state])}`);
  });
  if (readiness.complete) lines.push(t('Recorded checklist complete. Send the actual invoice and supporting files separately.'));
  lines.push(t('A recorded review is not independent verification, legal clearance or confirmation of payment.'));
  return lines.join('\n');
}