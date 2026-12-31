import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { book, bookJobs } from '@/components/roadrunner/bookStore';
import { nextJobNumber } from '@/components/roadrunner/jobs/jobTraffic';
import { todayKey } from '@/components/roadrunner/cab/cabRun';
import { rememberedRuns } from '@/components/roadrunner/jobs/rememberedRuns';
import { readTheRun, saidBack } from '@/components/roadrunner/cab/readTheRun';
import SayIt from '@/components/roadrunner/say/SayIt';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── A RUN IS SAID ONCE, NOT FILLED IN THREE TIMES ────────────────────────────
// This was three bare boxes — who it is for, from, to — and a man at the back of a trailer
// typing the same collection he typed on Tuesday. Brian, 31 December: it feels linear, it
// does not feel like us. The boxes were not the problem. The problem was that the book
// knew the answers and asked anyway.
//
// So it asks one question now, in the words the job is actually spoken in, and reads the
// answer against the places, customers and plates already on the sheet. What it read is
// shown back as one line before anything is saved. What it could not read is the only thing
// he is ever asked to type. The three boxes are still there, one tap away, for the run that
// does not fit the sentence — nothing has been taken off him, it has been taken off the
// common case.
export default function CabStartRun({ vehicles, join, onCreated }) {
  const { t } = useRoadrunnerLanguage();
  const units = vehicles.filter((vehicle) => vehicle.kind !== 'trailer');

  // What the sheet already knows: the runs written on it, and the places and customers they
  // went between. Read once when the sheet opens, because this is the book talking to itself.
  const past = useMemo(() => rememberedRuns(bookJobs.list({ sort: '-created_date', limit: 80 })), []);
  const places = useMemo(() => [...new Set(past.flatMap((run) => [run.from, run.to]).filter(Boolean))], [past]);
  const customers = useMemo(() => [...new Set(past.map((run) => run.customer).filter(Boolean))], [past]);

  const [said, setSaid] = useState('');
  // Only what he typed himself. Anything he corrects lives here and always wins over the
  // reading, so the book never quietly puts back what he has just changed.
  const [edits, setEdits] = useState({});
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const read = useMemo(() => readTheRun(said, { places, customers, units }), [said, places, customers, units]);
  const value = (key) => (edits[key] !== undefined ? edits[key] : read[key] || '');
  const vehicleId = edits.vehicle_id !== undefined
    ? edits.vehicle_id
    : read.vehicle_id || units.find((unit) => unit.reg === join?.vehicle)?.id || '';

  const saidBackLine = saidBack({ from: value('from'), to: value('to'), customer: value('customer'), reg: read.reg });

  // A run he has done before is not retyped: the chip writes the sentence, and the sentence
  // is read like any other. One path in, so there is nothing that can disagree with itself.
  const recall = (run) => {
    setEdits({});
    setError('');
    setSaid(`${run.from} to ${run.to}${run.customer ? ` for ${run.customer}` : ''}${run.vehicle_reg ? `, ${run.vehicle_reg}` : ''}`);
  };

  const submit = (event) => {
    event.preventDefault();
    if (saving) return;
    const draft = { customer: value('customer').trim(), from: value('from').trim(), to: value('to').trim() };
    if (['customer', 'from', 'to'].some((key) => !draft[key])) return setError(t('Add the customer, collection and delivery.'));
    setSaving(true);
    setError('');
    let record;
    try {
      const vehicle = units.find((unit) => unit.id === vehicleId);
      record = book.RoadrunnerJob.create({
        ...draft,
        vehicle_id: vehicleId,
        job_no: nextJobNumber(book.RoadrunnerJob.list()),
        date_accepted: todayKey(),
        vehicle_reg: vehicle?.reg || read.reg || '',
        driver: join?.driver || '',
        trailer_id: '', trailer_reg: '', pod_returned: false, invoice_sent: false, invoice_paid: false,
      });
    } catch (failure) {
      setError(failure.message || t('That did not save. Try it again.'));
      setSaving(false);
      return;
    }
    onCreated(record);
  };

  const field = (key, wording) => (
    <label key={key}>{t(wording)}
      <input
        value={value(key)}
        onChange={(event) => setEdits({ ...edits, [key]: event.target.value })}
        autoComplete="off"
        inputMode="text"
      />
    </label>
  );

  return <form onSubmit={submit} className="rr-cab-form">
    <label>{t('say the run')}
      <input
        value={said}
        onChange={(event) => { setSaid(event.target.value); setError(''); }}
        placeholder={t('scrabster to heathrow for norsea, sv70 abc')}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        style={{ fontSize: 16 }}
      />
    </label>

    {/* A man at the back of a trailer has one hand. The same button the paper sheets use, on
        the cab's own ink, and what it hears goes through the same reading as a typed run —
        so a spoken run and a typed run cannot end up meaning two different things. */}
    <SayIt
      tone="cab"
      read={(sentence) => sentence}
      example="scrabster to heathrow for norsea"
      onHear={(sentence) => { setEdits({}); setError(''); setSaid(sentence); }}
    />

    {saidBackLine ? (
      <div style={{ borderLeft: '2px solid rgb(var(--rr-ui-accent))', paddingLeft: 9 }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgb(var(--rr-ui-label))', marginBottom: 4 }}>
          {t('read off what you said')}
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.45 }}>{saidBackLine}</div>
      </div>
    ) : null}

    {read.missing.length && !showAll ? (
      <p style={{ margin: 0, fontFamily: 'ui-monospace, monospace', fontSize: 9.5, letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1.7, color: 'rgb(var(--rr-ui-warning))' }}>
        {t('still needed: {what}', { what: read.missing.map((key) => t(key === 'customer' ? 'who it is for' : key)).join(' · ') })}
      </p>
    ) : null}

    {/* The only boxes he is ever shown are the ones the book could not read — or all three,
        if he asks for them. Nothing is hidden; the common case is simply already answered. */}
    {read.missing.map((key) => field(key, key === 'customer' ? 'who it is for' : key))}
    {showAll ? ['customer', 'from', 'to'].filter((key) => !read.missing.includes(key)).map((key) => field(key, key === 'customer' ? 'who it is for' : key)) : null}

    {units.length > 0 && <label>{t('which wagon ran it')}<select value={vehicleId} onChange={(event) => setEdits({ ...edits, vehicle_id: event.target.value })}>
      <option value="">{t('not said')}</option>{units.map((unit) => <option key={unit.id} value={unit.id}>{unit.reg || unit.name}</option>)}
    </select></label>}

    {error && <p role="alert" className="rr-cab-error">{error}</p>}
    <button type="submit" className="rr-cab-primary" disabled={saving}>{t(saving ? 'saving…' : 'save and continue')}</button>

    {past.length ? (
      <div>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgb(var(--rr-ui-label))', marginBottom: 6 }}>
          {t('runs you have done')}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {past.slice(0, 3).map((run) => (
            <button key={run.key} type="button" onClick={() => recall(run)} className="rr-cab-option" style={{ minHeight: 44 }}>
              {run.from} → {run.to}{run.customer ? ` · ${run.customer}` : ''}
            </button>
          ))}
        </div>
      </div>
    ) : null}

    <button type="button" onClick={() => setShowAll(!showAll)} className="rr-cab-link" style={{ background: 'none', border: 0, padding: 0, textAlign: 'left' }}>
      {t(showAll ? 'just what you said' : 'put it another way')}
    </button>
    <Link to="/roadrunner/jobs" className="rr-cab-link">{t('all your jobs')}</Link>
  </form>;
}