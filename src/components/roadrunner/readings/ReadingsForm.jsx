import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, field, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { SOURCES, fortnightHours, fortnightSources, hoursOf, sourceOf, todayKey, weekHours } from '@/components/roadrunner/readings/hoursLog';

// The words a man says, not the words a form uses.
const SOURCE_WORDS = { tacho: 'off the printout', card: 'off the card', memory: 'from memory' };
import { asClock } from '@/components/roadrunner/readings/readingsMaths';
import { insideAFortnight } from '@/components/roadrunner/readings/wagonDates';
import { dateWords, dayWords } from '@/components/roadrunner/trucks/vehicleLamps';

const INK = { now: '#FF5A4E', soon: RR.amber, clear: RR.signal, unset: RR.faint };

// ── ONE FIGURE TO TYPE, AND THE DATES OFF THE WAGON ─────────────────────────
// What this form asks for is now the smallest thing a man actually has to look up: today's
// driving hours, off his own tacho, once. The week and the fortnight are printed beside it
// as sums of the days he has already typed, and every wagon date is read off the wagons in the
// fleet room rather than typed in again here.
//
// That is the whole answer to "why feel cumbersome": it was asking twice for things it
// already knew. What is left is the one number that only exists on the tacho, and the book
// still cannot read that — see the note at the foot of the form.
const ROW = { display: 'flex', alignItems: 'baseline', gap: 10, padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.10)' };

export default function ReadingsForm({ readings, dates = [], log, onLog, onSave, saving, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const key = todayKey();
  const made = fortnightSources(log);

  // Writing a day is the only thing this form does to the log, and it never writes an empty
  // day as though it were a reading: a figure with no hours in it is removed rather than
  // left behind looking like one.
  const setToday = (hours, src) => {
    const next = { ...log };
    if (hours === '' && !src) delete next[key];
    else next[key] = { h: hours, src };
    onLog(next);
  };

  const sums = [
    { key: 'week', word: t('this week'), note: t('the last seven days'), hours: weekHours(log) },
    { key: 'fortnight', word: t('this fortnight'), note: t('the last fourteen days'), hours: fortnightHours(log) },
  ];

  return (
    <div>
      <div style={{ ...label, marginBottom: 4 }}>{t('today, off the tacho')}</div>
      <div style={{ fontFamily: condensed, fontSize: 12.5, color: RR.faint, marginBottom: 12 }}>
        {t('in hours — 7.5 for seven and a half. one number, and the week adds itself up.')}
      </div>

      <label style={{ display: 'block', maxWidth: narrow ? '100%' : 240 }}>
        <span style={{ ...label, display: 'block', marginBottom: 4 }}>{t('driving today')}</span>
        <input
          type="number"
          inputMode="decimal"
          step="0.25"
          min="0"
          placeholder="0"
          value={hoursOf(log[key]) || ''}
          onChange={(event) => setToday(event.target.value, sourceOf(log[key]))}
          style={{ ...field, fontSize: 22, fontFamily: condensed, fontWeight: 800 }}
        />
      </label>

      {/* ── WHAT KIND OF NUMBER IT IS ──────────────────────────────────────────
          Kelvin's line was that a measurement is a number and the thing that produced it,
          and this log held only the number — so a day off a printout and a day guessed in a
          lay-by were the same character in the same field, and a fortnight could not say
          what it was standing on. One tap says it. Nothing here is required, because a man
          with a printout in his hand is not stopped at a gate to describe it. */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
        <span style={{ ...label, marginRight: 2 }}>{t('where that came from')}</span>
        {SOURCES.map((src) => {
          const on = sourceOf(log[key]) === src;
          return (
            <button
              key={src}
              type="button"
              onClick={() => setToday(hoursOf(log[key]) || '', on ? '' : src)}
              style={{
                fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase',
                padding: '5px 9px', borderRadius: 2, cursor: 'pointer',
                color: on ? RR.onAccent : RR.dim,
                background: on ? RR.amber : 'transparent',
                border: `1px solid ${on ? RR.amber : 'rgba(255,255,255,0.22)'}`,
              }}
            >
              {t(SOURCE_WORDS[src])}
            </button>
          );
        })}
      </div>

      {/* ── THE TWO SUMS ──
          Not fields. Figures the book has worked out from the days already in the log, with
          the window printed so nobody reads them as the legal week. */}
      <div style={{ marginTop: 22 }}>
        <div style={{ ...label, marginBottom: 2 }}>{t('added up, not typed')}</div>
        {sums.map((sum) => (
          <div key={sum.key} style={ROW}>
            <span style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, color: RR.bone, flex: '0 0 auto' }}>{sum.word}</span>
            <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.faint, flex: 1, minWidth: 0 }}>{sum.note}</span>
            <span style={{ fontFamily: condensed, fontSize: 19, fontWeight: 800, letterSpacing: '-0.01em', color: sum.hours ? RR.bone : RR.faint }}>
              {sum.hours ? asClock(sum.hours * 60) : t('none yet')}
            </span>
          </div>
        ))}
      </div>

      {/* ── WHAT THE TOTAL IS STANDING ON ──────────────────────────────────────
          The sum is exact, and the sum is not the whole story: fourteen days of printouts
          and fourteen days of guesses add up to the same figure, and only one of those
          fortnights survives a roadside. This line is the difference, printed rather than
          assumed. It is the one place the book admits which of its own numbers it would
          not want to be asked about. */}
      {made.days > 0 && (
        <div style={{ marginTop: 10, fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.8, color: RR.faint }}>
          {t('what that fortnight is made of')} · {made.days} {t('days')}
          {made.tacho ? ` · ${made.tacho} ${t('off the printout')}` : ''}
          {made.card ? ` · ${made.card} ${t('off the card')}` : ''}
          {made.memory ? <span style={{ color: RR.amber }}>{` · ${made.memory} ${t('from memory')}`}</span> : null}
          {made.unstated ? ` · ${made.unstated} ${t('not said')}` : ''}
        </div>
      )}

      {/* ── EVERY DATE ON EVERY WAGON, WORST FIRST ─────────────────────────────
          James's third note asked for truck maintenance, trailer maintenance and the
          compliance papers. This read two of them — it asked the wagons for anything that
          looked like an inspection or an MOT — so a trailer's test, an insurance renewal, an
          O-licence or a calibration could run out on the page whose whole job is to say what
          will stop a wagon first, and the page would not mention it. It reads every dated
          line now, the trailer's included, worst first. */}
      <div style={{ marginTop: 22 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 9, marginBottom: 2 }}>
          <span style={{ ...label, flex: 1, minWidth: 0 }}>{t('off the wagons')}</span>
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.faint }}>
            {dates.length
              ? t('{n} inside a fortnight', { n: insideAFortnight(dates) })
              : t('nothing inside a fortnight')}
          </span>
        </div>
        {dates.length ? (
          dates.map((row) => (
            <div key={row.id} style={ROW}>
              <span style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, color: RR.bone, flex: '0 1 auto', minWidth: 0 }}>{t(row.label)}</span>
              <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.faint, flex: '1 1 40px', minWidth: 0 }}>
                {row.reg}{row.kind === 'trailer' ? ` · ${t('trailer')}` : ''}
              </span>
              <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: INK[row.lamp], textAlign: 'right' }}>
                {dateWords(row.due_on)} · {t(dayWords(row.days))}
              </span>
            </div>
          ))
        ) : (
          <p style={{ margin: '8px 0 0', fontFamily: mono, fontSize: 9.5, letterSpacing: '0.08em', lineHeight: 1.7, textTransform: 'uppercase', color: RR.faint }}>
            {t('no date on a wagon yet — open the wagons and put the first one on')}
          </p>
        )}
        <Link
          to="/roadrunner/trucks"
          style={{ display: 'inline-block', marginTop: 10, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amber, textDecoration: 'none' }}
        >
          {t('a trailer’s test is on the trailer — open the wagons →')}
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
        <SignButton tone="lit" onClick={onSave} disabled={saving}>
          {saving ? t('saving…') : t('save the readings')}
        </SignButton>
        <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.1em', lineHeight: 1.7, textTransform: 'uppercase', color: RR.faint, flex: '1 1 150px', minWidth: 0 }}>
          {t('the tacho itself cannot be read by a browser. what you type stays on this phone, and goes nowhere.')}
        </span>
      </div>
    </div>
  );
}