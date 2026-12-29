import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { worstLine, lampFor, dayWords } from '@/components/roadrunner/trucks/vehicleLamps';

// ── HIS DRIVERS, IN THE ROOM ABOUT WHAT STOPS HIM ────────────────────────────
// Brian, 29 December: "how does cowboy looking after his good stuff not miss a trick and
// his drivers too… simply?" The honest answer was that this room only ever held one man's
// numbers — the hand holding the phone. A haulier with three drivers had three sets of
// dates he was carrying in his head, which is exactly the trick that gets missed.
//
// So the room reads the fleet book it already has. Every driver's own nearest date — his
// licence, his CPC, his medical, his card — is counted here and put worst first, because
// the one that has gone is the one that takes the licence and the work with it. Nothing
// new is stored and nothing is measured: it is a reading of dates he typed into the fleet
// room, shown in the room where he goes to ask what will stop him first.
//
// A man with no dates on him is not shown as clear. He is shown as unknown, which is what
// he is, and the fleet room is one tap away to put it right.
const INK = {
  now: 'rgb(var(--rr-trace-red))',
  soon: 'rgb(var(--rr-trace-amber))',
  clear: 'rgb(var(--rr-trace-green))',
  unset: 'rgb(var(--rr-ui-ink) / 0.45)',
};

const nearOf = (driver) => {
  const line = worstLine(driver.lines || []);
  return { line, lamp: lampFor(line?.due_on) };
};

const rank = (driver) => {
  const { lamp } = nearOf(driver);
  return lamp.days === null ? 99999 : lamp.days;
};

export default function DriversOnTheHours({ drivers = [] }) {
  const { t } = useRoadrunnerLanguage();
  if (!drivers.length) return null;

  const rows = [...drivers].sort((a, b) => rank(a) - rank(b));
  const inside = rows.filter((driver) => {
    const { lamp } = nearOf(driver);
    return lamp.key === 'now' || lamp.key === 'soon';
  }).length;

  return (
    <section style={{ marginTop: 28 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
        <span style={{ ...label, flex: 1, minWidth: 0 }}>{t('the drivers')}</span>
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.faint }}>
          {inside ? t('{n} inside a month', { n: inside }) : t('none inside a month')}
        </span>
      </div>

      <div style={{ marginTop: 10 }}>
        {rows.map((driver) => {
          const { line, lamp } = nearOf(driver);
          return (
            <Link
              key={driver.id}
              to={`/roadrunner/trucks?driver=${encodeURIComponent(driver.id)}`}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                padding: '10px 0',
                borderBottom: `1px solid ${RR.steel}`,
                textDecoration: 'none',
                color: RR.bone,
              }}
            >
              <span style={{ flex: 1, minWidth: 0, fontFamily: condensed, fontSize: 14.5, fontWeight: 800, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
                {driver.name || t('a driver with no name')}
              </span>
              <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: INK[lamp.key], textAlign: 'right' }}>
                {line ? `${t(line.label || line.name || 'date')} · ${t(dayWords(lamp.days) || 'no date')}` : t('no dates on him yet')}
              </span>
            </Link>
          );
        })}
      </div>

      <p style={{ margin: '10px 0 0', fontFamily: mono, fontSize: 8.5, letterSpacing: '0.1em', lineHeight: 1.7, textTransform: 'uppercase', color: RR.faint }}>
        {t('read off the fleet book on this phone. tap a name to open his dates.')}
      </p>
    </section>
  );
}