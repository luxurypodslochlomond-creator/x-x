import { licenceSoon } from '@/components/roadrunner/sheet/whatsBlocking';
import { digestBook } from '@/components/roadrunner/digestion/digestBook';

// ── THE SCORE, ON THE DOOR ITSELF ────────────────────────────────────────────
// Brian, 29 December: "you think nav items should have in app coolasfuck counts so cowboy
// knows the score... needs to have zero mistakes on anything so know the score bro across the
// board". He is not being weird. A rail of six names tells a man where the rooms are and
// nothing about what is in them, so he has to walk into each one to find out — which is the
// treacle, just wearing a sign.
//
// So every door carries the number of things in its own room that are still open. Not a
// badge for the sake of a badge, and nothing invented: each figure is a count of records the
// book already holds, read by the same rules the rooms themselves use, so a door can never
// disagree with the page behind it.
//
//   jobs      work not yet paid — the loads still on his sheet
//   invoices  tickets not paid — drafts and tickets that have gone out
//   papers    PODs still owed — loads with no paper behind them yet
//   fleet     dates pressing — a wagon or a man with a date due or due soon
//   next      what needs him — the lines the digest itself calls red or amber
//
// Two rules keep it honest. A door showing nothing shows no number at all, because a badge
// that is always lit is decoration and a man learns to ignore it. And the photo store is
// deliberately not opened here: this is read on every change of room, and a count is not
// worth a trip to IndexedDB. Everything the book can prove from its own records still counts.
export const railScores = ({ jobs = [], invoices = [], vehicles = [], drivers = [], readings = null } = {}) => {
  const openJobs = jobs.filter((job) => !job.invoice_paid);
  const weighty = digestBook({ jobs, invoices, vehicles, drivers, readings, podIds: null })
    .lines.filter((entry) => entry.tone === 'red' || entry.tone === 'amber');

  return {
    jobs: openJobs.length,
    book: invoices.filter((invoice) => invoice.status !== 'paid').length,
    archive: openJobs.filter((job) => !job.pod_returned).length,
    trucks: licenceSoon({ vehicles, drivers }).length,
    digestion: weighty.length,
  };
};

// What the number is, said out loud for a screen reader, in a shape a translator can put the
// figure where their tongue puts it rather than where English does.
export const SCORE_WORDS = {
  jobs: '{count} open jobs',
  book: '{count} tickets not paid',
  archive: '{count} papers owed',
  trucks: '{count} dates due',
  digestion: '{count} things need you',
};