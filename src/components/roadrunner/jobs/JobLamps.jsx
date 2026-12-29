import React from 'react';
import { jobStage } from '@/components/roadrunner/jobs/jobTraffic';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THREE TICKS, WRITTEN AS TICKS ────────────────────────────────────────────
// POD RETURNED · INVOICE SENT · INVOICE PAID. They used to be drawn as three lenses lit in
// three colours, which is a traffic light on every job in the book — somebody else's verdict
// on a man's own paperwork. A tick is what the sheet has always had, so a tick is what this is
// now: three boxes a thumb can hit, and the state of the job said in one plain sentence.
const FLAGS = [
  { key: 'pod_returned', word: 'POD returned' },
  { key: 'invoice_sent', word: 'Invoice sent' },
  { key: 'invoice_paid', word: 'Payment received' },
];

export default function JobLamps({ job = {}, onToggle }) {
  const { t } = useRoadrunnerLanguage();

  if (!onToggle) return <span className="rr-job-state">{t(jobStage(job).word)}</span>;

  return (
    <div className="rr-job-checks">
      {FLAGS.filter(({ key }) => !job.invoice_link_managed || key === 'pod_returned').map(({ key, word }) => (
        <label className="rr-job-check" key={key}>
          <input
            type="checkbox"
            checked={Boolean(job[key])}
            onChange={(event) => onToggle(key, event.target.checked)}
          />
          <span>{t(word)}</span>
        </label>
      ))}
    </div>
  );
}