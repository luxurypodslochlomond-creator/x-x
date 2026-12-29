import React from 'react';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { sortedByWorst } from '@/components/roadrunner/trucks/vehicleLamps';
import QuickDriver from '@/components/roadrunner/fleet/QuickDriver';
import DriverRow from '@/components/roadrunner/fleet/DriverRow';

// ── THE MEN, UNDER THE MOTORS ────────────────────────────────────────────────
// Brian, 29 December: "and drivers bro". A fleet is two things and this room only held one of
// them. The men are listed the same way the motors are — worst date first, one lamp each — so
// a haulier reads his whole risk in one movement of the eye: what is about to stop a wagon,
// and what is about to stop a man.
//
// Kept in its own component because the room is now two lists and a page that holds both in
// one file is the kind of file nobody can change on a Friday.
export default function DriversOnTheBook({ drivers, vehicles = [], onOpen, onPut }) {
  const { t } = useRoadrunnerLanguage();
  const shown = sortedByWorst(drivers);

  return (
    <section style={{ marginTop: 26 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
          {t('the drivers')}
        </span>
        {shown.length ? (
          <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.12em', color: 'rgba(18,19,15,0.45)' }}>
            {shown.length}
          </span>
        ) : null}
      </div>

      {shown.length === 0 ? (
        <p style={{ margin: '0 0 12px', fontSize: 13.5, lineHeight: 1.65, color: 'rgba(18,19,15,0.66)', maxWidth: '44ch' }}>
          {t('nobody on the book yet. a name is the whole of it — his card and his CPC take one tap after.')}
        </p>
      ) : null}

      <QuickDriver onPut={onPut} />

      {shown.length ? (
        <div style={{ borderTop: '1px solid rgba(18,19,15,0.12)' }}>
          {shown.map((driver) => (
            <DriverRow key={driver.id} driver={driver} vehicles={vehicles} onOpen={onOpen} />
          ))}
        </div>
      ) : null}
    </section>
  );
}