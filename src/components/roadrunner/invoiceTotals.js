const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

export const money = (n) => '£' + r2(n).toFixed(2);

export const lineAmount = (job) =>
  r2((Number(job?.quantity) || 0) * (Number(job?.unit_price) || 0));

// ── VAT IS PER LINE, NOT PER INVOICE ─────────────────────────────────────────
// A haulage week is not all taxed the same. The run to Boulogne is zero-rated and the
// run to Livingston is not, and they sit on the same sheet — that is not an edge case,
// it is most weeks when you are running abroad at all. Charging one rate across the lot
// is not a rounding difference: on the ticket that started this, it was £320 of VAT the
// customer did not owe and the haulier would have had to argue off the invoice.
//
// So the rate lives on the line. A line that has not been given one follows the
// invoice's own rate, which is what a ticket with a single number on it has always meant,
// so nothing already on the book changes its totals.
export const lineVatRate = (job, invoice) => {
  const own = job?.vat_rate;
  if (own !== undefined && own !== null && own !== '') return Number(own) || 0;
  return Number(invoice?.vat_rate) || 0;
};

export const lineVat = (job, invoice) =>
  r2((lineAmount(job) * lineVatRate(job, invoice)) / 100);

export function totalsOf(invoice) {
  const jobs = invoice?.jobs || [];
  const subtotal = r2(jobs.reduce((sum, job) => sum + lineAmount(job), 0));
  const vat_amount = r2(jobs.reduce((sum, job) => sum + lineVat(job, invoice), 0));
  return { subtotal, vat_amount, total: r2(subtotal + vat_amount), rate: Number(invoice?.vat_rate) || 0 };
}

// Which rates are actually in play, so the printed VAT line can say "vat" when a ticket
// carries more than one rather than naming a rate only half the lines ever paid.
export const ratesOn = (invoice) => {
  const rates = (invoice?.jobs || []).map((job) => lineVatRate(job, invoice));
  return [...new Set(rates)].sort((a, b) => a - b);
};