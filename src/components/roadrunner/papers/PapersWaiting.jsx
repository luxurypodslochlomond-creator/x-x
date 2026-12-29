import React, { useEffect, useMemo, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { paperConnections } from '@/components/roadrunner/papers/paperConnections';
import PaperConnectionRows from '@/components/roadrunner/papers/PaperConnectionRows';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function PapersWaiting({ invoices = [], reload = 0, onJobs, loading }) {
  const { t } = useRoadrunnerLanguage();
  const [jobs, setJobs] = useState([]);
  const [podIds, setPodIds] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    setReady(false);
    Promise.all([book.RoadrunnerJob.list({ sort: '-created_date' }), listPodIds().catch(() => null)])
      .then(([rows, ids]) => {
        if (!alive) return;
        setJobs(rows); setPodIds(ids); onJobs?.(rows);
      }).finally(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, [reload, onJobs]);
  const issues = useMemo(() => paperConnections(jobs, invoices, podIds), [jobs, invoices, podIds]);
  return <section className="rr-paper-connections" aria-labelledby="rr-paper-connections-title">
    <header><h2 id="rr-paper-connections-title">{t('Paper connections')}</h2>
      {ready && !loading ? <span>{issues.length} {t('to check')}</span> : null}</header>
    <p>{t('Checks saved job links, invoice attachments and your recorded customer checklist without AI. It cannot see another phone or confirm customer receipt.')}</p>
    {!ready || loading ? <p role="status">{t('Checking recorded links…')}</p> : <>
      {podIds === null ? <p role="alert">{t('Local POD storage could not be checked. Do not treat this list as complete.')}</p> : null}
      <PaperConnectionRows issues={issues} />
      {!issues.length ? <p>{t(!jobs.length && !invoices.length ? 'No jobs or invoices saved on this device yet.' : podIds === null ? 'Other recorded links have no flagged gaps. POD availability is still unknown.' : 'No gaps flagged in these recorded links. This does not confirm receipt, legal completeness or payment.')}</p> : null}
    </>}
  </section>;
}