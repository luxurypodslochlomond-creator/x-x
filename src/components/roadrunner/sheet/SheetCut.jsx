import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE SHEET, CUT BY WHAT PULLED IT ────────────────────────────────────────
// A man with one motor reads the sheet top to bottom and is right to. A man with six cannot:
// the list is forty dockets long, and the question he actually asks is "what is the Scania
// doing this week", or "what went on the trailer that comes off the road on Thursday".
//
// So the sheet can be cut by the unit that ran the job or the trailer that was on the back,
// and the words on the row are the registrations themselves rather than a filter panel with
// a dropdown in it. One thing on the book means nothing to choose between, and a row of one
// word is clutter, so nothing is drawn at all until there is something worth cutting.
//
// Only the reading of the sheet is ever cut. The queue of what has stopped above it stays
// whole, because a filter that can hide a blocked POD is a filter that loses a man his money.
export default function SheetCut({ jobs = [], value = 'all', onChange }) {
  const { t } = useRoadrunnerLanguage();

  // Built from the jobs actually on the sheet, not from the fleet: a wagon with no work on it
  // is a wagon with nothing to show, and a word that opens onto an empty list is a lie.
  const seen = new Map();
  jobs.forEach((job) => {
    const unit = String(job.vehicle_reg || '').trim();
    const trailer = String(job.trailer_reg || '').trim();
    if (unit) seen.set(`unit:${unit}`, unit);
    if (trailer) seen.set(`trailer:${trailer}`, trailer);
  });

  if (seen.size < 2) return null;

  const countOf = (key, reg) =>
    jobs.filter((job) =>
      String((key === 'unit' ? job.vehicle_reg : job.trailer_reg) || '').trim() === reg
    ).length;

  return (
    <div className="rr-sheet-cut">
      <span className="rr-sheet-cut-kicker">{t('what ran it')}</span>
      <button
        type="button"
        className={value === 'all' ? 'rr-sheet-cut-word is-on' : 'rr-sheet-cut-word'}
        onClick={() => onChange('all')}
      >
        {t('all')}
        <span className="rr-sheet-cut-n">{jobs.length}</span>
      </button>
      {[...seen.entries()].map(([key, reg]) => {
        const [kind] = key.split(':');
        return (
          <button
            key={key}
            type="button"
            className={value === key ? 'rr-sheet-cut-word is-on' : 'rr-sheet-cut-word'}
            onClick={() => onChange(key)}
          >
            {reg}
            <span className="rr-sheet-cut-n">{countOf(kind, reg)}</span>
          </button>
        );
      })}
    </div>
  );
}

// The same rule the row draws with, kept beside it so the count on a word and the list under
// it can never disagree about what a cut means.
export const cutJobs = (jobs = [], value = 'all') => {
  if (!value || value === 'all') return jobs;
  const [kind, ...rest] = String(value).split(':');
  const reg = rest.join(':');
  return jobs.filter(
    (job) => String((kind === 'unit' ? job.vehicle_reg : job.trailer_reg) || '').trim() === reg
  );
};