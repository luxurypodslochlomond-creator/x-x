import { papersStopped } from '@/components/roadrunner/jobs/nothingMissed';

// ── WHAT EACH MOTOR IS ACTUALLY DOING ────────────────────────────────────────
// Brian, 29 December: "why does fleet feel like old dashboard and not useful?"
//
// Because it was a register of plates and dates — the thing a man keeps for the ministry,
// not the thing he opens on a Monday. A wagon is only interesting for two reasons: what it
// is carrying, and what is stopping that from being paid. Neither was on the page, and both
// were already on the phone: a job carries its own vehicle_id, and the paper register
// already knows which of those jobs is stopped and where it stopped.
//
// So this is a reading, not a new record. Nothing is stored to make the fleet useful, and
// nothing here can disagree with the sheet — it is the sheet, counted per wagon.
const PAPER = ['nothing', 'bare', 'cleared', 'held'];

export const workByVehicle = (jobs = [], podIds = null) => {
  const byVehicle = new Map();
  for (const item of papersStopped(jobs, podIds)) {
    const id = item.job.vehicle_id;
    if (!id) continue;
    const row = byVehicle.get(id) || { open: 0, papers: 0, owed: 0, chasing: 0 };
    row.open += 1;
    if (PAPER.includes(item.key)) row.papers += 1;
    else if (item.key === 'owed') row.owed += 1;
    else row.chasing += 1;
    byVehicle.set(id, row);
  }
  return byVehicle;
};

// The one thing worth saying about a wagon, worst first: a paper that does not exist costs
// a week, an invoice not raised costs days, and money out with the customer costs nothing
// but patience — so it is said last, and said as patience rather than as a fault.
export const workWords = (row, t) => {
  if (!row) return t('nothing on it');
  if (row.papers) return t('{count} waiting on a paper', { count: row.papers });
  if (row.owed) return t('{count} to invoice', { count: row.owed });
  if (row.chasing) return t('{count} out with the customer', { count: row.chasing });
  return t('nothing on it');
};