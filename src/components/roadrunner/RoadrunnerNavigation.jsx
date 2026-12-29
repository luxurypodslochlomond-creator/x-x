import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { YARD_DOORS } from '@/components/roadrunner/roadrunnerDoors';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useNavSignal from '@/components/roadrunner/useNavSignal';
import useNarrow from '@/components/roadrunner/useNarrow';

// Keep the working destinations visible, with one navigation and one book signal.
export default function RoadrunnerNavigation({ current }) {
  const { t } = useRoadrunnerLanguage();
  const { pathname } = useLocation();
  const narrow = useNarrow(760);
  const placement = narrow ? 'mobile' : 'desktop';
  const needsYou = useNavSignal(pathname);
  const here = YARD_DOORS.findIndex((door) => current ? current === door.key : pathname === door.to);

  return (
    <nav className={`rrf-yard-rail rrf-navigation-${placement}`} aria-label={t('Roadrunner navigation')}>
      {YARD_DOORS.map(({ key, label, gloss, to, Mark }, i) => {
        const isHere = here === i;
        return (
          <Link
            key={key}
            to={to}
            className={isHere ? 'is-here' : undefined}
            aria-current={isHere ? 'page' : undefined}
          >
            <span className="rrf-door-mark">
              <Mark size={26} tone="currentColor" />
              {key === 'digestion' && needsYou ? (
                <span className="rrf-dock-signal" role="img" aria-label={t('something needs you')} />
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