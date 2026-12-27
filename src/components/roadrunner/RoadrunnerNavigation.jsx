import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { YARD_DOORS } from '@/components/roadrunner/roadrunnerDoors';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useNavSignal from '@/components/roadrunner/useNavSignal';

// ── THE DOCK ───────────────────────────────────────────────────────────────────
// Brian, 27 December: "why does navigation always think old web". Because it was: six
// words in a row on a flat strip of paper, with the one you were standing in underlined
// like a hyperlink from 2004. Nothing on it moved, nothing on it knew anything, and the
// whole thing sat flush against the glass edge like a footer.
//
// A phone's own dock does three things this did not. It FLOATS — a pane of glass held off
// the page, so the page continues underneath it and the tool feels laid over the work
// rather than bolted to the bottom of it. It MOVES — the light travels from the door you
// left to the door you arrived at, in one motion, so the product feels like one object
// being turned rather than six pages being reloaded. And it KNOWS something — one lamp on
// the door that has something to say.
//
// The travel is one CSS variable and one transform: the pane is a six-column grid, the
// light is a sixth of it, and the door you are in sets the column. No measuring, no
// script on every frame, nothing to go wrong on a slow handset.
export default function RoadrunnerNavigation({ current, placement }) {
  const { t } = useRoadrunnerLanguage();
  const { pathname } = useLocation();
  const needsYou = useNavSignal(pathname);

  const indexOf = (door, i) =>
    current ? (current === door.key ? i : -1) : pathname === door.to ? i : -1;
  const here = YARD_DOORS.reduce((found, door, i) => (indexOf(door, i) > -1 ? i : found), -1);

  return (
    <nav className={`rrf-yard-rail rrf-navigation-${placement}`} aria-label={t('Roadrunner navigation')} style={here > -1 ? { '--rr-door': here } : undefined}>
      {placement === 'mobile' ? (
        <span className="rrf-dock-light" aria-hidden="true" style={here > -1 ? undefined : { opacity: 0 }} />
      ) : null}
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
                <span className="rrf-dock-signal" aria-label={t('something needs you')} />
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