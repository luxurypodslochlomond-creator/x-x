import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, field, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';

// ── THE NUMBERS, TYPED BY THE MAN WHO OWNS THEM ──────────────────────────────
// Three figures off his tacho and two dates off his wagon. Nothing is fetched, read, sensed or
// measured: there is no feed here to be wrong, and nothing to switch off in an office.
const HOURS = [
  { key: 'today_h', label: 'driving today (hours)' },
  { key: 'week_h', label: 'driving this week (hours)' },
  { key: 'fortnight_h', label: 'driving this fortnight (hours)' },
];

const DATES = [
  { key: 'inspection_on', label: 'safety inspection due' },
  { key: 'mot_on', label: 'MOT due' },
];

export default function ReadingsForm({ readings, onChange, onSave, saving }) {
  const { t } = useRoadrunnerLanguage();
  const set = (key, value) => onChange({ ...readings, [key]: value });

  return (
    <div>
      <div style={{ ...label, marginBottom: 4 }}>{t('the numbers')}</div>
      <div style={{ fontFamily: condensed, fontSize: 12.5, color: RR.faint, marginBottom: 14 }}>
        {t('off your tacho, in hours — 7.5 for seven and a half')}
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {HOURS.map((item) => (
          <label key={item.key} style={{ display: 'block' }}>
            <span style={{ ...label, display: 'block', marginBottom: 4 }}>{t(item.label)}</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.25"
              min="0"
              placeholder="0"
              value={readings[item.key] ?? ''}
              onChange={(event) => set(item.key, event.target.value)}
              style={field}
            />
          </label>
        ))}

        <div style={{ ...label, marginTop: 10 }}>{t('the wagon')}</div>
        {DATES.map((item) => (
          <label key={item.key} style={{ display: 'block' }}>
            <span style={{ ...label, display: 'block', marginBottom: 4 }}>{t(item.label)}</span>
            <input
              type="date"
              value={readings[item.key] ?? ''}
              onChange={(event) => set(item.key, event.target.value)}
              style={{ ...field, colorScheme: 'dark' }}
            />
          </label>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
        <SignButton tone="lit" onClick={onSave} disabled={saving}>
          {saving ? t('saving…') : t('save the readings')}
        </SignButton>
        <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.1em', lineHeight: 1.7, textTransform: 'uppercase', color: RR.faint, flex: '1 1 150px', minWidth: 0 }}>
          {t('you type the numbers. the book does the sums, and sends them nowhere.')}
        </span>
      </div>
    </div>
  );
}