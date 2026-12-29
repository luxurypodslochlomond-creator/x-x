import { papersStopped } from '@/components/roadrunner/jobs/nothingMissed';
import { lampFor, worstLine } from '@/components/roadrunner/trucks/vehicleLamps';

// ── WHAT IS ACTUALLY HOLDING THE MONEY ───────────────────────────────────────
// Brian, 29 December: "why is traffic light system shit and not coolasfuck bro surely that's
// important bro for a corny to run operations bro and why not linked connected specifically to
// Job truck driver etc without paperwork overload".
//
// He is right about both halves. The traffic light was three figures in a row — a dashboard
// reading, which is a thing you look at, not a thing you work from. And it was not connected:
// a job knew its wagon and its hand only as two loose words, and the ticket that bills it lived
// in a different room with nothing joining the two.
//
// This file is the join, and it invents nothing. Every line comes off the phone:
//
//   the job      the ticks a man already draws, and the photograph if one was taken
//   the invoice  the ticket whose own job lines carry this job's number
//   the wagon    the registration copied onto the job
//   the hand     the name typed on the job
//   the dates    the ones the operator typed on the wagon's page and the driver's page
//
// Nothing is stored to make this work. It is a reading of records that were already there,
// which is the only kind of intelligence this book is allowed: if it cannot be traced back to
// a line somebody wrote, it does not get said.
//
// ── THE ORDER IS THE TRAFFIC LIGHT ───────────────────────────────────────────
// The three states have not been thrown away — they have become the order of the queue, worst
// first, because that is what a light is for. A paper that does not exist costs a week; a paper
// that exists and has not moved costs days; money out and waiting costs nothing but patience,
// so it sits last.
export const BLOCK_ORDER = ['nothing', 'bare', 'held', 'owed', 'chasing'];

export const BLOCK_HEAD = {
  nothing: 'no paper at all',
  bare: 'marked in, no picture',
  held: 'paper not marked in',
  owed: 'no invoice raised',
  chasing: 'out, not paid',
};

const jobKey = (value) => String(value || '').trim();

// ── THE TICKET THAT BILLS A JOB ──────────────────────────────────────────────
// An invoice carries its own list of job lines, each with the customer's job number on it.
// That number is the only join that exists between the sheet and the book, and it is enough:
// a job can say which ticket it went out on without anybody typing anything twice.
export const invoiceByJob = (invoices = []) => {
  const carried = new Map();
  invoices.forEach((invoice) => {
    (invoice.jobs || []).forEach((line) => {
      const key = jobKey(line.job_no);
      if (key && !carried.has(key)) carried.set(key, invoice);
    });
  });
  return carried;
};

export const blockedJobs = ({ jobs = [], podIds = null, invoices = [] } = {}) => {
  const carried = invoiceByJob(invoices);
  const stopped = papersStopped(jobs, podIds);
  return BLOCK_ORDER
    .map((key) => ({
      key,
      rows: stopped
        .filter((item) => item.key === key)
        .map((item) => ({ ...item, invoice: carried.get(jobKey(item.job.job_no)) || null })),
    }))
    .filter((group) => group.rows.length);
};

// ── AND THE DATES THAT STOP THE WORK WITHOUT ANY PAPER AT ALL ────────────────
// A clean sheet and a wagon whose test is in nine days is not a week that is going to happen.
// So the queue also reads the motor's page and the men's page, and it only speaks when a date
// is inside the lead time the book already uses — a month, amber at a fortnight. Nothing here
// decides how often anything is due: the interval is the operator's, typed by him.
export const licenceSoon = ({ vehicles = [], drivers = [] } = {}) => {
  const rows = [];

  const add = (kind, record) => {
    const line = worstLine(record.lines || []);
    if (!line) return;
    const lamp = lampFor(line.due_on);
    if (lamp.key !== 'now' && lamp.key !== 'soon') return;
    rows.push({
      kind,
      id: `${kind}-${record.id || record.reg || record.name}`,
      record_id: record.id,
      to: `/roadrunner/trucks?${kind === 'wagon' ? 'vehicle' : 'driver'}=${encodeURIComponent(record.id)}`,
      name: record.reg || record.name || (kind === 'wagon' ? 'a wagon' : 'a driver'),
      line,
      days: lamp.days,
    });
  };

  vehicles.forEach((vehicle) => add('wagon', vehicle));
  drivers.forEach((driver) => add('hand', driver));
  return rows.sort((a, b) => a.days - b.days);
};