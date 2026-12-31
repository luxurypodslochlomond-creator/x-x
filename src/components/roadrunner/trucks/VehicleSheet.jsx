import React, { useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, fieldPaper, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import SayIt from '@/components/roadrunner/say/SayIt';
import VehicleLamp from '@/components/roadrunner/trucks/VehicleLamp';
import ShiftCheck from '@/components/roadrunner/trucks/ShiftCheck';
import ReadTheCertificate from '@/components/roadrunner/trucks/ReadTheCertificate';
import Defects from '@/components/roadrunner/trucks/Defects';
import { reopenDefect, signOffDefect } from '@/components/roadrunner/trucks/defects';
import { UnitMark, TrailerMark } from '@/components/roadrunner/RoadrunnerMarks';
import {
  dateWords,
  LAMP_INK,
  dayWords,
  iso,
  lampFor,
  nextDate,
  pulledBy,
  sortedLines,
  startersFor,
  today,
  worstLamp,
} from '@/components/roadrunner/trucks/vehicleLamps';

// ── ONE WAGON, AND EVERY DATE THAT KEEPS IT LEGAL ────────────────────────────
// A job is a thing that starts and finishes. A wagon is a thing that is always there, quietly
// running out of time on four or five different papers at once, and the only reason an operator
// knows about any of them is that somebody wrote the date on a wall chart.
//
// So this is that wall chart, on the phone. A line is a name and a date. Nothing is saved by a
// button: every keystroke writes straight through to the device, because a man filling this in
// is standing in a yard in the rain and will not press save.
//
// The interval is his. If he says a safety inspection comes round every six weeks, the book
// rolls it forward six weeks from the date it was due — not from the day he finally got round to
// ticking it — so a test done a week late does not walk the whole year a week late behind it.
export default function VehicleSheet({ vehicle, vehicles = [], drivers = [], onSave, onBack, onDelete }) {
  const { t } = useRoadrunnerLanguage();
  const [draft, setDraft] = useState(vehicle);
  const [form, setForm] = useState(null);
  const [confirming, setConfirming] = useState(false);

  const push = (next) => {
    setDraft(next);
    onSave(next);
  };

  const lines = sortedLines(draft.lines || []);
  const lit = worstLamp(draft.lines || []);
  // The chips follow the motor: a trailer has no tachograph and a unit has no trailer test.
  const starters = startersFor(draft.kind);

  // ── WHAT RUNS WITH IT ──
  // Held on the unit, read back from the trailer, so a trailer is never in two places in the
  // book at once. One tap hitches or unhitches, and nothing is asked for twice.
  const isUnit = draft.kind !== 'trailer';
  const trailersOnBook = vehicles.filter((other) => other.kind === 'trailer' && other.id !== draft.id);
  const hitched = draft.trailers || [];
  const toggleTrailer = (id) =>
    push({
      ...draft,
      trailers: hitched.includes(id) ? hitched.filter((held) => held !== id) : [...hitched, id],
    });
  const myUnits = pulledBy(draft, vehicles);

  // ── AND WHO DRIVES IT ──
  // Kept on the motor for the same reason the trailers are: one place, read back from the man's
  // own page, so nobody is on two wagons because two pages were edited on two phones. A trailer
  // has no driver and never will, so these chips only ever appear on a unit.
  const named = draft.drivers || [];
  const toggleDriver = (id) =>
    push({
      ...draft,
      drivers: named.includes(id) ? named.filter((held) => held !== id) : [...named, id],
    });

  const startAdding = (label = '') => setForm({ label, due_on: '', repeat: 'none', every: 1 });

  const addLine = () => {
    const label = (form?.label || '').trim();
    if (!label) return;
    const line = {
      id: `vl_${Date.now().toString(36)}`,
      label,
      due_on: form.due_on || '',
      repeat: form.repeat,
      every: Math.max(1, Number(form.every) || 1),
      last_done: '',
    };
    push({ ...draft, lines: [...(draft.lines || []), line] });
    setForm(null);
  };

  const markDone = (line) => {
    const rolled = nextDate(line);
    push({
      ...draft,
      lines: (draft.lines || []).map((row) =>
        row.id === line.id ? { ...row, due_on: rolled, last_done: iso(today()) } : row
      ),
    });
  };

  const removeLine = (line) =>
    push({ ...draft, lines: (draft.lines || []).filter((row) => row.id !== line.id) });

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <SignButton size="sm" tone="paper" onClick={onBack}>
          {t('← the wagons')}
        </SignButton>
        <span style={{ flex: 1 }} />
        <VehicleLamp state={lit} size={15} showWords />
      </div>

      {/* ── WHICH WAGON IT IS ── */}
      <label style={{ display: 'block' }}>
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.5)' }}>
          {t('the plate')}
        </span>
        <input
          value={draft.reg || ''}
          onChange={(event) => push({ ...draft, reg: event.target.value.toUpperCase() })}
          placeholder={t('SV70 ABC')}
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          style={{
            ...fieldPaper,
            marginTop: 5,
            fontFamily: condensed,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
          }}
        />
      </label>

      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 12, flexWrap: 'wrap' }}>
        {['unit', 'trailer'].map((kind) => {
          const Mark = kind === 'unit' ? UnitMark : TrailerMark;
          const chosen = draft.kind === kind;
          return (
            <button
              key={kind}
              type="button"
              onClick={() => push({ ...draft, kind })}
              aria-pressed={chosen}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                minHeight: 42,
                padding: '0 12px',
                borderRadius: 2,
                border: `1px solid ${chosen ? RR.birdEmber : 'rgba(18,19,15,0.24)'}`,
                background: chosen ? 'rgba(210,69,30,0.08)' : 'rgba(255,255,255,0.6)',
                color: chosen ? '#8A2A0E' : RR.muted,
                fontFamily: condensed,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <Mark size={18} tone="currentColor" />
              {t(kind)}
            </button>
          );
        })}
        <input
          value={draft.make || ''}
          onChange={(event) => push({ ...draft, make: event.target.value })}
          placeholder={t('what it is')}
          style={{ ...fieldPaper, flex: '1 1 130px', minWidth: 0, fontSize: 14 }}
        />
      </div>

      {/* ── BEFORE HE MOVES IT ─────────────────────────────────────────────────
          The walk round sits above the dates on purpose. The dates are what keeps the wagon
          legal over months; the walk round is what keeps him legal this morning, and it is
          the first thing anybody asks for at the roadside. */}
      <ShiftCheck vehicle={draft} onStamp={push} />

      {/* ── AND WHAT THAT FOUND, UNTIL SOMEBODY SAYS IT IS DONE ──
          Directly under the walk round, because it is the walk round's own work and not a
          separate ledger. A serious one stops the wagon being called ready here, and says so
          on the yard list beside every other wagon — one fact, raised once, read where he
          already looks. Nothing is typed twice. */}
      <Defects
        vehicle={draft}
        onFix={(id) => push(signOffDefect(draft, id))}
        onReopen={(id) => push(reopenDefect(draft, id))}
      />

      {/* ── WHAT RUNS WITH IT ──────────────────────────────────────────────────
          A unit and a trailer are two records with two sets of papers, and a fleet is the
          pairing between them. So the unit carries the trailers it works with, one tap
          each, and the trailer reads back which units it is on — never stored twice. */}
      <div style={{ marginTop: 20 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
            {isUnit ? t('the trailers it pulls') : t('pulled by')}
          </span>
          {isUnit && hitched.length ? (
            <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', color: 'rgba(18,19,15,0.45)' }}>{hitched.length}</span>
          ) : null}
        </div>

        {isUnit ? (
          trailersOnBook.length ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {trailersOnBook.map((trailer) => {
                const on = hitched.includes(trailer.id);
                return (
                  <button
                    key={trailer.id}
                    type="button"
                    onClick={() => toggleTrailer(trailer.id)}
                    aria-pressed={on}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      minHeight: 40,
                      border: `1px solid ${on ? RR.birdEmber : 'rgba(18,19,15,0.2)'}`,
                      background: on ? 'rgba(210,69,30,0.08)' : 'rgba(255,255,255,0.7)',
                      color: on ? '#8A2A0E' : 'rgba(18,19,15,0.55)',
                      borderRadius: 999,
                      padding: '6px 13px',
                      fontFamily: condensed,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    <TrailerMark size={16} tone="currentColor" />
                    {trailer.reg || t('no plate')}
                  </button>
                );
              })}
            </div>
          ) : (
            <p style={{ margin: '8px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.45)', lineHeight: 1.7 }}>
              {t('no trailers on the book yet — put one on and it can be hitched here')}
            </p>
          )
        ) : myUnits.length ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
            {myUnits.map((unit) => (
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
          <p style={{ margin: '8px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.45)', lineHeight: 1.7 }}>
            {t('no unit is pulling this one yet — hitch it from the unit’s own page')}
          </p>
        )}
      </div>

      {/* ── WHO DRIVES IT ───────────────────────────────────────────────────────
          The other half of the pairing. A motor that names its trailer and not its driver is
          half a fleet: the trailer has papers and the man has a card, and the day one of them
          runs out the wagon stops just as dead. So the same one tap names him — and each chip
          carries his own worst date as a lamp, because a legal wagon with an illegal driver is
          the reading a wall chart never gives you. */}
      {isUnit ? (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
            <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
              {t('who drives it')}
            </span>
            {named.length ? (
              <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', color: 'rgba(18,19,15,0.45)' }}>{named.length}</span>
            ) : null}
          </div>

          {drivers.length ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {drivers.map((man) => {
                const on = named.includes(man.id);
                const lit = worstLamp(man.lines || []);
                return (
                  <button
                    key={man.id}
                    type="button"
                    onClick={() => toggleDriver(man.id)}
                    aria-pressed={on}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      minHeight: 40,
                      border: `1px solid ${on ? RR.birdEmber : 'rgba(18,19,15,0.2)'}`,
                      background: on ? 'rgba(210,69,30,0.08)' : 'rgba(255,255,255,0.7)',
                      color: on ? '#8A2A0E' : 'rgba(18,19,15,0.55)',
                      borderRadius: 999,
                      padding: '6px 13px',
                      fontFamily: condensed,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: LAMP_INK[lit].lit,
                        boxShadow: `0 0 0 2px ${LAMP_INK[lit].halo}`,
                        flexShrink: 0,
                      }}
                    />
                    {man.name || t('no name')}
                  </button>
                );
              })}
            </div>
          ) : (
            <p style={{ margin: '8px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.45)', lineHeight: 1.7 }}>
              {t('no drivers on the book yet — put one on and he can be named here')}
            </p>
          )}
        </div>
      ) : null}

      <div style={{ marginTop: 22, display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
          {t('what keeps it on the road')}
        </span>
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(18,19,15,0.45)' }}>
          {lines.length}
        </span>
      </div>

      <div style={{ marginTop: 8, borderTop: '1px solid rgba(18,19,15,0.12)' }}>
        {lines.length === 0 ? (
          <p style={{ margin: '14px 0 0', fontFamily: condensed, fontSize: 15, lineHeight: 1.6, color: 'rgba(18,19,15,0.62)' }}>
            {t('nothing on it yet. put the first date on and it will light up on its own.')}
          </p>
        ) : (
          lines.map((line) => {
            const { key, days } = lampFor(line.due_on);
            return (
              <div
                key={line.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 11,
                  padding: '11px 0',
                  borderBottom: '1px solid rgba(18,19,15,0.10)',
                }}
              >
                <span style={{ paddingTop: 4 }}>
                  <VehicleLamp state={key} size={12} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: condensed, fontSize: 16, fontWeight: 800, lineHeight: 1.25, color: RR.ink }}>
                    {t(line.label)}
                  </div>
                  <div style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.55)', marginTop: 4 }}>
                    {line.due_on ? `${dateWords(line.due_on)} · ${dayWords(days)}` : t('no date set')}
                    {line.repeat && line.repeat !== 'none'
                      ? ` · ${t('every')} ${line.every || 1} ${t(line.repeat)}`
                      : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  {line.due_on ? (
                    <button
                      type="button"
                      onClick={() => markDone(line)}
                      style={{
                        border: `1px solid rgba(18,19,15,0.22)`,
                        background: 'rgba(255,255,255,0.6)',
                        color: '#1E5B37',
                        borderRadius: 3,
                        padding: '5px 9px',
                        fontFamily: condensed,
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      {t('done')}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => removeLine(line)}
                    aria-label={t('take it off')}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'rgba(18,19,15,0.4)',
                      fontSize: 17,
                      lineHeight: 1,
                      padding: '6px 4px',
                      cursor: 'pointer',
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ── PUTTING A DATE ON ── */}
      {form ? (
        <div style={{ marginTop: 16, padding: '13px 13px 15px', background: 'rgba(255,255,255,0.62)', border: `1px solid ${RR.hair}`, borderRadius: 3 }}>
          <input
            value={form.label}
            onChange={(event) => setForm({ ...form, label: event.target.value })}
            placeholder={t('what it is — MOT, inspection…')}
            style={{ ...fieldPaper, fontSize: 16 }}
            autoFocus={!form.label}
          />
          {form.heard ? (
            <p style={{ margin: '7px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.5)', lineHeight: 1.7 }}>
              {t('heard')}: “{form.heard}”
            </p>
          ) : null}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
            {starters.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setForm({ ...form, label: name })}
                style={{
                  border: `1px solid ${form.label === name ? RR.birdEmber : 'rgba(18,19,15,0.18)'}`,
                  background: form.label === name ? 'rgba(210,69,30,0.08)' : 'rgba(255,255,255,0.7)',
                  color: '#6E4A2E',
                  borderRadius: 999,
                  padding: '5px 10px',
                  fontFamily: condensed,
                  fontSize: 12.5,
                  letterSpacing: '0.03em',
                  cursor: 'pointer',
                }}
              >
                {t(name)}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginTop: 12 }}>
            <label style={{ flex: '1 1 150px', minWidth: 0 }}>
              <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.5)' }}>
                {t('due')}
              </span>
              <input
                type="date"
                value={form.due_on}
                onChange={(event) => setForm({ ...form, due_on: event.target.value })}
                style={{ ...fieldPaper, marginTop: 4, fontSize: 15 }}
                autoFocus={Boolean(form.label)}
              />
            </label>
            <label style={{ flex: '1 1 120px', minWidth: 0 }}>
              <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.5)' }}>
                {t('comes round')}
              </span>
              <select
                value={form.repeat}
                onChange={(event) => setForm({ ...form, repeat: event.target.value })}
                style={{ ...fieldPaper, marginTop: 4, fontSize: 15, appearance: 'none' }}
              >
                <option value="none">{t('once')}</option>
                <option value="weeks">{t('weeks')}</option>
                <option value="months">{t('months')}</option>
                <option value="years">{t('years')}</option>
              </select>
            </label>
            {form.repeat !== 'none' ? (
              <label style={{ flex: '0 0 84px' }}>
                <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.5)' }}>
                  {t('every')}
                </span>
                <input
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={form.every}
                  onChange={(event) => setForm({ ...form, every: event.target.value })}
                  style={{ ...fieldPaper, marginTop: 4, fontSize: 15 }}
                />
              </label>
            ) : null}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 13, flexWrap: 'wrap' }}>
            <SignButton size="sm" tone="paperLit" onClick={addLine} disabled={!form.label.trim()}>
              {t('put it on')}
            </SignButton>
            <SignButton size="sm" tone="paper" onClick={() => setForm(null)}>
              {t('leave it')}
            </SignButton>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 16 }}>
          {/* ── THE DATES A MOTOR ACTUALLY RUNS OUT OF ────────────────────────────
              This was one plate — "+ a date" — which opened a form with an empty name, and
              the name a man wanted was sitting in a row of chips underneath it. So the chips
              are the way in now: tap MOT and the date field is already waiting. One tap to
              say what it is, one to say when, and the interval stays his. */}
          {/* ── OR SAY IT ────────────────────────────────────────────────────────
              Brian, 29 December: "voice is key". It is, in a yard: a man with a glove on
              says the date and the form opens with it in. The chips underneath are still
              the way in for anyone who would rather tap, and the fields are still the way
              in for anyone whose phone will not listen — the voice fills the form, it never
              replaces it, so a misheard word is one correction and not a wrong date. */}
          <div style={{ marginBottom: 14 }}>
            <SayIt
              onHear={(read) =>
                setForm({
                  label: read.label || '',
                  due_on: read.due_on || '',
                  repeat: read.repeat,
                  every: read.every,
                  heard: read.heard,
                })
              }
            />
          </div>

          <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 8 }}>
            {t('put a date on it')}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {starters.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => startAdding(name)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 40,
                  border: '1px solid rgba(18,19,15,0.2)',
                  background: 'rgba(255,255,255,0.72)',
                  color: '#6E4A2E',
                  borderRadius: 999,
                  padding: '6px 13px',
                  fontFamily: condensed,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  cursor: 'pointer',
                }}
              >
                {t(name)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => startAdding('')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: 40,
                border: `1px dashed rgba(18,19,15,0.26)`,
                background: 'transparent',
                color: 'rgba(18,19,15,0.55)',
                borderRadius: 999,
                padding: '6px 13px',
                fontFamily: condensed,
                fontSize: 13,
                letterSpacing: '0.03em',
                cursor: 'pointer',
              }}
            >
              {t('+ something else')}
            </button>
          </div>
          <p style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(18,19,15,0.45)', margin: '9px 0 0', lineHeight: 1.7 }}>
            {t('the interval is yours — the book never sets one')}
          </p>
        </div>
      )}

      {/* ── AND THE OTHER WAY IN: THE PAPER ITSELF ──────────────────────────────
          Typing a date off a certificate is a form, and a man with the certificate in one
          hand and the phone in the other is the man a form wastes. The certificate goes on
          the glass and the dates printed on it come back to be said yes to — read by the
          machine, decided by him, and landed as ordinary lines he can change like any other. */}
      <ReadTheCertificate lines={draft.lines || []} onPut={(next) => push({ ...draft, lines: next })} />

      {/* ── TAKING A WAGON OFF THE BOOK ── */}
      <div style={{ marginTop: 28, paddingTop: 14, borderTop: '1px solid rgba(18,19,15,0.10)' }}>
        {confirming ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: condensed, fontSize: 14.5, lineHeight: 1.5, color: 'rgba(18,19,15,0.75)', flex: '1 1 170px', minWidth: 0 }}>
              {t('take {reg} off the book, and every date with it?', { reg: draft.reg || t('this wagon') })}
            </span>
            <SignButton size="sm" tone="stop" onClick={onDelete}>
              {t('take it off')}
            </SignButton>
            <SignButton size="sm" tone="paper" onClick={() => setConfirming(false)}>
              {t('keep it')}
            </SignButton>
          </div>
        ) : (
          <SignButton size="sm" tone="paper" onClick={() => setConfirming(true)}>
            {t('take this wagon off')}
          </SignButton>
        )}
      </div>
    </div>
  );
}