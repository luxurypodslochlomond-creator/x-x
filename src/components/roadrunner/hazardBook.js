// ── THE PLATE READS THE BOOK ─────────────────────────────────────────────────
// Brian, 16 December: "can we make it connected bro, nothing missed". The plate was four
// paragraphs that knew nothing about a single load. It knows now, and it knows it the only way
// this book is allowed to know anything: it reads the man's own records, on his own phone, and
// compares them with the four things that stop a wagon.
//
// ── WHY THIS IS NOT "INTELLIGENCE" ──────────────────────────────────────────
// There is no model here, no extraction, no guessing at what a load is. A job carries the words
// the man typed into it — the customer, the run, the route, the special instructions, and on a
// ticket the goods and the customs reference. If those words name a T1, then that load meets the
// T1. If they do not, it does not. That is matching, not inference, and the difference matters:
// a man can check this answer by reading his own job, and he can be told exactly why the plate
// said what it said.
//
// ── AND WHY NOTHING IS MISSED ───────────────────────────────────────────────
// Two shelves are read and neither is trusted to be complete: the job sheet (jobs written down
// before they are priced) and the tickets (jobs already billed). A load that appears on both is
// counted once, by its job number, with the words from both sides put together — so a T1 typed
// on the sheet and a CMR typed on the ticket are read as one load and not as two.
//
// The one thing that is not a load is the hours: they are the man's own figures off his own
// tacho, and the plate shows the tightest of the three limits rather than inventing a per-job
// number it cannot know.
//
// Nothing in this file touches a network, a server, an audio graph or a record belonging to
// anybody else. It reads localStorage and returns an object.
import { book } from '@/components/roadrunner/bookStore';
import { drivingLines, tightest } from '@/components/roadrunner/readings/readingsMaths';

// The words that make a load meet a hazard. Deliberately narrow: "customs" on a job is a
// declaration, "dangerous" on a job is a classed load. A false positive here tells a man to go
// looking for a paper he does not need, which is a smaller sin than a false negative that tells
// him he is clear when he is not — so the patterns lean towards catching it.
const MEETS = {
  t1: /\bt1\b|\bmrn\b|transit|declaration|customs/i,
  cmr: /\bcmr\b|consignment/i,
  adr: /\badr\b|dangerous|class\s?\d|un\s?\d{4}|flammable|corrosive|toxic|hazardous/i,
  // A load that names its tunnel is a load whose day is not its own. Matched on the names a
  // man actually types on a job — "via Mont Blanc", "Channel" — because those are the words
  // that will be sitting in his own paperwork when the plate reads it.
  tunnel: /\btunnel\b|mont blanc|fr[eé]jus|gotthard|channel/i,
};

const words = (parts) => parts.filter(Boolean).join(' · ');

// Every load in the book, once each. A job number is the identity, because it is the one thing
// that is the same on the sheet and on the ticket; a ticket line without one is identified by
// the ticket it sits on, so it is still counted rather than dropped.
const loadsInTheBook = () => {
  const held = new Map();

  const add = (ref, parts) => {
    const text = words(parts);
    const already = held.get(ref);
    if (already) already.text = `${already.text} · ${text}`;
    else held.set(ref, { ref, text });
  };

  book.RoadrunnerJob.list().forEach((job) => {
    add(job.job_no || job.id, [
      job.customer,
      job.from,
      job.to,
      job.via,
      job.special_instructions,
      job.custom_requirements,
    ]);
  });

  book.RoadrunnerInvoice.list().forEach((invoice) => {
    (invoice.jobs || []).forEach((line, index) => {
      add(line.job_no || `${invoice.invoice_number || 'ticket'}/${index + 1}`, [
        line.description,
        line.goods,
      ]);
    });
  });

  return [...held.values()];
};

export const readTheBook = () => {
  const loads = loadsInTheBook();
  const readings = book.RoadrunnerReadings.get();

  const rows = {};

  if (loads.length) {
    const meets = (key) => loads.filter((load) => MEETS[key].test(load.text));
    const t1 = meets('t1');
    const cmr = meets('cmr');
    const adr = meets('adr');
    const tunnel = meets('tunnel');

    // ── THE LOAD THAT ACTUALLY GETS STOPPED ──────────────────────────────────
    // Not a count of T1s and a count of CMRs: the one that costs a morning is the load with a
    // declaration and no note behind it, which is the thread on the plate said out loud about
    // his own work. This is the number worth printing in red.
    const withCmr = new Set(cmr.map((load) => load.ref));
    const gap = t1.filter((load) => !withCmr.has(load.ref)).length;

    rows.t1 = { count: t1.length, gap };
    rows.cmr = { count: cmr.length, gap: 0 };
    rows.adr = { count: adr.length, gap: 0 };
    rows.tunnel = { count: tunnel.length, gap: 0 };
  }

  // ── THE HOURS ARE ONLY READ IF HE HAS ACTUALLY WRITTEN SOME ────────────────
  // An empty readings record is not a full day in hand: it is a man who has not typed his
  // tacho yet, and printing "9h left today" over it would be the book inventing a figure and
  // then trusting it. No figures, no line — the hazard still stands on its own words above.
  const written = readings && ['today_h', 'week_h', 'fortnight_h'].some((key) => Number(readings[key]) > 0);
  if (written) {
    rows.hours = { count: null, line: tightest(drivingLines(readings)) };
  }

  return { loads: loads.length, rows };
};