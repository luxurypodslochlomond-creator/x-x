import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { jobStage } from '@/components/roadrunner/jobs/jobTraffic';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function FleetJobs({ recordId, kind }) {
  const { t } = useRoadrunnerLanguage();
  const [limit, setLimit] = useState(10);
  const rows = book.RoadrunnerJob.filter({ [kind === 'driver' ? 'driver_id' : 'vehicle_id']: recordId });
  return (
    <section className="rr-linked-jobs">
      <h2>{t('Linked jobs')}</h2>
      {rows.length ? <ul>{rows.slice(0, limit).map((job) => (
        <li key={job.id}>
          <Link to={`/roadrunner/jobs?job=${encodeURIComponent(job.id)}`}>
            <strong>{job.job_no} · {job.from} → {job.to}</strong>
            <span>{[job.customer, t(jobStage(job).word)].filter(Boolean).join(' · ')}</span>
          </Link>
        </li>
      ))}</ul> : <p>{t('No jobs explicitly linked to this record yet.')}</p>}
      {rows.length > limit ? <button type="button" onClick={() => setLimit((value) => value + 10)}>{t('Show more jobs')}</button> : null}
    </section>
  );
}