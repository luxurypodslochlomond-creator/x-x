import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PAPERS THAT ARE NOT ON A TICKET YET ───────────────────────────────────
// Brian, 29 December: "are the papers connected?" He was asking the right question, and the
// honest answer was no — the drawer counted only the papers clipped to a ticket, so a POD
// taken on the sheet, standing at a gate with one hand, was invisible in the one room built
// to hold papers. A man could take a signature, tick the job, and find the drawer empty.
//
// So the drawer now reads the sheet as well as the book. This is the short list of what is
// waiting: a paper on this phone, and no ticket carrying it. It names the job, the customer
// and the driver, because the three of them are how a paper gets found again three weeks
// later when somebody rings up about it.
//
// Nothing here is sent anywhere and nothing is uploaded: the picture is the phone's own, the
// same as the book is. The row links to the sheet, which is where it gets billed.
export default function PapersWaiting({ invoices = [], reload = 0, onJobs }) {
  const { t } = useRoadrunnerLanguage();
  const [jobs, setJobs] = useState([]);
  const [podIds, setPodIds] = useState(new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    Promise.all([
      book.RoadrunnerJob.list({ sort: '-created_date', limit: 500 }),
      listPodIds().catch(() => new Set()),
    ])
      .then(([rows, ids]) => {
        if (!alive) return;
        const list = Array.isArray(rows) ? rows : rows.items || [];
        setJobs(list);
        setPodIds(ids instanceof Set ? ids : new Set());
        onJobs?.(list);
      })
      .finally(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, [reload]);

  const billed = useMemo(() => {
    const numbers = new Set();
    for (const invoice of invoices) {
      for (const line of invoice.jobs || []) {
        const key = String(line.job_no || '').trim();
        if (key) numbers.add(key);
      }
    }
    return numbers;
  }, [invoices]);

  const waiting = useMemo(
    () =>
      jobs.filter((job) => {
        const hasPaper = podIds.has(job.id) || job.pod_returned;
        if (!hasPaper) return false;
        const key = String(job.job_no || '').trim();
        return !key || !billed.has(key);
      }),
    [jobs, podIds, billed]
  );

  if (!ready || !waiting.length) return null;

  return (
    <div
      style={{
        border: `1px solid ${RR.hair}`,
        borderLeft: `3px solid ${RR.birdEmber}`,
        borderRadius: 3,
        background: 'rgba(255,255,255,0.7)',
        padding: '15px 16px 8px',
        marginBottom: 20,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase', color: RR.ink }}>
          {t('papers waiting to be billed')}
        </div>
        <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 800, color: RR.birdEmber }}>{waiting.length}</div>
      </div>
      <p style={{ margin: '6px 0 10px', fontSize: 12.5, lineHeight: 1.6, color: 'rgba(18,19,15,0.72)', maxWidth: '54ch' }}>
        {t('Taken on the sheet and not yet on a ticket. Nothing here has been sent anywhere: the picture is on this phone, the same as the book is.')}
      </p>

      {waiting.slice(0, 8).map((job) => {
        const hasPicture = podIds.has(job.id);
        return (
          <Link
            key={job.id}
            to={`/roadrunner/jobs?job=${encodeURIComponent(job.id)}`}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 10,
              padding: '7px 0',
              borderTop: `1px solid ${RR.hair}`,
              textDecoration: 'none',
              color: RR.ink,
            }}
          >
            <span style={{ fontFamily: mono, fontSize: 11.5, fontWeight: 800, color: RR.birdEmber, flexShrink: 0, minWidth: 62 }}>
              {job.job_no || '—'}
            </span>
            <span style={{ minWidth: 0, flex: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 600, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {job.customer || t('no customer said')}
              </span>
              <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted }}>
                {job.driver || t('no driver named')} · {hasPicture ? t('picture on this phone') : t('ticked, no picture yet')}
              </span>
            </span>
            <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.muted, flexShrink: 0 }}>
              {t('open')} →
            </span>
          </Link>
        );
      })}

      {waiting.length > 8 ? (
        <Link
          to="/roadrunner/jobs"
          style={{ display: 'inline-block', padding: '9px 0', fontFamily: condensed, fontSize: 11.5, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.ink, textDecoration: 'none' }}
        >
          {t('{n} more on the sheet', { n: waiting.length - 8 })} →
        </Link>
      ) : null}
    </div>
  );
}