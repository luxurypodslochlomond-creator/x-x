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

const sumOver = (log, days) => days.reduce((total, day) => total + (Number(log[day]) || 0), 0);

export const todayKey = () => iso(today());
export const weekHours = (log = {}) => sumOver(log, daysBack(7));
export const fortnightHours = (log = {}) => sumOver(log, daysBack(14));
export const hasLog = (log = {}) => Object.keys(log).length > 0;