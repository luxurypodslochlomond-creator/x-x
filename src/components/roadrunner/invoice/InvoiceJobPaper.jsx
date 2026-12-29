import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { copyJobPod } from '@/components/roadrunner/invoice/invoiceJobPapers';
import { addPapers } from '@/components/roadrunner/papers';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function InvoiceJobPaper({ job, line, documents, onChange }) {
  const { t } = useRoadrunnerLanguage();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const attached = documents.some((doc) => doc.source_job_id === line.source_job_id && doc.kind === 'POD' && (!job?.pod?.saved_at || doc.source_saved_at === job.pod.saved_at));
  const attach = async () => {
    setBusy(true); setError('');
    try {
      const doc = await copyJobPod(job);
      onChange((current) => ({ ...current, documents: addPapers(current.documents, [doc]).documents }));
    } catch (failure) { setError(failure.message || 'The POD could not be attached. Try again.'); }
    finally { setBusy(false); }
  };
  return <div className="rr-paper-connection">
    <strong>{job?.job_no || line.job_no || t('Linked job')}</strong>
    <span>{t(attached ? 'POD copy attached to this invoice.' : 'A POD on the job is not yet an attachment on this invoice.')}</span>
    {job ? <div className="rr-paper-connection-actions">
      <Link to={`/roadrunner/jobs?job=${encodeURIComponent(job.id)}`}>{t('Open job')} →</Link>
      {!attached ? <button type="button" onClick={attach} disabled={busy}>{t(busy ? 'Attaching…' : 'Attach job POD')}</button> : null}
    </div> : <span role="alert">{t('The source job is not on this device. Check the job link.')}</span>}
    {!attached && job ? <small>{t('Attaching uploads a private copy. No AI is used. Save the invoice afterwards.')}</small> : null}
    {error ? <p role="alert">{t(error)}</p> : null}
  </div>;
}