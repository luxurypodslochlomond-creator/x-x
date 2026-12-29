import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { STOP_WORDS } from '@/components/roadrunner/jobs/nothingMissed';
import { dayWords } from '@/components/roadrunner/trucks/vehicleLamps';
import { BLOCK_HEAD, blockedJobs, licenceSoon } from '@/components/roadrunner/sheet/whatsBlocking';

// ── THE QUEUE ─────────────────────────────────────────────────────────────────
// One reading of the whole phone, in the order the money is being lost.
//
// It replaces two blocks that said the same thing twice: three figures in a row, and then a
// list of the stopped papers underneath. A count is a dashboard; a count followed by the names
// is a dashboard with an appendix. This is the names, grouped by what is actually wrong, worst
// first — so the traffic light survives as the order rather than as three boxes.
//
// Every line carries its chain: the job, who it was for, the wagon that ran it, the hand that
// drove it, how long it has been stuck, and the ticket that bills it if one has been raised.
// That is the connection he asked for, and it is all read off records already on this phone.
const INK = {
  nothing: 'rgb(var(--record-red))',
  bare: 'rgb(var(--record-red))',
  held: '#8C5A1E',
  owed: '#8C5A1E',
  chasing: 'rgb(var(--record-ink) / .3)',
};

export default function SheetBlock({ jobs = [], podIds = null, invoices = [], vehicles = [], drivers = [], onOpen }) {
  const { t } = useRoadrunnerLanguage();
  const groups = blockedJobs({ jobs, podIds, invoices });
  const soon = licenceSoon({ vehicles, drivers });
  const stopped = groups.reduce((total, group) => total + group.rows.length, 0);

  // Nothing on the sheet and nothing due on the motor: the register has no opinion, and a
  // register that says "all clear" about an empty book is telling a man something it cannot know.
  if (!jobs.length && !soon.length) return null;

  return (
    <section className="rr-queue">
      <div className="rr-queue-head">
        <span>{t('nothing missed')}</span>
        <span style={stopped ? { color: INK[groups[0].key] } : undefined}>
          {stopped ? t('{count} stopped', { count: stopped }) : t('all clear')}
        </span>
      </div>

      {stopped === 0 ? (
        <div className="rr-queue-clear">
          <span className="rr-queue-bar" style={{ background: 'rgb(var(--record-botanical))' }} aria-hidden="true" />
          <span>{t('every paper on the sheet is where it should be.')}</span>
        </div>
      ) : null}

      {groups.map((group) => (
        <div className="rr-queue-group" key={group.key}>
          <div className="rr-queue-group-head">
            <span style={{ color: INK[group.key] }}>{t(BLOCK_HEAD[group.key])}</span>
            <span>{group.rows.length}</span>
          </div>

          {group.rows.map(({ job, key, days, invoice, words }) => (
            <button key={job.id} type="button" className="rr-queue-row" onClick={() => onOpen(job)}>
              <span className="rr-queue-bar" style={{ color: INK[key] }} aria-hidden="true" />
              <span style={{ minWidth: 0 }}>
                <span className="rr-stopped-job">
                  {job.job_no || t('a job with no number')}
                  {job.customer ? ` · ${job.customer}` : ''}
                </span>
                <span className="rr-stopped-word">{t(words || STOP_WORDS[key])}</span>
                {job.vehicle_reg || job.trailer_reg || job.driver ? (
                  <span className="rr-queue-chain">
                    {[job.vehicle_reg, job.trailer_reg, job.driver].filter(Boolean).join(' · ')}
                  </span>
                ) : null}
                {invoice ? (
                  <span className="rr-queue-invoice">{t('on {number}', { number: invoice.invoice_number })}</span>
                ) : null}
              </span>
              <span className="rr-stopped-days">{days === null ? '' : days > 0 ? `${days}d` : t('today')}</span>
            </button>
          ))}
        </div>
      ))}

      {soon.length ? (
        <div className="rr-queue-group">
          <div className="rr-queue-group-head">
            <span style={{ color: '#8C5A1E' }}>{t('the dates that stop you')}</span>
            <span>{soon.length}</span>
          </div>

          {soon.map((row) => (
            <Link key={row.id} to={row.to} className="rr-queue-row" style={{ color: 'inherit', textDecoration: 'none' }}>
              <span
                className="rr-queue-bar"
                style={{ background: row.days <= 14 ? 'rgb(var(--record-red))' : '#8C5A1E' }}
                aria-hidden="true"
              />
              <span style={{ minWidth: 0 }}>
                <span className="rr-stopped-job">{row.name}</span>
                <span className="rr-stopped-word">{row.line.label || row.line.name}</span>
              </span>
              <span className="rr-stopped-days">{dayWords(row.days)}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </section>
  );
}