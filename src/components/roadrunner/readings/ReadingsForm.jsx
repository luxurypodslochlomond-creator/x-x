import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, field, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { fortnightHours, todayKey, weekHours } from '@/components/roadrunner/readings/hoursLog';
import { asClock } from '@/components/roadrunner/readings/readingsMaths';
import { dateWords } from '@/components/roadrunner/trucks/vehicleLamps';

// ── ONE FIGURE TO TYPE, AND THE DATES OFF THE WAGON ─────────────────────────
// What this form asks for is now the smallest thing a man actually has to look up: today's
// driving hours, off his own tacho, once. The week and the fortnight are printed beside it
// as sums of the days he has already typed, and the two wagon dates are read off the wagons
// in the fleet room rather than typed in again here.
//
// That is the whole answer to "why feel cumbersome": it was asking twice for things it
// already knew. What is left is the one number that only exists on the tacho, and the book
// still cannot read that — see the note at the foot of the form.
const ROW = { display: 'flex', alignItems: 'baseline', gap: 10, padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.10)' };

export default function ReadingsForm({ readings, log, onLog, onSave, saving, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const key = todayKey();

  const sums = [
    { key: 'week', word: t('this week'), note: t('the last seven days'), hours: weekHours(log) },
    { key: 'fortnight', word: t('this fortnight'), note: t('the last fourteen days'), hours: fortnightHours(log) },
  ];

  const wagon = [
    { key: 'inspection', word: t('safety inspection'), date: readings.inspection_on },
    { key: 'mot', word: t('MOT'), date: readings.mot_on },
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
          value={log[key] ?? ''}
          onChange={(event) => onLog({ ...log, [key]: event.target.value })}
          style={{ ...field, fontSize: 22, fontFamily: condensed, fontWeight: 800 }}
        />
      </label>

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

      {/* ── THE WAGON'S DATES, READ OFF THE WAGON ── */}
      <div style={{ marginTop: 22 }}>
        <div style={{ ...label, marginBottom: 2 }}>{t('off the wagon')}</div>
        {wagon.map((row) => (
          <div key={row.key} style={ROW}>
            <span style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, color: RR.bone, flex: '0 0 auto' }}>{row.word}</span>
            <span style={{ flex: 1, minWidth: 0 }} />
            <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: row.date ? RR.bone : RR.faint }}>
              {row.date ? dateWords(row.date) : t('no date on a wagon yet')}
            </span>
          </div>
        ))}
        <Link
          to="/roadrunner/trucks"
          style={{ display: 'inline-block', marginTop: 10, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amber, textDecoration: 'none' }}
        >
          {t('the dates live on the wagon — open the fleet →')}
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