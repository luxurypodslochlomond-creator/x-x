import { RR } from '@/components/roadrunner/roadrunnerBrand';

// ── SAM GARNER'S SHEET, 15 DECEMBER ──────────────────────────────────────────
// James drives for a living and sent a page of handwriting: JOB Nº · DATE ACCEPTED · FROM · TO ·
// VIA · SPECIAL INSTRUCTIONS · CUSTOM REQUIREMENTS · POD RETURNED · INVOICE SENT · INVOICE PAID,
// with five notes under it. The first two are what this file is: a job gets its own number
// without anybody allocating one, and the list carries a traffic light so a man can see at a
// glance what is still owed a POD and what has been paid.
//
// The light is worked out from the three ticks he already draws on paper. Nothing is stored
// that could disagree with them: a lamp is a reading of the sheet, not a fourth fact about it.
export const LAMP = {
  red: '#FF5A4E',
  amber: RR.amber,
  green: '#5FB894',
  off: 'rgba(245,242,234,0.16)',
};

export const jobStage = (job = {}) => {
  if (job.invoice_conflict) return { key: 'running', lamp: 'red', word: 'Invoice links need review' };
  if (job.invoice_paid) return { key: 'paid', lamp: 'green', word: 'Payment recorded' };
  if (job.linked_invoice_status === 'draft') return { key: 'pod', lamp: 'amber', word: 'Invoice draft · not sent' };
  if (job.invoice_sent) return { key: 'invoiced', lamp: 'amber', word: 'invoice out, not paid' };
  if (job.pod_returned) return { key: 'pod', lamp: 'amber', word: 'POD in, invoice not out' };
  return { key: 'running', lamp: 'red', word: 'POD outstanding' };
};

// ── THE SAME LIGHT, ON THE BOOK'S OWN ROWS ───────────────────────────────────
// A job's three ticks and an invoice's status are the same three states seen from two ends of
// the same week, so they are lit from one place and read the same way in both rooms: a draft is
// dark because nothing has left the yard, a ticket out is amber, money in is green, and a ticket
// that has gone out and not come back is red. `late` is passed in rather than worked out here,
// because only the book knows today's date against a due date.
export const invoiceLamp = (invoice = {}, late = false) => {
  if (invoice.status === 'paid') return 'green';
  if (invoice.status === 'sent') return late ? 'red' : 'amber';
  return 'off';
};

// The same reading, in the shape the rail on the sheet draws it: how far this ticket has
// got, and which ink the segment waiting on it should wear. One function so a row in the
// book and a row on the sheet cannot disagree about what "sent" looks like.
export const invoiceTrace = (invoice = {}, late = false) => {
  if (invoice.status === 'paid') return { done: 3, tone: 'green' };
  if (invoice.status === 'sent') return { done: 2, tone: late ? 'red' : 'amber' };
  return { done: 0, tone: 'off' };
};

export const countStages = (jobs = []) =>
  jobs.reduce(
    (counts, job) => {
      const { lamp } = jobStage(job);
      counts[lamp] += 1;
      return counts;
    },
    { red: 0, amber: 0, green: 0 }
  );

// ── MORE THAN ONE HAND ON THE ROAD ───────────────────────────────────────────
// A job carries a name when somebody else is driving it. Blank means the man holding the
// phone, which is most books, and that must keep working exactly as it did — a book with no
// names in it is not a book with a hole in it.
//
// The dash then reads the same three lamps per name, because "one POD outstanding" means
// something different when three trucks are out and none of them is yours. Nothing new is
// stored: a name is on the job, and the crew line is a reading of the sheet, like the lamps.
export const driverOf = (job = {}) => String(job.driver || '').trim();

export const byDriver = (jobs = []) => {
  const groups = new Map();
  jobs.forEach((job) => {
    const name = driverOf(job);
    if (!groups.has(name)) {
      groups.set(name, { name, counts: { red: 0, amber: 0, green: 0 }, total: 0 });
    }
    const group = groups.get(name);
    group.counts[jobStage(job).lamp] += 1;
    group.total += 1;
  });
  // The hand with the most on goes first, because that is the one to look at; the book's own
  // unnamed work sits last, where it belongs, since it is nobody else's.
  return [...groups.values()].sort((a, b) => {
    if (!a.name !== !b.name) return a.name ? -1 : 1;
    return b.total - a.total;
  });
};

// ── THE NUMBER ALLOCATES ITSELF ──────────────────────────────────────────────
// J-2026-0001, and it never goes backwards: the highest number on the sheet, plus one, so a
// job taken off the sheet does not hand its number to the next one. The year is in it because
// a haulier's own paperwork is filed by year, and a number read out over a phone should say
// which year it belongs to without anybody having to ask.
export const nextJobNumber = (jobs = []) => {
  const year = new Date().getFullYear();
  const numbers = jobs
    .map((job) => Number(String(job.job_no || '').split('-').pop()))
    .filter((n) => !Number.isNaN(n));
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1;
  return `J-${year}-${String(next).padStart(4, '0')}`;
};

// The day as it is written on a sheet: 15 Dec 26. A job sheet is read at a glance, not parsed.
export const dayOf = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' });
};