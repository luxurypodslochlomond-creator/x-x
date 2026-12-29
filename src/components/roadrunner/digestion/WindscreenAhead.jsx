import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

/* ── THROUGH THE GLASS ────────────────────────────────────────────────────────
   Brian, 28 December: "should roadrunner intelligence be like looking out the Scania?"

   Yes — and the reason it works is that a windscreen is not a dashboard. It is one road,
   and everything on it is ordered by when you will meet it: the thing in front of the
   bumper first, then the things further down the carriageway, smaller because they are
   further away. Nothing is pinned around the glass. There are no gauges here and no
   arrows, because a man does not steer by a chart.

   The order is the room's own, not a new one: the digestion already decides what comes
   first by a rule it prints (money out and not in, because money is the only thing on
   the book somebody else is waiting for). This does not second-guess that rule. It just
   stops the whole reading looking like a list of equal paragraphs, which is what made a
   page of true things read like a page of nothing. */
export default function WindscreenAhead({ next, rest = [], clear = null, rule = '' }) {
  const { t } = useRoadrunnerLanguage();

  return (
    <section className="rrws-glass" aria-label={t('Needs attention')}>
      <span className="rrws-glass-kicker">{t('Needs attention')}</span>

      {next ? (
        <div className="rrws-now" data-tone={next.tone}>
          <h2 className="rrws-now-what">{t(next.what)}</h2>
          <p className="rrws-now-detail">{t(next.detail)}</p>
          <Link to={next.to} className="rrws-now-door">{t('open it')} →</Link>
        </div>
      ) : (
        <div className="rrws-clear">
          <h2 className="rrws-now-what">{t(clear?.headline || 'the road is clear')}</h2>
          {clear?.detail ? <p className="rrws-now-detail">{t(clear.detail)}</p> : null}
          {clear?.href ? <Link to={clear.href} className="rrws-now-door">{t('open jobs')} →</Link> : null}
        </div>
      )}

      {/* ── THE REST OF THE CARRIAGEWAY ────────────────────────────────────────
          Each of these is a real thing on the book, not a suggestion: the dashed rule is
          the road's centre line and the lines recede down it. They are quieter than the
          first because they are further away, and they are still tappable, because a man
          who has dealt with the bumper should be able to walk down the road. */}
      {rest.length ? (
        <ol className="rrws-road">
          {rest.map((entry, index) => (
            <li key={entry.key} className="rrws-road-item" data-tone={entry.tone}>
              <Link to={entry.to} className="rrws-road-link">
                <span className="rrws-road-number" aria-hidden="true">{String(index + 2).padStart(2, '0')}</span>
                <span className="rrws-road-text">
                  <span className="rrws-road-what">{t(entry.what)}</span>
                  <span className="rrws-road-detail">{t(entry.detail)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : null}

      {rule ? <p className="rrws-rule">{t('In this order:')} {t(rule)}</p> : null}
      <span className="rrws-horizon" aria-hidden="true" />
    </section>
  );
}