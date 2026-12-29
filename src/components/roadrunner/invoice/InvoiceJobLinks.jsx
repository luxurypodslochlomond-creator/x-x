import React from 'react';
import InvoiceJobPaper from '@/components/roadrunner/invoice/InvoiceJobPaper';
import InvoiceJobPicker from '@/components/roadrunner/invoice/InvoiceJobPicker';
import { book } from '@/components/roadrunner/bookStore';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function InvoiceJobLinks({ invoice, onChange }) {
  const { t } = useRoadrunnerLanguage();
  const lines = [...new Map((invoice.jobs || []).filter((line) => line.source_job_id).map((line) => [line.source_job_id, line])).values()];
  if (!(invoice.jobs || []).length) return null;
  const savedJobs = book.RoadrunnerJob.list();
  const jobs = new Map(savedJobs.map((job) => [job.id, job]));
  return <section className="rr-paper-links" aria-label={t('Source jobs and PODs')}>
    <h2>{t('Source jobs & PODs')}</h2>
    <InvoiceJobPicker invoice={invoice} jobs={savedJobs} onChange={onChange} />
    {lines.map((line) => <InvoiceJobPaper key={line.source_job_id} line={line} job={jobs.get(line.source_job_id)} documents={invoice.documents || []} onChange={onChange} />)}
  </section>;
}