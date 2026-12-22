import React, { useEffect, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, field, label } from '@/components/roadrunner/roadrunnerUi';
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

// ── FOUR SCREENS, NOT SEVEN BOXES ────────────────────────────────────────────
// Brian, 22 December: "lots of words... not native app feel." He was right, and the worst of it
// was here: a stack of seven labelled boxes is a form, and a form on a handset is a thing a man
// puts off until he is at a desk he does not have.
//
// So the page is asked the way he would be asked in the yard — one thing at a time, the big one
// first, and the optional ones only once the important thing is down. Nothing has been dropped:
// every field on the old page is still asked for, in the same words. It is just no longer all
// on the screen at once, which is the whole of the difference between a form and an app.
const STEPS = [
  { key: 'problem', title: 'what costs you most' },
  { key: 'vehicle', title: 'what you run' },
  { key: 'fix', title: 'what you would put right' },
  { key: 'you', title: 'you' },
];

function Ask({ label: text, hint, value, onChange, multiline, type = 'text', placeholder }) {
  const Field = multiline ? 'textarea' : 'input';
  return (
    <label style={{ display: 'block' }}>
      <span style={{ ...label, display: 'block', marginBottom: 6 }}>{text}</span>
      <Field
        type={multiline ? undefined : type}
        value={value}
        rows={multiline ? 6 : undefined}
        placeholder={placeholder || hint}
        onChange={(event) => onChange(event.target.value)}
        style={{ ...field, fontSize: 16, padding: '14px 13px', lineHeight: 1.5, resize: multiline ? 'vertical' : undefined }}
      />
    </label>
  );
}

export default function WordForm({ onSent }) {
  const { t } = useRoadrunnerLanguage();
  const [form, setForm] = useState(() => ({ ...empty, ...(readDraft() || {}) }));
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [held, setHeld] = useState(null);
  const [error, setError] = useState('');

  // Anything left waiting from an earlier visit goes now, quietly, without being asked.
  useEffect(() => {
    flushCases().catch(() => {});
  }, []);

  // Every keystroke is written to the phone, so a flat battery does not cost a man his page.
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

  const send = async () => {
    // A second press is a retry, not a second case.
    if (held) {
      await attempt(held);
      return;
    }
    if (!form.problem.trim()) {
      setStep(0);
      setError(t('The one thing we need is the thing that costs you most.'));
      return;
    }
    const record = keepCase({ ...form, problem: form.problem.trim() });
    await attempt(record.id);
  };

  const last = step === STEPS.length - 1;
  const ready = step > 0 || form.problem.trim().length > 0;

  return (
    <div>
      {/* ── WHERE YOU ARE, IN FOUR MARKS ────────────────────────────────────────
          Not a percentage and not a spinner: four dashes that fill as the page is written, so a
          man can see the end of it from the first question. */}
      <div style={{ display: 'flex', gap: 5, marginBottom: 16 }}>
        {STEPS.map((item, i) => (
          <span
            key={item.key}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 2,
              background: i <= step ? RR.birdEmber : 'rgba(18,19,15,0.16)',
            }}
          />
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
        <span style={{ fontFamily: condensed, fontSize: 11, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.muted }}>
          {step + 1} / {STEPS.length}
        </span>
        <h2 style={{ margin: 0, fontFamily: condensed, fontSize: 20, fontWeight: 800, letterSpacing: '0.01em', lineHeight: 1.2, color: RR.ink }}>
          {t(STEPS[step].title)}
        </h2>
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        {step === 0 ? (
          <Ask
            label={t('the thing that costs you most')}
            hint={t('write it how you would say it — at the barrier, in the cab, across the desk')}
            value={form.problem}
            onChange={set('problem')}
            multiline
          />
        ) : null}

        {step === 1 ? (
          <>
            <Ask label={t('what you drive, or what you run')} hint={t('a unit, a rigid, a van — or the yard you run them from')} value={form.trade} onChange={set('trade')} />
            <Ask label={t('how long')} hint={t('eleven years, since I was nineteen')} value={form.years} onChange={set('years')} />
            <Ask label={t('where you run')} hint={t('the towns, the counties, the runs abroad')} value={form.place} onChange={set('place')} />
          </>
        ) : null}

        {step === 2 ? (
          <Ask
            label={t('what you would put right first')}
            hint={t('the one thing, if somebody actually asked you')}
            value={form.first_fix}
            onChange={set('first_fix')}
            multiline
          />
        ) : null}

        {step === 3 ? (
          <>
            <Ask label={t('your name')} hint={t('or leave it blank')} value={form.name} onChange={set('name')} />
            <Ask
              label={t('an email, only if you want an answer')}
              hint={t('nothing else is ever sent to it')}
              value={form.email}
              onChange={set('email')}
              type="email"
            />
          </>
        ) : null}
      </div>

      {error ? <p className="rrf-word-error" role="alert" style={{ marginTop: 14 }}>{error}</p> : null}

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 22 }}>
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            style={{
              fontFamily: condensed,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'rgba(18,19,15,0.55)',
              background: 'transparent',
              border: `1px solid ${RR.hair}`,
              borderRadius: 8,
              padding: '15px 18px',
              cursor: 'pointer',
            }}
          >
            {t('back')}
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => (last ? send() : setStep(step + 1))}
          disabled={sending || (!last && !ready)}
          className="rrf-word-send"
          style={{ flex: 1, opacity: sending || (!last && !ready) ? 0.45 : 1 }}
        >
          <span>{sending ? t('sending it…') : last ? (held ? t('try it again now') : t('send it in')) : t('next')}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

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
    </div>
  );
}