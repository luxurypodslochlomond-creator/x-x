import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { dayOf, jobStage } from '@/components/roadrunner/jobs/jobTraffic';

// ── THE FILLING RULE ──────────────────────────────────────────────────────────
// How far the money has got, drawn rather than chipped. Nothing outstanding, a third
// when the POD is in, two thirds when the invoice is out, the whole way when it is
// paid. Read off the same three ticks the sheet has always kept, so the rule can never
// disagree with the list underneath it.
const FILL = { running: 0, pod: 34, invoiced: 67, paid: 100 };

export default function SheetDocket({ job, onOpen, invoice }) {
  const { t } = useRoadrunnerLanguage();
  const stage = jobStage(job);

  return (
    <button
      type="button"
      className={`rr-docket${stage.lamp === 'red' ? ' is-stop' : ''}${stage.key === 'paid' ? ' is-paid' : ''}`}
      onClick={() => onOpen(job)}
    >
      <span className="rr-docket-top">
        <span className="rr-docket-no">{job.job_no}</span>
        <span>{dayOf(job.date_accepted)}</span>
        {job.vehicle_reg ? <span>{job.vehicle_reg}</span> : null}
        {job.customer ? <span className="rr-docket-who">{job.customer}</span> : null}
      </span>

      <span className="rr-docket-route">
        {job.from || '—'} <em aria-hidden="true">→</em> {job.to || '—'}
      </span>

      {job.driver || job.via ? (
        <span className="rr-docket-meta">
          {job.driver ? <span>{job.driver}</span> : null}
          {job.driver && job.via ? ' · ' : null}
          {job.via ? `${t('via')} ${job.via}` : null}
        </span>
      ) : null}

      <span className="rr-docket-track" aria-hidden="true">
        <span className="rr-docket-fill" style={{ width: `${FILL[stage.key] ?? 0}%` }} />
      </span>
      <span className="rr-docket-state">{t(stage.word)}</span>
      {/* The ticket that bills this job, where one has been raised. The job knows which
          invoice it went out on, so nobody has to go looking through the book for it. */}
      {invoice ? (
        <span className="rr-docket-invoice">{t('on {number}', { number: invoice.invoice_number })}</span>
      ) : null}
    </button>
  );
}