import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const key = (value) => String(value || '').trim().toLowerCase();
export default function InvoiceJobPicker({ invoice, jobs, onChange }) {
  const { t } = useRoadrunnerLanguage();
  const choose = (index, id) => {
    const source = jobs.find((job) => job.id === id);
    onChange((current) => ({ ...current, jobs: current.jobs.map((line, i) => i === index ? { ...line, source_job_id: id, job_link_mode: id ? 'linked' : 'unlinked', job_no: line.job_no || source?.job_no || '', description: line.description || (source ? `${source.from || ''} → ${source.to || ''}` : '') } : line) }));
  };
  return <div className="rr-job-link-pickers">
    {(invoice.jobs || []).map((line, index) => {
      const options = jobs.filter((job) => job.id === line.source_job_id || (key(invoice.customer_name) && key(job.customer) === key(invoice.customer_name)));
      return <label key={index}>
        <span>{t('Source job for line')} {index + 1}{line.job_no ? ` · ${line.job_no}` : ''}</span>
        <select value={line.source_job_id || ''} onChange={(event) => choose(index, event.target.value)}>
          <option value="">{t(line.job_link_mode === 'unlinked' ? 'External work / not linked' : 'Choose a saved job, or leave external work unlinked')}</option>
          {line.source_job_id && !jobs.some((job) => job.id === line.source_job_id) ? <option value={line.source_job_id} disabled>{t('Source job unavailable on this device')}</option> : null}
          {options.map((job) => <option key={job.id} value={job.id}>{[job.job_no, `${job.from || ''} → ${job.to || ''}`].filter(Boolean).join(' · ')}</option>)}
        </select>
      </label>;
    })}
    <small>{t('Choose the actual saved job. A matching filename is not evidence. Changing a link does not move or delete attached files.')}</small>
  </div>;
}