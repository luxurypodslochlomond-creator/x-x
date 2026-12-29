import React, { useState } from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { papersStopped, STOP_WORDS } from '@/components/roadrunner/jobs/nothingMissed';

// ── WHERE THE MONEY HAS STOPPED ───────────────────────────────────────────────
// The same reading it has always been — a paper that exists and has not moved, a tick
// with nothing behind it, an invoice nobody has raised — with no card, no border and
// no header block around it. A rule in the colour of the stop, the job, the sentence,
// and how long. The oldest first, because the oldest has cost the most.
//
// The colours are the paper's own inks: the record's red for a paper that does not
// exist, a dark ochre for one that exists and has not moved, and quiet ink for money
// out and waiting, which is not a fault at all.
const INK = {
  nothing: 'rgb(var(--record-red))',
  bare: 'rgb(var(--record-red))',
  held: '#8C5A1E',
  owed: '#8C5A1E',
  chasing: 'rgb(var(--record-ink) / .3)',
};

const SHOWN = 4;

export default function SheetStopped({ jobs = [], podIds, onOpen }) {
  const { t } = useRoadrunnerLanguage();
  const [all, setAll] = useState(false);
  const stopped = papersStopped(jobs, podIds);

  if (jobs.length === 0) return null;

  const shown = all ? stopped : stopped.slice(0, SHOWN);

  return (
    <div className="rr-stopped">
      <div className="rr-stopped-head">
        <span>{t('nothing missed')}</span>
        <span style={stopped.length ? { color: INK[stopped[0].key] } : undefined}>
          {stopped.length ? t('{count} stopped', { count: stopped.length }) : t('all clear')}
        </span>
      </div>

      {stopped.length === 0 ? (
        <div className="rr-stopped-row" style={{ gridTemplateColumns: '3px minmax(0, 1fr)', cursor: 'default' }}>
          <span className="rr-stopped-bar" style={{ background: 'rgb(var(--record-botanical))' }} />
          <span className="rr-stopped-word">{t('every paper on the sheet is where it should be.')}</span>
        </div>
      ) : (
        <>
          {shown.map(({ job, key, days }) => (
            <button
              key={job.id}
              type="button"
              className="rr-stopped-row"
              onClick={() => onOpen(job)}
              style={{ color: INK[key] }}
            >
              <span className="rr-stopped-bar" aria-hidden="true" />
              <span style={{ minWidth: 0 }}>
                <span className="rr-stopped-job">
                  {job.job_no || t('a job with no number')}
                  {job.customer ? ` · ${job.customer}` : ''}
                  {job.vehicle_reg ? ` · ${job.vehicle_reg}` : ''}
                </span>
                <span className="rr-stopped-word">{t(STOP_WORDS[key])}</span>
              </span>
              <span className="rr-stopped-days">
                {days === null ? '' : days > 0 ? `${days}d` : t('today')}
              </span>
            </button>
          ))}

          {stopped.length > SHOWN ? (
            <button type="button" className="rr-stopped-more" onClick={() => setAll((value) => !value)}>
              {all ? t('just the oldest four') : t('all {count}', { count: stopped.length })}
            </button>
          ) : null}
        </>
      )}
    </div>
  );
}