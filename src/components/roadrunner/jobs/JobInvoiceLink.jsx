import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function JobInvoiceLink({ job }) {
  const { t } = useRoadrunnerLanguage();
  if (!job.id) return null;
  if (job.invoice_conflict) return <div className="rr-work-next" role="alert"><span>{t('More than one invoice refers to this job. Review before creating another.')}</span><Link to="/RoadrunnerArchive">{t('Review invoice links in papers')} →</Link></div>;
  return <div className="rr-work-next">
    <span>{t(job.linked_invoice_id ? 'Invoice status comes from the saved invoice. No second tick needed.' : 'Carry the job into an invoice without retyping the route. Add the delivery date, price and tax details yourself.')}</span>
    <Link to={job.linked_invoice_id ? `/roadrunner/book?invoice=${encodeURIComponent(job.linked_invoice_id)}` : `/roadrunner/book?new=1&sourceJob=${encodeURIComponent(job.id)}`}>
      {job.linked_invoice_id ? `${t('Open invoice')} ${job.linked_invoice_number}` : t('Prepare invoice from this job')} <span aria-hidden="true">→</span>
    </Link>
  </div>;
}