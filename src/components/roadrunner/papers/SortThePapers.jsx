import React, { useEffect, useMemo, useState } from 'react';
import { book } from '@/components/roadrunner/bookStore';
import { listPodIds } from '@/components/roadrunner/podStore';
import { copyJobPod } from '@/components/roadrunner/invoice/invoiceJobPapers';
import { invoiceByJob } from '@/components/roadrunner/sheet/whatsBlocking';
import { addPapers } from '@/components/roadrunner/papers';
import { keepVersion } from '@/components/roadrunner/bookVersions';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── SORT THE PAPERS ─────────────────────────────────────────────────────────
// Brian, 29 December: "are you sure any documentation cant be sorted by you on the spot so
// no errors… lord kelvin or claude shannon style".
//
// Kelvin's rule was that you cannot improve what you have not measured, and Shannon's was
// that a message carries nothing unless it can be told apart from the noise. A delivery note
// with no load number on it is noise to an accounts department: it is a photograph of a
// signature, and nobody can say which load it proves. So the book does the one thing it is
// entitled to do — it matches each paper to the load whose number the paper itself carries,
// files it on the ticket that bills that load, and says exactly how many it moved and how
// many it could not.
//
// What it will not do, and never will: read the document, decide a signature is genuine,
// invent a missing number, or promise that a border will accept a page. Those are the errors
// it cannot prevent, and a book that pretended otherwise would be the one error worth
// avoiding. Filing is filing. It is not proof.
//
// Every ticket keeps a version before its papers change, because a document appearing on an
// invoice is a change to a ledger of evidence.
const alreadyFiled = (invoice, job) => (invoice?.documents || []).some((doc) =>
  doc.source_job_id === job.id || (job.job_no && doc.job_no === job.job_no && doc.kind === 'POD'));

export default function SortThePapers({ invoices = [], onFiled }) {
  const { t } = useRoadrunnerLanguage();
  const [jobs, setJobs] = useState([]);
  const [podIds, setPodIds] = useState(null);
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const page = await book.RoadrunnerJob.list({ sort: '-created_date' });
      const rows = Array.isArray(page) ? page : page.items || [];
      const ids = await listPodIds().catch(() => null);
      if (alive) { setJobs(rows); setPodIds(ids); }
    })();
    return () => { alive = false; };
  }, []);

  // ── THE MEASUREMENT, BEFORE ANYTHING MOVES ────────────────────────────────
  // Counted first and shown on the button, so a man knows what a tap will do before he
  // gives it. Nothing is filed that is not counted here.
  const plan = useMemo(() => {
    const carried = invoiceByJob(invoices, jobs);
    const ready = [];
    let on = 0;
    let noTicket = 0;
    if (!podIds) return { ready, on, noTicket, unreadable: true };
    for (const job of jobs) {
      if (job.invoice_paid) continue;
      if (!podIds.has(job.id)) continue;
      const invoice = carried.get(job.id);
      if (!invoice) { noTicket += 1; continue; }
      if (alreadyFiled(invoice, job)) { on += 1; continue; }
      ready.push({ job, invoice });
    }
    return { ready, on, noTicket, unreadable: false };
  }, [invoices, jobs, podIds]);

  const sort = async () => {
    setBusy(true);
    setReport(null);
    let filed = 0;
    const failed = [];
    for (const { job, invoice } of plan.ready) {
      try {
        const paper = await copyJobPod(job);
        // Read the ticket again: a version is kept of what is actually there, not of what
        // this list believed was there when it was drawn.
        const fresh = book.RoadrunnerInvoice.get(invoice.id) || invoice;
        const { documents } = addPapers(fresh.documents, [paper]);
        await keepVersion(fresh);
        await book.RoadrunnerInvoice.update(fresh.id, { documents });
        filed += 1;
      } catch (error) {
        failed.push(`${job.job_no || job.id}: ${error.message}`);
      }
    }
    setReport({ filed, failed });
    setBusy(false);
    onFiled?.();
  };

  if (plan.unreadable || (!plan.ready.length && !plan.on && !plan.noTicket)) return null;

  return (
    <section style={{ marginTop: 18, border: `1px solid ${RR.steel}`, borderLeft: `3px solid ${RR.amber}`, background: RR.panel, padding: '13px 14px 15px' }}>
      <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amberDim }}>
        {t('sort the papers')}
      </div>

      <div style={{ fontFamily: condensed, fontSize: 17, lineHeight: 1.3, color: RR.bone, marginTop: 7, maxWidth: '42ch' }}>
        {t('Each photograph on this phone filed on the ticket that bills its load, matched by the job number the paper carries.')}
      </div>

      <div style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: '0.06em', color: RR.dim, marginTop: 9 }}>
        {t('{ready} to file · {on} already on · {noTicket} with no ticket yet', { ready: plan.ready.length, on: plan.on, noTicket: plan.noTicket })}
      </div>

      {plan.ready.length ? (
        <div style={{ marginTop: 11 }}>
          <button
            type="button"
            onClick={sort}
            disabled={busy}
            style={{
              fontFamily: condensed,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              padding: '10px 16px',
              minHeight: 44,
              border: `1px solid ${RR.amber}`,
              background: busy ? 'transparent' : RR.amber,
              color: busy ? RR.amber : RR.ink,
              cursor: busy ? 'default' : 'pointer',
            }}
          >
            {busy ? t('filing…') : t('file {ready} papers', { ready: plan.ready.length })}
          </button>
        </div>
      ) : null}

      {report ? (
        <div style={{ marginTop: 11, fontFamily: mono, fontSize: 10.5, letterSpacing: '0.06em', color: report.failed.length ? 'rgb(var(--rr-ui-stop))' : RR.dim }}>
          {t('{filed} filed', { filed: report.filed })}
          {report.failed.length ? ` · ${t('{count} could not be filed', { count: report.failed.length })}` : ''}
          {report.failed.map((line) => <div key={line} style={{ marginTop: 4 }}>{line}</div>)}
        </div>
      ) : null}

      <p style={{ margin: '10px 0 0', fontSize: 12.5, lineHeight: 1.6, color: RR.faint, maxWidth: '52ch' }}>
        {t('Filing is not proof. The book matches a paper to the load it names and keeps a version of every ticket it changes — it cannot tell you a signature is genuine, or that a border will accept the page.')}
      </p>
    </section>
  );
}