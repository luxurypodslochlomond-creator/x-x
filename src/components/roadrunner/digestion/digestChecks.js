// ── THE TRICKS THIS BOOK WAS STILL MISSING ───────────────────────────────────
// Brian, 29 December: "next feels not intelligent to me surely you can not miss a trick".
// He was right, and the reason was plain: the reading knew about papers that had stopped and
// money that had gone out, and it knew nothing at all about the things that quietly cost a
// week — a ticket past its due date, a sheet and a book that disagree, a ticket with no rate
// on it, a motor with no dates recorded at all, hours typed a fortnight ago.
//
// Every check here is the same kind of thing as the rest of the room: arithmetic on records
// that already exist, with the working printed, so a man can check the finding by hand and
// argue with it. There is no model, no feed and no opinion about the customer.
const DAY = 86400000;

const daysSince = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const now = new Date();
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((today - start) / DAY);
};

const pounds = (value) => `£${Math.round(Number(value) || 0).toLocaleString('en-GB')}`;
const word = (count, one, many) => `${count} ${count === 1 ? one : many}`;

export default function digestChecks({ jobs = [], invoices = [], vehicles = [], drivers = [], readings = null }) {
  const found = [];
  const add = (key, weight, tone, what, detail, to) => found.push({ key, weight, tone, what, detail, to });

  // ── MONEY THAT IS PAST ITS DATE ──────────────────────────────────────────
  // The book already counted what is out and not in. It never counted what is out, not in, and
  // past the day it was promised: that is the only figure on here with somebody else's clock
  // running against it, so it outranks everything.
  const late = invoices
    .filter((invoice) => invoice.status === 'sent')
    .map((invoice) => ({ invoice, days: daysSince(invoice.due_on) }))
    .filter((entry) => entry.days !== null && entry.days > 0);
  if (late.length) {
    const owed = late.reduce((sum, entry) => sum + (Number(entry.invoice.total) || 0), 0);
    const worst = late.reduce((most, entry) => (entry.days > most.days ? entry : most), late[0]);
    add(
      'late',
      -3,
      'red',
      `${pounds(owed)} is past its date`,
      `${word(late.length, 'ticket is', 'tickets are')} late · the worst is ${worst.invoice.invoice_number || 'a ticket'} at ${worst.days} ${worst.days === 1 ? 'day' : 'days'}`,
      '/roadrunner/book'
    );
  }

  // ── THE SHEET AND THE BOOK DISAGREEING ──────────────────────────────────
  // A job ticked "invoice sent" with no ticket carrying its number on the book is money nobody
  // has actually asked for. A ticket marked paid with the job still open is the mirror fault.
  // Both are found by comparing the two records a man already keeps, and neither is a guess.
  const carried = new Set(
    invoices.flatMap((invoice) => (invoice.jobs || []).map((line) => String(line.job_no || '').trim())).filter(Boolean)
  );
  const unticketed = jobs.filter(
    (job) => job.invoice_sent && job.job_no && !carried.has(String(job.job_no).trim())
  );
  const paidTickets = new Set(
    invoices
      .filter((invoice) => invoice.status === 'paid')
      .flatMap((invoice) => (invoice.jobs || []).map((line) => String(line.job_no || '').trim()))
      .filter(Boolean)
  );
  const stillOpen = jobs.filter(
    (job) => job.job_no && !job.invoice_paid && paidTickets.has(String(job.job_no).trim())
  );
  if (unticketed.length || stillOpen.length) {
    add(
      'disagree',
      stillOpen.length ? 2 : 3.5,
      stillOpen.length ? 'red' : 'quiet',
      'The sheet and the book disagree',
      [
        unticketed.length ? `${word(unticketed.length, 'job is', 'jobs are')} ticked as invoiced, and no ticket on the book carries that number` : '',
        stillOpen.length ? `${word(stillOpen.length, 'job is', 'jobs are')} still open against a ticket already paid` : '',
      ].filter(Boolean).join(' · '),
      '/roadrunner/jobs'
    );
  }

  // ── A TICKET THAT CANNOT BE PAID ────────────────────────────────────────
  // Sent, with no money on it: either no rate, no quantity, or no lines at all. A customer's
  // accounts department cannot pay a ticket with nothing to pay against, so it sits there
  // looking like money owed while it is only a document.
  const empty = invoices.filter((invoice) => {
    if (invoice.status === 'draft') return false;
    const lines = invoice.jobs || [];
    const total = Number(invoice.total) || 0;
    // A rate OR an amount is enough: a line imported off a spreadsheet carries the amount and
    // no rate, and accusing it of being empty would be the book being wrong about its own book.
    return (
      !lines.length ||
      total <= 0 ||
      lines.some((line) => !(Number(line.unit_price) > 0) && !(Number(line.amount) > 0))
    );
  });
  if (empty.length) {
    add(
      'empty',
      2.5,
      'red',
      `${word(empty.length, 'ticket has', 'tickets have')} nothing to pay against`,
      `${empty.map((invoice) => invoice.invoice_number || 'a ticket').slice(0, 3).join(', ')} — a rate or a quantity is missing, so the money cannot land`,
      '/roadrunner/book'
    );
  }

  // ── WORK WITH NOBODY TO INVOICE ─────────────────────────────────────────
  // A job with no customer is finished work that cannot become money. The sheet refuses to save
  // one now, but a book written before that rule has them, and they are worth finding.
  const nobody = jobs.filter((job) => !job.invoice_paid && !String(job.customer || '').trim());
  if (nobody.length) {
    add(
      'nobody',
      3,
      'quiet',
      `${word(nobody.length, 'job has', 'jobs have')} no customer on ${nobody.length === 1 ? 'it' : 'them'}`,
      'a job with nobody on it cannot be invoiced, however well it ran',
      '/roadrunner/jobs'
    );
  }

  // ── TWO JOBS SHARING ONE NUMBER ─────────────────────────────────────────
  // A number is how a customer matches a line to a load. Two jobs with one number means one of
  // them will be billed twice or not at all, and no later reading can tell which is which.
  const numbers = jobs.reduce((seen, job) => {
    const key = String(job.job_no || '').trim();
    if (key) seen.set(key, (seen.get(key) || 0) + 1);
    return seen;
  }, new Map());
  const shared = [...numbers.entries()].filter(([, count]) => count > 1);
  if (shared.length) {
    add(
      'dupe',
      2,
      'red',
      `${word(shared.length, 'job number is', 'job numbers are')} used twice`,
      `${shared.slice(0, 3).map(([key]) => key).join(', ')} — one of each pair will be billed twice or not at all`,
      '/roadrunner/jobs'
    );
  }

  // ── A MOTOR OR A MAN WITH NO DATES AT ALL ───────────────────────────────
  // "No date" is not "clear". A wagon with nothing recorded is unknown, and unknown is the state
  // that takes a licence away, so it is said out loud rather than left looking tidy.
  const blank = [
    ...vehicles.filter((vehicle) => !(vehicle.lines || []).length).map((vehicle) => vehicle.reg || 'a wagon'),
    ...drivers.filter((driver) => !(driver.lines || []).length).map((driver) => driver.name || 'a driver'),
  ];
  if (blank.length) {
    add(
      'blank',
      4.5,
      'quiet',
      `${word(blank.length, 'record has', 'records have')} no dates on ${blank.length === 1 ? 'it' : 'them'}`,
      `${blank.slice(0, 3).join(', ')} — nothing recorded is not the same as nothing due`,
      '/roadrunner/trucks'
    );
  }

  // ── HOURS TYPED A FORTNIGHT AGO ─────────────────────────────────────────
  // The hours reading is only true on the day it was typed. After a week it is a memory, and a
  // memory used as a limit is how a man ends up over one without knowing.
  const typedOn = daysSince(readings?.updated_date);
  if (readings && typedOn !== null && typedOn > 7) {
    add(
      'stale',
      5,
      'quiet',
      'The hours are out of date',
      `last typed ${typedOn} days ago — the limits have moved since, and the book has not`,
      '/roadrunner/readings'
    );
  }

  return found;
}