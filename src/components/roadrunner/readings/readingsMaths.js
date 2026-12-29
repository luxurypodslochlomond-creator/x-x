// ── THE READINGS, AND THE SUMS NOBODY SHOULD DO AT FOUR IN THE MORNING ───────
// James's third note was tacho and maintenance. There is only one honest way to build that here:
// the book never measures the man. It has no tacho feed, no location, no tracker and no way of
// knowing what he drove — it asks him for the numbers he already owns, and then does the
// arithmetic he should not be doing at the wheel.
//
// That is the whole inversion. Every other system pointed at a driver watches him and tells an
// office what it saw. This one takes his own figures, adds them up, and tells him the one thing
// that will stop him first — then forgets to send it anywhere, because there is nowhere to send
// it to. Nothing in this file touches a network, a record or a server.
//
// The limits are the ones on the licence, printed beside the figure rather than applied behind
// his back, because a number a man cannot see the rule for is a number he cannot argue with.
export const LIMITS = {
  today: { minutes: 9 * 60, name: 'today', rule: '9 hours driving today — 10 twice a week' },
  week: { minutes: 56 * 60, name: 'this week', rule: '56 hours driving in the week' },
  fortnight: { minutes: 90 * 60, name: 'this fortnight', rule: '90 hours driving in the fortnight' },
};

const toMinutes = (hours) => Math.round((Number(hours) || 0) * 60);

// A figure a man can read across a cab: 2h 15m, not 135.
export const asClock = (minutes) => {
  const total = Math.abs(Math.round(minutes));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (!h && !m) return 'none';
  return `${h ? `${h}h` : ''}${m ? ` ${m}m` : ''}`.trim();
};

export const drivingLines = (readings = {}) => {
  const used = {
    today: toMinutes(readings.today_h),
    week: toMinutes(readings.week_h),
    fortnight: toMinutes(readings.fortnight_h),
  };
  return Object.entries(LIMITS).map(([key, limit]) => {
    const left = limit.minutes - used[key];
    return {
      key,
      name: limit.name,
      rule: limit.rule,
      used: used[key],
      limit: limit.minutes,
      left,
      over: left < 0,
      // Ninety minutes is the point at which a man needs to know before he takes the next
      // collection, not after. Not a legal threshold — a useful one.
      tight: left >= 0 && left <= 90,
    };
  });
};

// The one that stops him first is whichever has the least room, and that is the whole point of
// showing three figures instead of one.
export const tightest = (lines = []) =>
  lines.reduce((worst, line) => (line.left < worst.left ? line : worst), lines[0]);

export const daysUntil = (date) => {
  if (!date) return null;
  const then = new Date(`${date}T00:00:00`);
  if (Number.isNaN(then.getTime())) return null;
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((then - midnight) / 86400000);
};

export const wagonNext = (readings = {}) => {
  const items = [
    { key: 'inspection', name: 'safety inspection', date: readings.inspection_on },
    { key: 'mot', name: 'MOT', date: readings.mot_on },
  ]
    .map((item) => ({ ...item, days: daysUntil(item.date) }))
    .filter((item) => item.days !== null);
  if (!items.length) return null;
  return items.sort((a, b) => a.days - b.days)[0];
};

// ── THE JOBS THE WAGON'S DATE PUTS AT RISK ───────────────────────────────────
// The intelligent bit, and it is only ever a reading of two dates the man wrote himself: jobs
// taken on for the day the wagon is due, or after it. The book does not guess that the wagon
// will be off the road — it points at the work that would be caught if it were.
export const jobsOnOrAfter = (jobs = [], date) => {
  if (!date) return [];
  return jobs.filter((job) => job.date_accepted && job.date_accepted >= date);
};

// ── WHAT IS BEHIND ON PAPER ─────────────────────────────────────────────────
// The inversion, said in one line: the lamp is on the paperwork, not the man. Two counts, both
// of them things he already ticked, and neither of them about him.
export const paperBehind = (jobs = []) => ({
  owedPod: jobs.filter((job) => !job.pod_returned).length,
  unpaid: jobs.filter((job) => job.invoice_sent && !job.invoice_paid).length,
});