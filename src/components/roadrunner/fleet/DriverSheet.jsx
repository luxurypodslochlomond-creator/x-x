import React, { useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import SayIt from '@/components/roadrunner/say/SayIt';
import { dayWords, lampFor, unitsDrivenBy } from '@/components/roadrunner/trucks/vehicleLamps';
import { UnitMark } from '@/components/roadrunner/RoadrunnerMarks';

// ── ONE MAN'S OWN PAGE ───────────────────────────────────────────────────────
// What a haulier actually needs about a driver, and nothing else: a name, a number to ring
// him on, and the dates that are his — his licence, his CPC, his medical, his card. Those
// four are the ones that stop him earning, and they are the reason a driver is on the book at
// all rather than in a phone's contacts.
//
// No intervals, no guesses, exactly as with a wagon: he types the date and the book counts the
// days. No email, no address, no date of birth, no personnel record — this is a book of dates,
// not a filing cabinet of people, and the page says so by not asking.
const FIELD = {
  width: '100%',
  minHeight: 44,
  padding: '9px 11px',
  background: 'rgba(255,255,255,0.8)',
  border: `1px solid ${RR.hair}`,
  borderRadius: 2,
  color: RR.ink,
  fontSize: 14,
  fontFamily: 'inherit',
  outline: 'none',
  boxSizing: 'border-box',
};

const NAMES = ['driving licence', 'driver CPC', 'medical', 'tacho card'];

export default function DriverSheet({ driver, vehicles = [], onSave, onBack, onDelete }) {
  const { t } = useRoadrunnerLanguage();
  // Which wagons name him. Read back from the motors, never typed twice — the pairing lives on
  // the unit, so this is a mirror and not a second place to keep it.
  const mine = unitsDrivenBy(driver, vehicles);
  const [name, setName] = useState(driver.name || '');
  const [phone, setPhone] = useState(driver.phone || '');
  const [notes, setNotes] = useState(driver.notes || '');
  const [lines, setLines] = useState(driver.lines || []);

  const setLine = (index, patch) =>
    setLines((held) => held.map((line, at) => (at === index ? { ...line, ...patch } : line)));

  const save = () =>
    onSave({ ...driver, name: name.trim(), phone: phone.trim(), notes: notes.trim(), lines });

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.muted, background: 'none', border: 'none', padding: '0 0 14px', cursor: 'pointer' }}
      >
        ← {t('the wagons')}
      </button>

      <div style={{ fontFamily: condensed, fontSize: 26, fontWeight: 800, letterSpacing: '-0.01em', color: RR.ink, marginBottom: 16 }}>
        {name || t('a driver with no name')}
      </div>

      <div style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span style={{ fontFamily: mono, display: 'block', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 5 }}>
            {t('his name')}
          </span>
          <input value={name} onChange={(event) => setName(event.target.value)} style={{ ...FIELD, fontFamily: condensed, fontSize: 17, fontWeight: 800 }} />
        </label>

        <label style={{ display: 'block' }}>
          <span style={{ fontFamily: mono, display: 'block', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 5 }}>
            {t('his number')}
          </span>
          <input value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" placeholder={t('07…')} style={FIELD} />
        </label>

        <label style={{ display: 'block' }}>
          <span style={{ fontFamily: mono, display: 'block', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 5 }}>
            {t('anything worth knowing')}
          </span>
          <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={2} style={{ ...FIELD, resize: 'vertical', lineHeight: 1.5 }} />
        </label>
      </div>

      {/* ── THE WAGON THAT NAMES HIM ──────────────────────────────────────────
          Read-only on purpose. The pair is kept on the motor, so this is a mirror: a man who
          could also set it from here would be a man on two wagons the first time two screens
          disagreed. If it is empty it says where the tap is, rather than asking for the same
          fact in a second place. */}
      <div style={{ marginBottom: 20 }}>
        <span style={{ fontFamily: mono, display: 'block', fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 6 }}>
          {t('the wagon he drives')}
        </span>
        {mine.length ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {mine.map((unit) => (
              <span
                key={unit.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  border: `1px solid ${RR.birdEmber}`,
                  background: 'rgba(210,69,30,0.08)',
                  color: '#8A2A0E',
                  borderRadius: 999,
                  padding: '6px 13px',
                  fontFamily: condensed,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                <UnitMark size={16} tone="currentColor" />
                {unit.reg || t('no plate')}
              </span>
            ))}
          </div>
        ) : (
          <p style={{ margin: 0, fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.45)', lineHeight: 1.7 }}>
            {t('no wagon names him yet — name him from the wagon’s own page, so the pair is kept in one place')}
          </p>
        )}
      </div>

      {/* ── HIS DATES ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
          {t('the dates that stop him')}
        </span>
      </div>

      <div style={{ borderTop: '1px solid rgba(18,19,15,0.12)' }}>
        {lines.length === 0 ? (
          <p style={{ margin: '12px 0 0', fontSize: 13, lineHeight: 1.6, color: 'rgba(18,19,15,0.6)' }}>
            {t('nothing on him yet. a card, a CPC, a medical — one date each, and the lamp does the counting.')}
          </p>
        ) : null}

        {lines.map((line, index) => {
          const { key, days } = lampFor(line.due_on);
          return (
            <div key={index} style={{ display: 'flex', gap: 7, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(18,19,15,0.10)', flexWrap: 'wrap' }}>
              <input
                value={line.name || ''}
                onChange={(event) => setLine(index, { name: event.target.value })}
                placeholder={t('driver CPC')}
                aria-label={t('what the date is')}
                style={{ ...FIELD, flex: '1 1 130px', minWidth: 0, fontFamily: mono, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' }}
              />
              <input
                type="date"
                value={line.due_on || ''}
                onChange={(event) => setLine(index, { due_on: event.target.value })}
                aria-label={t('the date')}
                style={{ ...FIELD, flex: '0 0 150px', fontFamily: mono, fontSize: 12 }}
              />
              <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', minWidth: 64, color: key === 'now' ? '#B3261E' : key === 'soon' ? '#8C5A1E' : 'rgba(18,19,15,0.45)' }}>
                {line.due_on ? dayWords(days) : t('no date')}
              </span>
              <button
                type="button"
                onClick={() => setLines((held) => held.filter((_, at) => at !== index))}
                aria-label={t('take this date off')}
                style={{ background: 'none', border: 'none', color: 'rgba(18,19,15,0.45)', fontSize: 17, lineHeight: 1, cursor: 'pointer', padding: '4px 6px' }}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginTop: 12, alignItems: 'center' }}>
        {/* A man's dates, said out loud instead of tapped — same fields, same save. */}
        <SayIt
          example="CPC due the fourteenth of March"
          onHear={(read) => setLines((held) => [...held, { name: read.label || '', due_on: read.due_on || '' }])}
        />
        {NAMES.map((starter) => (
          <button
            key={starter}
            type="button"
            onClick={() => setLines((held) => [...held, { name: starter, due_on: '' }])}
            style={{
              fontFamily: mono,
              fontSize: 9.5,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '7px 10px',
              borderRadius: 2,
              border: `1px solid ${RR.hair}`,
              background: 'rgba(255,255,255,0.6)',
              color: RR.muted,
              cursor: 'pointer',
            }}
          >
            + {t(starter)}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 22, flexWrap: 'wrap' }}>
        <SignButton tone="paperLit" onClick={save}>
          {t('on the book')}
        </SignButton>
        <button
          type="button"
          onClick={onDelete}
          style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase', background: 'none', border: 'none', color: '#B3261E', cursor: 'pointer', padding: 0 }}
        >
          {t('take him off the book')}
        </button>
      </div>
    </div>
  );
}