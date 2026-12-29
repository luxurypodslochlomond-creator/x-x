import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RR, statusInk } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, field, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { book } from '@/components/roadrunner/bookStore';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import JobLamps from '@/components/roadrunner/jobs/JobLamps';
import PodCapture from '@/components/roadrunner/PodCapture';
import SendJobOn from '@/components/roadrunner/jobs/SendJobOn';
import { jobStage } from '@/components/roadrunner/jobs/jobTraffic';

// ── ONE JOB, IN SAM'S OWN ORDER ──────────────────────────────────────────────
// The fields are the columns on the page he sent, in the order he wrote them, because a sheet
// a man already knows how to read should not be rearranged to suit a screen. Two things are
// added and both are unavoidable: who the job is for (a job with nobody to invoice is not a
// job), and the day it was accepted as a real date rather than a written one.
const FIELDS = [
  { key: 'customer', label: 'who it is for', hint: 'the customer on the paperwork' },
  // ── THE NAME, WHEN IT IS NOT YOURS ──────────────────────────────────────────
  // Not in this list any more: the hand that drove it is chosen from the drivers already
  // on the book (see below), so a job and a man are joined rather than spelled twice.
  { key: 'from', label: 'from', hint: 'collection' },
  { key: 'to', label: 'to', hint: 'delivery' },
  { key: 'via', label: 'via', hint: 'anywhere in between, or the route' },
  { key: 'special_instructions', label: 'special instructions', hint: 'what the driver has to know', area: true },
  { key: 'custom_requirements', label: 'custom requirements', hint: 'what this customer always wants', area: true },
];

// ── THE THREE A JOB CANNOT EXIST WITHOUT ─────────────────────────────────────
// Everything else on the sheet is real and still saved; it simply waits to be asked for.
const CORE = ['customer', 'from', 'to'];

export default function JobSheetEditor({ draft, onChange, onSave, onBack, onDelete, saving, notice }) {
  const { t } = useRoadrunnerLanguage();
  const stage = jobStage(draft);
  const set = (key, value) => onChange({ ...draft, [key]: value });
  const [more, setMore] = useState(false);
  // ── WHICH WAGON RAN IT ──────────────────────────────────────────────────────
  // The join that makes a five-truck book readable. Until a job names the unit that ran it, every
  // figure on the book is the whole yard's: the money, the papers, the dates. One field turns that
  // into five answers, and it is the same word a man already says in the yard — "that was on the
  // Scania". Read from the book on this phone, so it works with no signal, and left blank on a
  // one-wagon book where it means nothing.
  const [wagons, setWagons] = useState([]);
  // ── AND WHO DROVE IT, FROM THE SAME BOOK ────────────────────────────────────
  // Brian, 29 December: "you sure jobs connected to fleet". The wagon was joined to the job;
  // the man was still typed by hand, which meant two spellings for one driver and a fleet
  // page that could not tell which jobs were his. He is chosen from the drivers already on
  // the book now, and his name is copied onto the job so an old ticket still says who ran it.
  const [drivers, setDrivers] = useState([]);
  useEffect(() => {
    setWagons(book.RoadrunnerVehicle.list({ sort: 'reg' }) || []);
    setDrivers(book.RoadrunnerDriver.list({ sort: 'name' }) || []);
  }, []);

  const chooseDriver = (id) => {
    const man = drivers.find((item) => item.id === id);
    onChange({ ...draft, driver_id: id || '', driver: man ? man.name || '' : '' });
  };

  const chooseWagon = (id) => {
    const wagon = wagons.find((item) => item.id === id);
    // The registration is copied onto the job as well as the id: a wagon renamed or taken off the
    // book in a year must not leave last month's tickets unable to say which motor they were on.
    onChange({ ...draft, vehicle_id: id || '', vehicle_reg: wagon ? wagon.reg || wagon.name || '' : '' });
  };

  const coreFields = FIELDS.filter((item) => CORE.includes(item.key));
  const extraFields = FIELDS.filter((item) => !CORE.includes(item.key));

  const renderField = (item) => (
    <label key={item.key} style={{ display: 'block' }}>
      <span style={{ ...label, display: 'block', marginBottom: 5 }}>{t(item.label)}</span>
      {item.area ? (
        <textarea
          rows={2}
          value={draft[item.key] || ''}
          placeholder={t(item.hint)}
          onChange={(event) => set(item.key, event.target.value)}
          style={{ ...field, resize: 'vertical', minHeight: 54, lineHeight: 1.5 }}
        />
      ) : (
        <input
          type="text"
          value={draft[item.key] || ''}
          placeholder={t(item.hint)}
          onChange={(event) => set(item.key, event.target.value)}
          style={field}
        />
      )}
    </label>
  );

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexWrap: 'wrap',
          paddingBottom: 13,
          borderBottom: `1px solid ${RR.steel}`,
          marginBottom: 18,
        }}
      >
        <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 15, letterSpacing: '0.03em', color: RR.amber }}>
          {draft.job_no || '—'}
        </span>
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.13em', textTransform: 'uppercase', color: statusInk[stage.lamp] }}>
          {t(stage.word)}
        </span>
      </div>

      {notice ? (
        <div style={{ borderLeft: `2px solid ${RR.amber}`, paddingLeft: 11, fontSize: 13, lineHeight: 1.55, marginBottom: 16, color: RR.dim }}>
          {t(notice)}
        </div>
      ) : null}

      <div style={{ display: 'grid', gap: 16 }}>
        {coreFields.map(renderField)}

        {/* ── THE MOTOR THAT RAN IT ────────────────────────────────────────────────
            Kept out of "anything else" on purpose. It is one tap, it is the field that makes the
            whole book readable per unit, and a man with five motors should not have to go looking
            for it behind a plus sign. On a book with no wagons yet it says where they are added
            rather than showing an empty box with nothing in it. */}
        <label style={{ display: 'block' }}>
          <span style={{ ...label, display: 'block', marginBottom: 5 }}>{t('which wagon ran it')}</span>
          <select
            value={draft.vehicle_id || ''}
            onChange={(event) => chooseWagon(event.target.value)}
            style={{ ...field, colorScheme: 'light' }}
          >
            <option value="">{t('not said')}</option>
            {wagons.map((wagon) => (
              <option key={wagon.id} value={wagon.id}>
                {wagon.reg || wagon.name || t('a wagon with no reg')}
              </option>
            ))}
          </select>
          {wagons.length === 0 ? (
            <span style={{ display: 'block', fontSize: 11.5, lineHeight: 1.5, color: RR.faint, marginTop: 5 }}>
              <Link to="/roadrunner/trucks" style={{ color: RR.amber, textDecoration: 'underline' }}>{t('add a wagon in wagons')}</Link>
            </span>
          ) : null}
        </label>

        {/* ── THE HAND THAT DROVE IT ──────────────────────────────────────────────
            Chosen from the drivers on the fleet page, so the job and the man are one
            record instead of two spellings of a name. A name typed before this existed
            still shows, and is kept until another is picked. */}
        <label style={{ display: 'block' }}>
          <span style={{ ...label, display: 'block', marginBottom: 5 }}>{t('who is driving it')}</span>
          <select
            value={draft.driver_id || ''}
            onChange={(event) => chooseDriver(event.target.value)}
            style={{ ...field, colorScheme: 'light' }}
          >
            <option value="">{draft.driver && !draft.driver_id ? draft.driver : t('not said — it is only me')}</option>
            {drivers.map((man) => (
              <option key={man.id} value={man.id}>
                {man.name || t('a driver with no name')}
              </option>
            ))}
          </select>
          {drivers.length === 0 ? (
            <span style={{ display: 'block', fontSize: 11.5, lineHeight: 1.5, color: RR.faint, marginTop: 5 }}>
              <Link to="/roadrunner/trucks" style={{ color: RR.amber, textDecoration: 'underline' }}>{t('add a driver in wagons')}</Link>
            </span>
          ) : null}
        </label>

        {/* ── THE REST WAITS UNTIL IT IS ASKED FOR ────────────────────────────────
            Brian, 20 December: a long form frightens a driver, and he is right. A man at the
            back of a trailer with one hand on the phone does not want seven boxes to write
            down one job. The three a job cannot exist without are on the sheet — who it is
            for, where it comes from, where it goes. Everything else is still saved and still
            there: it has not been taken off the sheet, it has been put down. */}
        <button
          type="button"
          onClick={() => setMore(!more)}
          style={{
            justifySelf: 'start',
            background: 'transparent',
            border: 'none',
            padding: '2px 0',
            cursor: 'pointer',
            fontFamily: condensed,
            fontWeight: 800,
            fontSize: 10.5,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: more ? RR.faint : RR.amber,
          }}
        >
          {more ? `− ${t('hide the rest')}` : `+ ${t('anything else — via, instructions, the date')}`}
        </button>

        {more ? (
          <>
            <label style={{ display: 'block' }}>
              <span style={{ ...label, display: 'block', marginBottom: 5 }}>{t('date accepted')}</span>
              <input
                type="date"
                value={draft.date_accepted || ''}
                onChange={(event) => set('date_accepted', event.target.value)}
                style={{ ...field, colorScheme: 'light' }}
              />
            </label>
            {extraFields.map(renderField)}
          </>
        ) : null}

        {/* ── THE THREE TICKS, AS LAMPS ──
            The same three columns he draws by hand. Tapping one is the whole of the update, so
            the sheet is kept current from the back of a trailer rather than at a desk. */}
        <div>
          <span style={{ ...label, display: 'block', marginBottom: 8 }}>{t('how far along')}</span>
          <JobLamps job={draft} onToggle={(key, value) => set(key, value)} />
        </div>

        {/* ── THE POD, PHOTOGRAPHED WHERE IT IS SIGNED ──
            James's fourth note. One picture at the back of the trailer, kept on the phone, and
            the job's lamp ticks itself because the POD arriving is the tick. Nothing is sent
            anywhere — see podStore.js for what that costs and why it is still the right way
            round for a man's own paperwork. */}
        <PodCapture
          jobId={draft.id}
          pod={draft.pod}
          onCaptured={(pod) => {
            const next = { ...draft, pod, pod_returned: true };
            onChange(next);
            // The picture IS the finished job, so the sheet is written on that tap. A man at
            // the back of a trailer should not have to find a save button with a phone in one
            // hand — he photographs the note and walks away, and the book already knows.
            onSave(next);
          }}
          onCleared={() => onChange({ ...draft, pod: null, pod_returned: false })}
        />
        {/* The picture is worth nothing until the office has it, so the way to hand it over
            sits directly underneath it rather than in a menu three taps away. */}
        <SendJobOn job={draft} />
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginTop: 22 }}>
        <SignButton tone="lit" onClick={() => onSave()} disabled={saving}>
          {saving ? t('saving…') : t('save the job')}
        </SignButton>
        <SignButton tone="quiet" onClick={onBack}>
          {t('back to the sheet')}
        </SignButton>
        {draft.id ? (
          <button
            type="button"
            onClick={onDelete}
            style={{
              marginLeft: 'auto',
              background: 'transparent',
              border: 'none',
              color: RR.faint,
              fontFamily: condensed,
              fontSize: 11,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              padding: '6px 2px',
            }}
          >
            {t('take it off the sheet')}
          </button>
        ) : null}
      </div>
    </div>
  );
}