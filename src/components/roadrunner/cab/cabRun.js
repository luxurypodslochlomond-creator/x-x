// ── THE RUN THAT IS ON THE ROAD ───────────────────────────────────────────────
// A driver does not open a list. He opens the thing he is in the middle of, so the cab asks the
// sheet one question and shows one answer: today's work first, and inside that the first run
// still owed something. If nothing carries today's date it falls back to what he last wrote,
// because a man on a night trunk at two in the morning does not want an empty screen.
//
// The three ticks are the same three the yard reads, and they are read off the job itself so
// the cab and the board can never disagree: loaded and border cleared are his own marks, and
// tipped IS the POD — the paper arriving is the tick, which is why tapping it opens the shutter
// rather than quietly setting a box.
import { bookJobs } from '@/components/roadrunner/bookStore';
import { driverOf } from '@/components/roadrunner/jobs/jobTraffic';

const pad = (value) => String(value).padStart(2, '0');

// The day in the phone's own time, not UTC: a shift that starts at half five in Glasgow is on
// that day in Glasgow.
export const todayKey = (value = new Date()) => {
  const when = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(when.getTime())) return '';
  return `${when.getFullYear()}-${pad(when.getMonth() + 1)}-${pad(when.getDate())}`;
};

const dayOf = (value) => String(value || '').slice(0, 10);

// A book with no names in it is not a book with a hole in it: a phone that joined without
// typing a name is read as the man holding it, exactly the way the sheet already reads a blank.
export const myJobs = (join) => {
  const jobs = bookJobs.list({ sort: '-created_date', limit: 80 }) || [];
  const who = String(join?.driver || '').trim().toLowerCase();
  // ── A CAB WITH NOTHING ON IT IS THE WORST STATE THIS SCREEN CAN BE IN ────────
  // This used to show only the runs whose driver matched the name typed when the phone
  // joined the yard — and a phone that never typed a name showed only the runs with no
  // driver written on them. So a man could write a run on his own sheet, come back to the
  // cab, and find it empty with no hint that anything was wrong: the book had work on it and
  // the cab was pretending it did not. That is the one failure this screen cannot afford,
  // because he would stop trusting it and go back to the paper.
  //
  // His own runs still come first. When none of them match, the whole book comes back rather
  // than an empty screen: a phone holds one book, and the work on it is the work of the hand
  // holding it.
  if (!who) return jobs;
  const mine = jobs.filter((job) => driverOf(job).toLowerCase() === who);
  return mine.length ? mine : jobs;
};

export const runOnTheRoad = (jobs = []) => {
  const on = jobs.filter((job) => dayOf(job.date_accepted || job.date) === todayKey());
  const working = on.length ? on : jobs;
  return working.find((job) => !job.pod_returned)
    || working.find((job) => !job.invoice_paid)
    || working[0]
    || null;
};

// ── THE ONE AFTER THIS ONE ────────────────────────────────────────────────────
// The cab shows one run and keeps showing it, which is the whole point of the screen — right up
// until that run's paper is in. Then the job is closed and the next collection is already on the
// sheet behind another page, so the one screen built for a man at a gate was the one place he
// could not see it. This picks the next run still owed something, today's first, and never the
// run he is standing on.
export const nextToDo = (jobs = [], currentId = '') => {
  const rest = jobs.filter((job) => job.id !== currentId);
  const owed = rest.filter((job) => !job.pod_returned);
  const on = owed.filter((job) => dayOf(job.date_accepted || job.date) === todayKey());
  return (on.length ? on : owed)[0] || null;
};

export const ticksOf = (job = {}) => [
  { key: 'loaded', word: 'loaded', on: Boolean(job.loaded) },
  { key: 'cleared', word: 'border cleared', on: Boolean(job.border_cleared) },
  { key: 'tipped', word: 'tipped · POD', on: Boolean(job.pod_returned) },
];

// What a tick writes. The time goes with it, because "loaded" with no clock on it is a memory
// by the time anybody argues, and a memory is what this book exists to replace.
export const tickPatch = (key, on) => {
  const at = on ? new Date().toISOString() : '';
  if (key === 'loaded') return { loaded: on, loaded_at: at };
  if (key === 'cleared') return { border_cleared: on, border_cleared_at: at };
  return {};
};

// 2m ago · 3h ago. Short, because it sits on the end of a strip that also has to carry the
// motor and the yard code.
export const agoWords = (iso) => {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return '';
  const mins = Math.max(0, Math.round((Date.now() - then) / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
};