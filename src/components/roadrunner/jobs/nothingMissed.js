import { LAMP } from '@/components/roadrunner/jobs/jobTraffic';

// ── WHERE A PAPER STOPS, AND HOW LONG IT HAS BEEN STOPPED THERE ──────────────
// Brian, 26 December: a POD photographed at a gate goes missing, the payment is held up, and the
// man spends hours trying to trace which paper it was. That is not a filing problem, it is a
// state problem — the paper exists, and nobody knows where it stopped.
//
// So there are exactly four places a paper can stop, and every job on the sheet is in one of
// them. Nothing new is stored to say so: this is a reading of the ticks a man already draws
// (pod_returned, invoice_sent, invoice_paid) and of whether a photograph is actually on this
// handset. A register that could disagree with the sheet would be a second opinion, and a second
// opinion about money is worse than none.
//
//   nothing  no picture on this phone and the load is old — the paper was never taken
//   held     the picture is on this phone and nothing has marked it in — the fault that costs weeks
//   owed     POD in, no invoice out — the money has not been asked for
//   chasing  invoice out, not paid — this one is waiting on the customer, not on us
//
// ── THE ETHICS, IN ONE LINE ──────────────────────────────────────────────────
// The register reads the phone and sends nothing anywhere. It never opens the photograph, never
// names the person who signed, and shows the least that gets a man paid: which job, what is
// missing, how long. That is the whole of what an office needs and the whole of what a driver
// should have to hand over.
const DAY = 86400000;

const daysSince = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round((today - start) / DAY);
};

// The lamp each stop wears. Red is the paper that does not exist; amber is a paper that exists
// and has not moved; the quiet grey is money out and waiting, which is not the same as a fault.
export const STOP_LAMP = {
  nothing: LAMP.red,
  // ── THE TICK WITH NOTHING BEHIND IT ─────────────────────────────────────────
  // A man can light POD on the sheet without a photograph ever being taken — a thumb on the way
  // past, a paper he means to photograph later. Until now the register believed the tick, called
  // the paper in, and told him the money was ready to ask for. That is the one lie this book
  // cannot tell: a tick is a promise, and a promise with no picture behind it is the thing that
  // costs a week's money when the customer asks to see the signature. Red, because it is the
  // paper that does not exist.
  bare: LAMP.red,
  // ── A PAPER THAT WAS HERE AND WAS TAKEN OFF ─────────────────────────────────
  // Not the same as a paper that never existed, and it must not read as one: the sheet keeps
  // the day a POD came off the job, so the register says that instead of telling a man nothing
  // was ever taken. Amber, because the book knows exactly what happened and is only waiting for
  // the reason — and the reason decides whether the invoice goes out at all.
  cleared: LAMP.amber,
  held: LAMP.amber,
  owed: LAMP.amber,
  chasing: 'rgba(245,242,234,0.4)',
};

// What a man does about each one, in his own words — the sentence under the job number.
export const STOP_WORDS = {
  nothing: 'No POD file found on this device. Check the original or ask the driver.',
  bare: 'POD marked returned, but no file found on this device.',
  cleared: 'A POD was taken off this job. Ask why before the invoice goes out.',
  held: 'POD file found. Review it before marking it returned.',
  owed: 'POD marked returned. Prepare or send the invoice.',
  chasing: 'Invoice marked sent. Payment not recorded.',
};

// Oldest first, because the question a man asks at the end of a week is not "what is wrong" but
// "what has been wrong longest", and the oldest stopped paper is the one costing him most.
// `podIds` may arrive as null when the browser refused the photograph store altogether, and the
// old line asked a null for its contents — which took the whole sheet down on any handset in
// private mode. A register that cannot see the store now says what the ticks say and nothing
// more, rather than crashing or accusing a man of not taking a paper he took.
export const papersStopped = (jobs = [], podIds = null) => {
  const known = podIds instanceof Set ? podIds : null;
  return jobs
    .filter((job) => !job.invoice_paid)
    .map((job) => {
      const picture = known ? known.has(job.id) : null;
      const days = daysSince(job.date_accepted || job.created_date);
      let key = 'chasing';
      if (job.pod_returned && picture === false) key = 'bare';
      else if (!job.pod_returned) key = picture === true ? 'held' : 'nothing';
      else if (!job.invoice_sent) key = 'owed';
      // A paper that was here and was taken off is its own state, never a blank one.
      if (key === 'nothing' && job.pod_cleared?.at) key = 'cleared';
      // ── A PICTURE THAT IS THERE AND NOBODY CAN READ IT ──────────────────────
      // The driver was told at the shutter what was wrong with the photograph (see
      // pod/pictureChecks.js) and it was kept anyway, because it is the only copy there is.
      // The office has to be told the same thing: a green lamp over a black rectangle is the
      // same lie as a tick with no picture behind it. The finding is measured on the phone,
      // travels in the job's own record, and names no person.
      const weak = key === 'held' && Array.isArray(job.pod?.faults) ? job.pod.faults[0] : '';
      return {
        job,
        key,
        days,
        words: weak ? `${STOP_WORDS[key].split('.')[0]}, but the picture may not read: ${weak}.` : STOP_WORDS[key],
      };
    })
    .sort((a, b) => {
      const left = a.days === null ? -1 : a.days;
      const right = b.days === null ? -1 : b.days;
      return right - left;
    });
};

export const stopCounts = (stopped = []) =>
  stopped.reduce(
    (counts, item) => {
      counts[item.key] = (counts[item.key] || 0) + 1;
      return counts;
    },
    { nothing: 0, bare: 0, cleared: 0, held: 0, owed: 0, chasing: 0 }
  );