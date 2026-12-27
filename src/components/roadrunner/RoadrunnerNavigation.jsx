import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { YARD_DOORS } from '@/components/roadrunner/roadrunnerDoors';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerNavigation({ current, placement }) {
  const { t } = useRoadrunnerLanguage();
  const { pathname } = useLocation();
  return (
    <nav className={`rrf-yard-rail rrf-navigation-${placement}`} aria-label={t('the yard')}>
      {YARD_DOORS.map(({ key, label, gloss, to, Mark }) => {
        const here = current ? current === key : pathname === to;
        return (
          <Link key={key} to={to} className={here ? 'is-here' : undefined} aria-current={here ? 'page' : undefined}>
            <Mark size={26} tone="currentColor" />
            <span className="rrf-yard-label">{t(label)}</span>
            <span className="rrf-yard-gloss">{t(gloss)}</span>
          </Link>
        );
      })}
    </nav>
  );
}