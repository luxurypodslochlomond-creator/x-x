import { book } from '@/components/roadrunner/bookStore';
import { papersStopped } from '@/components/roadrunner/jobs/nothingMissed';
import { worstLine, lampFor, daysUntil, dayWords } from '@/components/roadrunner/trucks/vehicleLamps';
import { listPodIds } from '@/components/roadrunner/podStore';

// ── WHAT NEEDS YOU, WITHOUT OPENING A ROOM ────────────────────────────────────
// Brian, 31 December: "what's missing?" The honest answer was that nothing chased anything.
// The book could already say which paper had stopped, which date had gone red and which money
// was late — but only if a man walked into that room and looked. A book you have to remember to
// read is a book that tells you nothing on the morning it matters.
//
// So this gathers the worst few from the rooms he already keeps, and puts them where he starts:
//
//   a date    the motor's or the hand's, from the lines he typed on that page
//   a paper   from the ticks he already draws, and the pictures on this phone
//   money     from the ticket's own due date
//
// It stores nothing, sends nothing and invents nothing. Every line is a reading of a record
// somebody wrote, and it can be walked back to that record in one tap. Where there is nothing
// wrong it says nothing at all — a board that congratulates a man is noise, and noise is how a
// warning gets missed.

const unwrap = (page) => (Array.isArray(page) ? page : page?.items || []);

const WEIGHT = { date: 5, paper: 4, money: 3 };
const PAPER_WORDS = {
  nothing: 'No POD on it',
  held: 'POD on the phone, not marked in',
  bare: 'Marked in, no picture',
  cleared: 'POD taken off the job',
  owed: 'POD in, no invoice out',
};
// The three that are a paper in the wrong place rather than a paper not yet made.
const HARD_PAPER = ['nothing', 'held', 'cleared'];

const toneOf = (kind, hard) => (hard ? 'stop' : 'warn');

// The dates on one record — a motor's or a man's — reduced to the single worst line.
const dateLine = (record, route, hard) => {
  const line = worstLine(record.lines || []);
  if (!line) return null;
  const lamp = lampFor(line.due_on);
  if (lamp.key !== 'now' && lamp.key !== 'soon') return null;
  return {
    id: `date-${record.id}-${line.name || line.label || ''}`,
    kind: 'date',
    weight: WEIGHT.date + (lamp.key === 'now' ? 1 : 0),
    head: line.name || line.label || 'A date',
    sub: [record.name || record.registration, dayWords(lamp.days)].filter(Boolean).join(' · '),
    to: route,
    tone: toneOf('date', lamp.key === 'now' || hard),
  };
};

export async function readNeeds() {
  const [jobsPage, invoicesPage, vehiclesPage, driversPage, podIds] = await Promise.all([
    book.RoadrunnerJob.list({ sort: '-created_date' }),
    book.RoadrunnerInvoice.list({ sort: '-created_date' }),
    book.RoadrunnerVehicle.list({ sort: '-created_date' }),
    book.RoadrunnerDriver.list({ sort: '-created_date' }),
    listPodIds().catch(() => []),
  ]);

  const jobs = unwrap(jobsPage);
  const invoices = unwrap(invoicesPage);
  const vehicles = unwrap(vehiclesPage);
  const drivers = unwrap(driversPage);
  const pods = new Set(podIds || []);

  const needs = [];

  // ── THE DATES THAT STOP A MAN EARNING ──
  vehicles.forEach((vehicle) => {
    const line = dateLine(vehicle, '/roadrunner/trucks', false);
    if (line) needs.push(line);
  });
  drivers.forEach((driver) => {
    const line = dateLine(driver, '/roadrunner/book', false);
    if (line) needs.push(line);
  });

  // ── THE PAPERS THAT STOP THE MONEY ──
  papersStopped(jobs, pods)
    .filter((stopped) => PAPER_WORDS[stopped.key])
    .slice(0, 4)
    .forEach((stopped) => {
      needs.push({
        id: `paper-${stopped.job.id}`,
        kind: 'paper',
        weight: WEIGHT.paper + (HARD_PAPER.includes(stopped.key) ? 1 : 0),
        head: PAPER_WORDS[stopped.key],
        sub: [stopped.job.job_no, stopped.days === null ? '' : `${stopped.days} day${stopped.days === 1 ? '' : 's'}`]
          .filter(Boolean)
          .join(' · '),
        to: '/roadrunner/jobs',
        tone: toneOf('paper', HARD_PAPER.includes(stopped.key)),
      });
    });

  // ── THE MONEY THAT IS ALREADY LATE ──
  invoices
    .filter((ticket) => ticket && ticket.status !== 'paid' && ticket.due_on)
    .map((ticket) => ({ ticket, days: daysUntil(ticket.due_on) }))
    .filter((row) => row.days !== null && row.days < 0)
    .forEach((row) => {
      needs.push({
        id: `money-${row.ticket.id}`,
        kind: 'money',
        weight: WEIGHT.money,
        head: 'Money late',
        sub: [row.ticket.invoice_number, dayWords(row.days)].filter(Boolean).join(' · '),
        to: '/roadrunner/book',
        tone: 'warn',
      });
    });

  return needs.sort((left, right) => right.weight - left.weight);
}

export default readNeeds;