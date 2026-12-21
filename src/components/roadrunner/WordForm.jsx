import React, { useEffect, useState } from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import {
  clearDraft,
  flushCases,
  isSent,
  keepCase,
  readDraft,
  saveDraft,
} from '@/components/roadrunner/caseOutbox';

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

// ── THE PAGE IN FULL, AND IT CANNOT BE LOST ──────────────────────────────────
// Brian, 21 December: "Jane sends in cases, we miss anything, zero loss bro." So the page is
// written to the phone as it is typed, and handed into the outbox before it is offered to the
// server. If the signal is not there, the case is still there — on the phone, waiting, with the
// reason printed under the button — and it goes by itself the next time the page opens.
//
// The success screen only appears when a record id has actually come back. Anything else would
// be the product telling a man his words are safe when they are not.
export default function WordForm({ onSent }) {
  const { t } = useRoadrunnerLanguage();
  const [form, setForm] = useState(() => ({ ...empty, ...(readDraft() || {}) }));
  const [sending, setSending] = useState(false);
  const [held, setHeld] = useState(null);
  const [error, setError] = useState('');

  // Anything left waiting from an earlier visit goes now, quietly, without being asked.
  useEffect(() => {
    flushCases().catch(() => {});
  }, []);

  const set = (key) => (value) =>
    setForm((current) => {
      const next = { ...current, [key]: value };
      saveDraft(next);
      return next;
    });

  const attempt = async (id) => {
    setSending(true);
    setError('');
    try {
      await flushCases();
    } catch {
      /* the case is still in the outbox; the message below says so */
    }
    setSending(false);
    if (isSent(id)) {
      clearDraft();
      setHeld(null);
      onSent();
      return;
    }
    setHeld(id);
    setError(t('It is kept on this phone — nothing has been lost. It will go by itself the moment there is a signal.'));
  };

  const send = async (event) => {
    event.preventDefault();
    // ── A SECOND PRESS IS A RETRY, NOT A SECOND CASE ──
    // If the page is already in the outbox, pressing again must not write another copy of it:
    // it offers the same case up once more. A duplicate can be deleted; a man's page written
    // out twice and sent twice is just noise in the post.
    if (held) {
      await attempt(held);
      return;
    }
    if (!form.problem.trim()) {
      setError(t('The one thing we need is the thing that costs you most.'));
      return;
    }
    const record = keepCase({ ...form, problem: form.problem.trim() });
    await attempt(record.id);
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
        <span>{sending ? t('sending it…') : held ? t('try it again now') : t('send it in')}</span>
        <span aria-hidden="true">↗</span>
      </button>
      {held ? (
        <button
          type="button"
          className="rrf-word-again"
          onClick={() => { clearDraft(); setHeld(null); setError(''); onSent(); }}
          style={{ marginTop: 10 }}
        >
          {t('it is kept — close this and get on')}
        </button>
      ) : null}
    </form>
  );
}