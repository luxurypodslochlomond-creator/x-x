import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import VehicleLamp from '@/components/roadrunner/trucks/VehicleLamp';
import { WayMark } from '@/components/roadrunner/RoadrunnerMarks';
import { dayWords, lampFor, unitsDrivenBy, worstLamp, worstLine } from '@/components/roadrunner/trucks/vehicleLamps';

// ── ONE MAN, ONE ROW ─────────────────────────────────────────────────────────
// The same shape as a wagon's row, because a man and a motor are read the same way at seven
// in the morning: a lamp, a name, and the next date that stops him. Tap the row and it is his
// own page — his number, his card, his CPC, his medical.
//
// The lamp is the whole point. A fleet of nine drivers is nine dates nobody can hold in their
// head, and the one that has gone is the one that costs the licence.
export default function DriverRow({ driver, vehicles = [], onOpen }) {
  const { t } = useRoadrunnerLanguage();
  const near = worstLine(driver.lines || []);
  const { days } = lampFor(near?.due_on);
  // The wagon that names him, so a man is never a name in a list of names.
  const drives = unitsDrivenBy(driver, vehicles).map((unit) => unit.reg).filter(Boolean);

  return (
    <button
      type="button"
      onClick={() => onOpen(driver)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        padding: '13px 2px',
        background: 'transparent',
        border: 'none',
        borderBottom: '1px solid rgba(18,19,15,0.10)',
        textAlign: 'left',
        cursor: 'pointer',
      }}
    >
      <VehicleLamp state={worstLamp(driver.lines || [])} size={14} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <span
          style={{
            display: 'block',
            fontFamily: condensed,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: '0.03em',
            color: RR.ink,
            lineHeight: 1.15,
          }}
        >
          {driver.name || t('a driver with no name')}
        </span>
        <span
          style={{
            display: 'block',
            fontFamily: mono,
            fontSize: 9.5,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(18,19,15,0.55)',
            marginTop: 5,
          }}
        >
          {near
            ? `${t(near.name)} · ${near.due_on ? dayWords(days) : t('no date set')}`
            : t('no dates on him yet')}
        </span>
        {drives.length ? (
          <span
            style={{
              display: 'block',
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#8C5A1E',
              marginTop: 4,
            }}
          >
            {t('drives')} {drives.join(' · ')}
          </span>
        ) : null}
      </span>
      <WayMark size={17} tone="rgba(18,19,15,0.34)" />
    </button>
  );
}