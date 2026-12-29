// ── THE PEOPLE YOU HAVE INVOICED BEFORE ───────────────────────────────────────
// A man with forty tickets on the book retypes the same five things every week: the
// name, the email the invoice goes to, the billing address, the bank details, the VAT
// rate. That is the most repeated typing in the whole book, and it is how a ticket goes
// out to last year's address or at last month's rate.
//
// So the book remembers them — not in a new table and not with an account, but by reading
// the tickets it already holds. No model, no guess, no network: the newest ticket to a
// name is the newest thing that name said, and that is the whole of the intelligence here.
//
// One rule, and it is the rule this book keeps everywhere: nothing a man has typed is ever
// overwritten. The memory only fills blanks, so a name he is halfway through correcting
// stays exactly as he corrected it.

const clean = (value) => String(value ?? '').trim();

export function knownCustomers(invoices) {
  const map = new Map();

  for (const invoice of invoices || []) {
    const name = clean(invoice.customer_name);
    if (!name) continue;
    const key = name.toLowerCase();
    const held = map.get(key) || { name, email: '', address: '', pay: '', vat: '', last: '', count: 0 };
    held.count += 1;

    // Whichever ticket was written last is the one that speaks for this customer: an
    // address and a bank account change, and the most recent is the one he last used.
    const written = clean(invoice.issued_on) || clean(invoice.created_date);
    if (written >= held.last) {
      held.last = written;
      if (clean(invoice.customer_email)) held.email = clean(invoice.customer_email);
      if (clean(invoice.customer_address)) held.address = clean(invoice.customer_address);
      if (clean(invoice.payment_details)) held.pay = clean(invoice.payment_details);
      if (clean(invoice.vat_rate) !== '') held.vat = invoice.vat_rate;
    }

    map.set(key, held);
  }

  return [...map.values()].sort((a, b) => String(b.last).localeCompare(String(a.last)));
}

// What tapping a remembered name would put on the sheet — and only into what is still
// blank. An empty object means there was nothing left to fill, and the sheet is left alone.
export function fillFromCustomer(draft, customer) {
  const blank = (value) => clean(value) === '';
  const patch = {};
  if (blank(draft.customer_name)) patch.customer_name = customer.name;
  if (blank(draft.customer_email) && customer.email) patch.customer_email = customer.email;
  if (blank(draft.customer_address) && customer.address) patch.customer_address = customer.address;
  if (blank(draft.payment_details) && customer.pay) patch.payment_details = customer.pay;
  if (blank(draft.vat_rate) && customer.vat !== '') patch.vat_rate = customer.vat;
  return patch;
}