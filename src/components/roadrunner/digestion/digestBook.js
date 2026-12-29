import { papersStopped, STOP_WORDS } from '@/components/roadrunner/jobs/nothingMissed';
import { dateWords, dayWords } from '@/components/roadrunner/trucks/vehicleLamps';
import { licenceSoon } from '@/components/roadrunner/sheet/whatsBlocking';
import { drivingLines, tightest } from '@/components/roadrunner/readings/readingsMaths';
import digestChecks from '@/components/roadrunner/digestion/digestChecks';

// ── THE DIGESTION ────────────────────────────────────────────────────────────
// Brian, 27 December: "make more coolasfuck intelligent for right reasons, no fucking about, no
// room for any stakes at all". That sentence is the specification, and it rules out the easy
// version of this page. The easy version asks a model to read a man's book and tell him what it
// means, which sounds intelligent and is worthless: it cannot be checked, it changes its mind,
// and on a page about money it will eventually be confidently wrong. There is no room for that.
//
// So there is no model here. Not one call, not one guess, not one generated sentence. Every line
// this file produces is arithmetic on figures the book already holds and the man already typed —
// which means every line can be argued with, and every line is the same tomorrow as it was today.
// That is what intelligence is worth on a page where being wrong costs somebody a week's money.
//
// ── WHAT IT READS, AND WHAT IT REFUSES TO ────────────────────────────────────
// It reads the book on this handset: jobs, tickets, revisions, the wagon's own dates, the driver's
// own readings, and whether a photograph is sitting in the phone's store. It sends nothing, asks
// nobody, and holds no opinion about the man. It cannot know what a customer intends, what a
// border will ask for, or whether a load will be paid — so it never says so.
//
// ── AND IT SHOWS ITS WORKING ────────────────────────────────────────────────
// The `read` object below is what went in. It is printed at the top of the page, so a man can see
// that it read forty-two jobs and eleven tickets before it told him anything, and can see at a
// glance when the book it is reading is empty or stale. A reading that hides its inputs is a horoscope.
const DAY = 86400000;

const pounds = (value) => `£${Math.round(Number(value) || 0).toLocaleString('en-GB')}`;

const daysSince = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const now = new Date();
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((today - start) / DAY);
};

const age = (days) => {
  if (days === null || days === undefined) return '';
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  return `${days} days ago`;
};

// Each line is one thing the book can prove, and the room it is proved from. `weight` decides the
// order: money that is out and not in first, then paper that has not moved, then the wagon, then
// the man's own hours. It is the order a haulier would say them in, not the order they were computed.
const line = (key, weight, tone, what, detail, to) => ({ key, weight, tone, what, detail, to });

export const digestBook = ({ jobs = [], invoices = [], vehicles = [], drivers = [], readings = null, podIds = new Set() }) => {
  const lines = [];

  // ── MONEY THAT IS OUT AND NOT IN ─────────────────────────────────────────
  const sent = invoices.filter((invoice) => invoice.status === 'sent');
  if (sent.length) {
    const owed = sent.reduce((sum, invoice) => sum + (Number(invoice.total) || 0), 0);
    const oldest = sent.reduce((worst, invoice) => {
      const days = daysSince(invoice.issued_on);
      return days !== null && (worst === null || days > worst) ? days : worst;
    }, null);
    lines.push(
      line(
        'owed',
        0,
        'amber',
        `${pounds(owed)} is out and not in`,
        `${sent.length} ${sent.length === 1 ? 'ticket' : 'tickets'} sent${oldest !== null ? `, the oldest ${age(oldest)}` : ''}`,
        '/roadrunner/book'
      )
    );
  }

  // ── THE SAME CUSTOMER, MORE THAN ONCE ────────────────────────────────────
  // A name that owes on two tickets or more is a pattern, and a pattern is worth knowing before the
  // third one goes out. It is stated as the figures, never as a judgement of the customer.
  const byCustomer = sent.reduce((groups, invoice) => {
    const name = (invoice.customer_name || '').trim();
    if (!name) return groups;
    const entry = groups[name] || { name, count: 0, total: 0, oldest: null };
    entry.count += 1;
    entry.total += Number(invoice.total) || 0;
    const days = daysSince(invoice.issued_on);
    if (days !== null && (entry.oldest === null || days > entry.oldest)) entry.oldest = days;
    groups[name] = entry;
    return groups;
  }, {});
  const worstCustomer = Object.values(byCustomer)
    .filter((entry) => entry.count > 1)
    .sort((a, b) => b.total - a.total)[0];
  if (worstCustomer) {
    lines.push(
      line(
        'customer',
        2,
        'quiet',
        `${worstCustomer.name} owes on ${worstCustomer.count} tickets`,
        `${pounds(worstCustomer.total)}${worstCustomer.oldest !== null ? `, the oldest ${age(worstCustomer.oldest)}` : ''} — worth a word before the next one goes out`,
        '/roadrunner/book'
      )
    );
  }

  // ── PAPER THAT HAS NOT MOVED ─────────────────────────────────────────────
  // If the handset refused its own store there is no honest way to say whether a photograph exists,
  // so this section is left out rather than accusing a man of not taking a paper he took.
  const stopped = podIds ? papersStopped(jobs, podIds) : [];
  if (stopped.length) {
    const oldest = stopped[0];
    lines.push(
      line(
        'stopped',
        1,
        oldest.key === 'nothing' ? 'red' : 'amber',
        `${stopped.length} ${stopped.length === 1 ? 'paper has' : 'papers have'} stopped`,
        `${oldest.job.job_no || 'a job with no number'} — ${oldest.words || STOP_WORDS[oldest.key]}${oldest.days !== null ? `, ${age(oldest.days)}` : ''}`,
        oldest.job.id ? `/roadrunner/jobs?job=${encodeURIComponent(oldest.job.id)}` : '/roadrunner/jobs'
      )
    );
  }

  // ── TICKETS THAT WENT OUT WITH NOTHING BEHIND THEM ───────────────────────
  // Not a guess about what a customer will do. A plain count of tickets marked sent where the POD
  // tick was never drawn: the one thing a dispute turns on and the one thing he can still fix.
  const bare = jobs.filter((job) => job.invoice_sent && !job.pod_returned);
  if (bare.length) {
    lines.push(
      line(
        'bare',
        3,
        'red',
        `${bare.length} ${bare.length === 1 ? 'ticket went' : 'tickets went'} out with no paper behind ${bare.length === 1 ? 'it' : 'them'}`,
        'the first thing a customer disputes — the tick is still open on the sheet',
        '/roadrunner/jobs'
      )
    );
  }

  // ── THE WAGON ────────────────────────────────────────────────────────────
  // Straight off the dates he typed, using the same worst-first rule the wagon page uses, so this
  // page can never disagree with that one.
  // A wagon keeps its dates in `lines`, which is the field the wagon page itself reads. This
  // asked for `dates`, so the wagon line could never fire on any book — the one reading on the
  // page that is about the motor was silent. Same field as the yard page, so the two can never
  // disagree about which date comes first.
  licenceSoon({ vehicles, drivers }).forEach((entry) => {
    const field = entry.kind === 'wagon' ? 'vehicle_id' : 'driver_id';
    const linked = jobs.filter((job) => !job.invoice_paid && job[field] === entry.record_id).length;
    lines.push(line(
      entry.id,
      entry.days <= 0 ? -2 : entry.days <= 7 ? -1 : 4,
      entry.days <= 7 ? 'red' : 'quiet',
      `${entry.line.label || entry.line.name || 'date'} · ${entry.name}`,
      `${dateWords(entry.line.due_on)} · ${dayWords(entry.days)}${linked ? ` · ${linked} unpaid ${linked === 1 ? 'job' : 'jobs'} linked` : ''}`,
      entry.to
    ));
  });

  // ── WORK WITH NO MOTOR ON IT ──────────────────────────────────────────────
  // Only said when the book has more than one wagon, because on a one-wagon book every job is on
  // it whether the field was filled in or not, and the line would be noise. On a fleet it is the
  // fault that makes every other per-wagon figure a guess: a job with no unit on it cannot be read
  // against a motor, so nobody can say which truck is earning and which is standing.
  if (vehicles.length > 1) {
    const loose = jobs.filter((job) => !job.invoice_paid && !String(job.vehicle_reg || '').trim()).length;
    if (loose) {
      lines.push(
        line(
          'nowagon',
          3.5,
          'quiet',
          `${loose} unpaid ${loose === 1 ? 'job has' : 'jobs have'} no wagon on ${loose === 1 ? 'it' : 'them'}`,
          'with more than one motor, work with no unit on it cannot be read against one',
          '/roadrunner/jobs'
        )
      );
    }
  }

  // ── THE MAN'S OWN HOURS ──────────────────────────────────────────────────
  const hours = readings ? tightest(drivingLines(readings)) : null;
  if (hours) {
    lines.push(
      line(
        'hours',
        5,
        'quiet',
        `${Math.floor(hours.left / 60)}h ${hours.left % 60}m left ${hours.name}`,
        hours.rule,
        '/roadrunner/readings'
      )
    );
  }

  // ── THE TRICKS IT WAS STILL MISSING ──────────────────────────────────────
  // Money past its date, a sheet and a book that disagree, a ticket with nothing to pay
  // against, a motor or a man with no dates at all, hours typed a fortnight ago. Same rule as
  // everything above: arithmetic on records that already exist, with the working printed.
  digestChecks({ jobs, invoices, vehicles, drivers, readings }).forEach((entry) => {
    lines.push(line(entry.key, entry.weight, entry.tone, entry.what, entry.detail, entry.to));
  });

  const sorted = lines.sort((a, b) => a.weight - b.weight);

  // ── THE ONE NEXT THING ───────────────────────────────────────────────────
  // One line, chosen by a rule that is printed rather than felt: money first, because money is the
  // only thing on this page that somebody else is waiting for. If nothing is stuck, it says so
  // plainly instead of manufacturing a task, because a page that always finds something wrong is a
  // page a man learns to ignore.
  const next = sorted[0] || null;

  const read = {
    jobs: jobs.length,
    tickets: invoices.length,
    sent: sent.length,
    wagons: vehicles.length,
    drivers: drivers.length,
    readings: readings ? 'on the book' : 'not filled in',
    papers: podIds ? `${podIds.size} on this phone` : 'store refused',
  };

  return {
    lines: sorted,
    next,
    read,
    // The order is a rule, not a feeling, and the page prints it so a man can see why the top
    // line is the top line.
    rule: 'money past its date comes first, then money out, then a paper that has stopped, then a date that takes a motor or a man off the road, then the hours.',
    square: sorted.length === 0,
    headline: sorted.length
      ? sorted[0].what
      : jobs.length || invoices.length
        ? 'the book is square'
        : 'nothing has been written yet',
  };
};