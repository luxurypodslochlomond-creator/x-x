import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { YARD_DOORS } from '@/components/roadrunner/roadrunnerDoors';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { SCORE_WORDS } from '@/components/roadrunner/railScores';
import useNavSignal from '@/components/roadrunner/useNavSignal';
import useNarrow from '@/components/roadrunner/useNarrow';

// Keep the working destinations visible, with one navigation and one book signal.
// ── AND THE SCORE ON EACH DOOR ───────────────────────────────────────────────
// The number is the count of what is still open behind that door, read off the book itself.
// Nothing is shown at zero: a door with nothing behind it is a clean door, and a badge that
// is always lit is a badge nobody reads. The figure is the door's own room, so it can never
// disagree with the page it opens.
export default function RoadrunnerNavigation({ current }) {
  const { t } = useRoadrunnerLanguage();
  const { pathname } = useLocation();
  const narrow = useNarrow(760);
  const placement = narrow ? 'mobile' : 'desktop';
  const scores = useNavSignal(pathname);
  // A room that lives inside a door lights that door, so a man in the archive can still see
  // where he is: the papers are behind the invoices, and the rail says so.
  const here = YARD_DOORS.findIndex((door) =>
    current
      ? current === door.key || (door.also || []).includes(current)
      : pathname === door.to || (door.also || []).some((path) => pathname === path),
  );

  return (
    <nav className={`rrf-yard-rail rrf-navigation-${placement}`} aria-label={t('Roadrunner navigation')}>
      {YARD_DOORS.map(({ key, label, gloss, to, Mark }, i) => {
        const isHere = here === i;
        const score = Number(scores?.[key]) || 0;
        const said = SCORE_WORDS[key] ? t(SCORE_WORDS[key], { count: score }) : '';
        return (
          <Link
            key={key}
            to={to}
            className={isHere ? 'is-here' : undefined}
            aria-current={isHere ? 'page' : undefined}
            aria-label={score > 0 ? `${t(label)} · ${said}` : undefined}
          >
            <span className="rrf-door-mark">
              <Mark size={26} tone="currentColor" />
              {score > 0 ? (
                <span className="rrf-door-score" aria-hidden="true">
                  {score > 99 ? '99+' : score}
                </span>
              ) : null}
            </span>
            <span className="rrf-yard-label">{t(label)}</span>
            <span className="rrf-yard-gloss">{t(gloss)}</span>
          </Link>
        );
      })}
    </nav>
  );
}