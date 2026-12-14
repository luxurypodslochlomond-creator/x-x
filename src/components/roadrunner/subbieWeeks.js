import { lineAmount } from './invoiceTotals';

// A haulier's sheet is not one long list. It is cut into weeks, and each week
// carries its own subtotal before the next one starts — because that is how the
// work arrives and how the money gets checked. This puts the jobs into those
// blocks, in the order they were driven.
export const dayOf = (value) => {
  const s = String(value || '').trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return null;
};

const mondayOf = (d) => {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  copy.setDate(copy.getDate() - ((copy.getDay() + 6) % 7));
  return copy;
};

const r2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

export function weeklyBlocks(jobs) {
  const blocks = [];
  const byKey = new Map();

  (jobs || []).forEach((job) => {
    const date = dayOf(job.date);
    const key = date ? mondayOf(date).getTime() : 'undated';
    if (!byKey.has(key)) {
      const block = { key, start: date ? mondayOf(date) : null, jobs: [] };
      byKey.set(key, block);
      blocks.push(block);
    }
    byKey.get(key).jobs.push({ job, date });
  });

  blocks.sort((a, b) => {
    if (!a.start) return 1;
    if (!b.start) return -1;
    return a.start - b.start;
  });

  return blocks.map((block) => {
    const end = block.start
      ? new Date(block.start.getFullYear(), block.start.getMonth(), block.start.getDate() + 6)
      : null;
    const short = (d) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
    return {
      ...block,
      end,
      total: r2(block.jobs.reduce((sum, entry) => sum + lineAmount(entry.job), 0)),
      label: block.start ? `${short(block.start)} — ${short(end)}` : 'undated',
    };
  });
}