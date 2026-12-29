import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

/* ── THE DASH ─────────────────────────────────────────────────────────────────
   The only place on this page a number is allowed to be a dial, because these are the
   only figures a man put in himself: how many jobs, tickets, wagons, papers and readings
   the book was holding when it was read. They are printed so he can check the reading
   rather than trust it — a figure that shows its inputs can be argued with, and one that
   cannot is a horoscope. */
export default function WindscreenDash({ read }) {
  const { t } = useRoadrunnerLanguage();
  const dials = [
    { key: 'jobs', figure: read.jobs, label: t('jobs') },
    { key: 'tickets', figure: read.tickets, label: t('tickets') },
    { key: 'wagons', figure: read.wagons, label: t('wagons') },
    { key: 'drivers', figure: read.drivers, label: t('the drivers') },
    { key: 'papers', figure: read.papers, label: t('papers') },
    { key: 'hours', figure: read.readings, label: t('readings') },
  ];

  return (
    <section className="rrws-dash" aria-label={t('what went in')}>
      <span className="rrws-glass-kicker">{t('what the book was holding')}</span>
      <div className="rrws-dash-row">
        {dials.map((dial) => (
          <div key={dial.key} className="rrws-dial">
            <span className="rrws-dial-figure">{dial.figure}</span>
            <span className="rrws-dial-label">{dial.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}