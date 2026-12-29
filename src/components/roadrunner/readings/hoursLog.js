import { iso, today } from '@/components/roadrunner/trucks/vehicleLamps';

// ── ONE NUMBER A DAY, AND THE SUMS COME FREE ────────────────────────────────
// Brian, 29 December: "you sure numbers can't be automated or is that wrong why feel cumbersome."
//
// He was right, and the fault was in the room rather than in the tacho. It asked for three
// figures — today, this week, this fortnight — which meant a man had to add two of them up
// off his own tacho before he could type them, every single time, getting a slightly
// different answer on a Tuesday than on a Friday. A sum the book can do from one typed
// number is not a number to ask for.
//
// So the log is one entry a day. He types today's hours once; the week and the fortnight are
// added up from the days already in the log and move on their own as the days pass, instead
// of going stale in a field he last touched a fortnight ago.
//
// ── WHAT THIS IS NOT ────────────────────────────────────────────────────────
// It is not the legal week. A tacho week starts on a fixed day and can be shifted, and the
// book has no business inventing which week an operator is on. This is the calendar's last
// seven days and last fourteen, and the page prints that beside the figure so nobody
// mistakes a warning for a rule.
export const logOf = (readings = {}) => (readings && typeof readings.log === 'object' && readings.log ? readings.log : {});

const daysBack = (count) => {
  const base = today();
  return Array.from({ length: count }, (_, back) => {
    const date = new Date(base);
    date.setDate(date.getDate() - back);
    return iso(date);
  });
};

// ── A MEASUREMENT IS A NUMBER AND THE THING THAT PRODUCED IT ────────────────
// Kelvin's whole argument, and the one place this book was not keeping it. The log held
// bare figures, so a day typed off a tacho printout and a day guessed in a lay-by were the
// same character in the same field — and a fortnight's total could not say which of its
// fourteen days it was standing on. Two records that cannot be told apart are one record,
// and the weaker one wins by default, because a number that looks exact is believed.
//
// So a day may now carry where it came from. The sums add exactly as they did, and the line
// under them says out loud what the total is made of.
//
// ── AND WHY IT IS NOT COMPULSORY ────────────────────────────────────────────
// A man with a printout in his hand should not be stopped at a gate to describe it. Nothing
// here is required, and a day nobody described is counted as "not said" rather than quietly
// promoted to a measurement. That is the honest default: the book would rather admit it does
// not know than assume the best of a number it was handed.
export const SOURCES = ['tacho', 'card', 'memory'];

// Old days were stored as a bare figure and new ones may carry a source, so every reader
// goes through here. A log written before this change still adds up.
export const hoursOf = (entry) => {
  if (entry === null || entry === undefined) return 0;
  if (typeof entry === 'object') return Number(entry.h) || 0;
  return Number(entry) || 0;
};

export const sourceOf = (entry) =>
  entry && typeof entry === 'object' && SOURCES.includes(entry.src) ? entry.src : '';

const sumOver = (log, days) => days.reduce((total, day) => total + hoursOf(log[day]), 0);

// Every day in the window that actually has hours in it, counted by where it came from.
const sourcesOver = (log, days) => {
  const counts = { days: 0, tacho: 0, card: 0, memory: 0, unstated: 0 };
  days.forEach((day) => {
    if (!hoursOf(log[day])) return;
    counts.days += 1;
    const src = sourceOf(log[day]);
    if (src) counts[src] += 1;
    else counts.unstated += 1;
  });
  return counts;
};

export const todayKey = () => iso(today());
export const weekHours = (log = {}) => sumOver(log, daysBack(7));
export const fortnightHours = (log = {}) => sumOver(log, daysBack(14));
export const weekSources = (log = {}) => sourcesOver(log, daysBack(7));
export const fortnightSources = (log = {}) => sourcesOver(log, daysBack(14));

// A log is only a log once a day in it has hours. It used to be "any key at all", which
// meant an empty day left behind by a form could switch the page off its older figures.
export const hasLog = (log = {}) => Object.keys(log).some((day) => hoursOf(log[day]) > 0);