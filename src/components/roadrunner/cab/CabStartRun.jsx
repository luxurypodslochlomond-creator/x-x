import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { book } from '@/components/roadrunner/bookStore';
import { nextJobNumber } from '@/components/roadrunner/jobs/jobTraffic';
import { todayKey } from '@/components/roadrunner/cab/cabRun';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function CabStartRun({ vehicles, join, onCreated }) {
  const { t } = useRoadrunnerLanguage();
  const units = vehicles.filter((vehicle) => vehicle.kind !== 'trailer');
  const [draft, setDraft] = useState({ customer: '', from: '', to: '', vehicle_id: units.find((unit) => unit.reg === join?.vehicle)?.id || '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    if (saving) return;
    if (['customer', 'from', 'to'].some((key) => !draft[key].trim())) return setError(t('Add the customer, collection and delivery.'));
    setSaving(true);
    setError('');
    let record;
    try {
      const vehicle = units.find((unit) => unit.id === draft.vehicle_id);
      record = book.RoadrunnerJob.create({
        ...draft, customer: draft.customer.trim(), from: draft.from.trim(), to: draft.to.trim(),
        job_no: nextJobNumber(book.RoadrunnerJob.list()), date_accepted: todayKey(),
        vehicle_reg: vehicle?.reg || '', driver: join?.driver || '',
        trailer_id: '', trailer_reg: '', pod_returned: false, invoice_sent: false, invoice_paid: false,
      });
    } catch (failure) {
      setError(failure.message || t('That did not save. Try it again.'));
      setSaving(false);
      return;
    }
    onCreated(record);
  };
  return <form onSubmit={submit} className="rr-cab-form">
    {['customer', 'from', 'to'].map((key) => <label key={key}>{t(key === 'customer' ? 'who it is for' : key)}
      <input required value={draft[key]} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} />
    </label>)}
    {units.length > 0 && <label>{t('which wagon ran it')}<select value={draft.vehicle_id} onChange={(event) => setDraft({ ...draft, vehicle_id: event.target.value })}>
      <option value="">{t('not said')}</option>{units.map((unit) => <option key={unit.id} value={unit.id}>{unit.reg || unit.name}</option>)}
    </select></label>}
    {error && <p role="alert" className="rr-cab-error">{error}</p>}
    <button type="submit" className="rr-cab-primary" disabled={saving}>{t(saving ? 'saving…' : 'save and continue')}</button>
    <Link to="/roadrunner/jobs" className="rr-cab-link">{t('all your jobs')}</Link>
  </form>;
}