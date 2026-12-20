import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const empty = { name: '', trade: '', years: '', place: '', problem: '', first_fix: '', email: '' };

function Line({ label, hint, value, onChange, multiline }) {
  const Field = multiline ? 'textarea' : 'input';
  return (
    <label className="rrf-word-field">
      <span>{label}</span>
      {hint ? <em>{hint}</em> : null}
      <Field value={value} onChange={(e) => onChange(e.target.value)} rows={multiline ? 7 : undefined} />
    </label>
  );
}

export default function WordForm({ onSent }) {
  const { t } = useRoadrunnerLanguage();
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const send = async (event) => {
    event.preventDefault();
    if (!form.problem.trim()) {
      setError(t('The one thing we need is the thing that costs you most.'));
      return;
    }
    setSending(true);
    setError('');
    try {
      await base44.entities.RoadrunnerWord.create({ ...form, problem: form.problem.trim() });
      onSent();
    } catch {
      setError(t('That did not go through. Try it once more.'));
      setSending(false);
    }
  };

  return (
    <form className="rrf-word-form" onSubmit={send}>
      <Line label={t('Your name')} hint={t('or leave it blank')} value={form.name} onChange={set('name')} />
      <Line label={t('What you drive, or what you run')} hint={t('a unit, a rigid, a van — or the yard you run them from, and what you carry')} value={form.trade} onChange={set('trade')} />
      <Line label={t('How long')} hint={t('years on the road, or years running it')} value={form.years} onChange={set('years')} />
      <Line label={t('Where you run')} hint={t('the towns, the counties, the runs abroad')} value={form.place} onChange={set('place')} />
      <Line label={t('The thing that costs you most')} hint={t('write it how you would say it — in the cab, or across the desk')} value={form.problem} onChange={set('problem')} multiline />
      <Line label={t('What you would put right first')} value={form.first_fix} onChange={set('first_fix')} />
      <Line label={t('An email, only if you want an answer')} hint={t('nothing else is ever sent to it')} value={form.email} onChange={set('email')} />
      {error ? <p className="rrf-word-error" role="alert">{error}</p> : null}
      <button type="submit" className="rrf-word-send" disabled={sending}>
        <span>{sending ? t('sending it…') : t('send it in')}</span>
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}