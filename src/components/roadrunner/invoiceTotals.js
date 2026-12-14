const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

export const money = (n) => '£' + r2(n).toFixed(2);

export const lineAmount = (job) =>
  r2((Number(job?.quantity) || 0) * (Number(job?.unit_price) || 0));

export function totalsOf(invoice) {
  const jobs = invoice?.jobs || [];
  const subtotal = r2(jobs.reduce((sum, job) => sum + lineAmount(job), 0));
  const rate = Number(invoice?.vat_rate) || 0;
  const vat_amount = r2((subtotal * rate) / 100);
  return { subtotal, vat_amount, total: r2(subtotal + vat_amount), rate };
}