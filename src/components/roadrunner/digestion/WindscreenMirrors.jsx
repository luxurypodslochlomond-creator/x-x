import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

/* ── THE MIRRORS ──────────────────────────────────────────────────────────────
   What is behind you, and it is not a boast. A mirror on this page answers one question
   only: has the book kept what it said it would keep? Money that came in, papers that
   came back, and the old versions of tickets that were repriced — the three things a man
   would need if a customer rang him in eighteen months and argued about a rate.

   A mirror with nothing in it says nothing rather than nought, for the same reason the
   yard does: a row of zeros on a first morning reads as broken, not as clear. */
export default function WindscreenMirrors({ paid = 0, paidTotal = 0, papersBack = 0, kept = 0 }) {
  const { t } = useRoadrunnerLanguage();
  const pounds = (value) => `£${Math.round(Number(value) || 0).toLocaleString('en-GB')}`;

  const mirrors = [
    paid
      ? { key: 'paid', figure: pounds(paidTotal), label: t('paid in'), note: `${paid} ${paid === 1 ? t('ticket') : t('tickets')}` }
      : null,
    papersBack ? { key: 'papers', figure: String(papersBack), label: t('papers back'), note: t('signed PODs on the sheet') } : null,
    kept ? { key: 'kept', figure: String(kept), label: t('versions kept'), note: t('repriced tickets, as they were') } : null,
  ].filter(Boolean);

  return (
    <section className="rrws-mirrors" aria-label={t('in the mirrors')}>
      <span className="rrws-glass-kicker">{t('in the mirrors')}</span>
      {mirrors.length ? (
        <div className="rrws-mirrors-row">
          {mirrors.map((mirror) => (
            <Link key={mirror.key} to="/RoadrunnerArchive" className="rrws-mirror">
              <span className="rrws-mirror-figure">{mirror.figure}</span>
              <span className="rrws-mirror-label">{mirror.label}</span>
              <span className="rrws-mirror-note">{mirror.note}</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rrws-mirror-empty">{t('nothing behind you yet — the glass behind is clear.')}</p>
      )}
    </section>
  );
}