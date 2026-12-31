import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mono, condensed } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { readNeeds } from '@/components/roadrunner/needs/needsYou';

// ── THREE THINGS, AND THEN SHUT UP ────────────────────────────────────────────
// A band, not a page: the worst three things in the book, on the screen a man opens first,
// each one a tap away from the record it came from. It renders nothing at all when there is
// nothing to say, because a box that is always there is a box that stops being read.
//
// It takes the cab's own ground rather than a palette of its own, so it is the same instrument
// in the dark cab and on the paper handset — the two places a man actually looks at it.
const MAX = 3;

export default function NeedsYou({ ground }) {
  const { t } = useRoadrunnerLanguage();
  const [needs, setNeeds] = useState(null);

  useEffect(() => {
    let active = true;
    readNeeds()
      .then((found) => {
        if (active) setNeeds((found || []).slice(0, MAX));
      })
      .catch(() => {
        if (active) setNeeds([]);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!needs || !needs.length) return null;

  return (
    <section style={{ border: `1px solid ${ground.rule}`, background: ground.panel }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 8,
          padding: '9px 12px 7px',
          borderBottom: `1px solid ${ground.rule}`,
        }}
      >
        <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.2em', textTransform: 'uppercase', color: ground.faint }}>
          {t('needs you')}
        </span>
        <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.2em', color: ground.accent }}>
          {needs.length}
        </span>
      </div>

      {needs.map((need) => {
        const ink = need.tone === 'stop' ? 'rgb(var(--rr-ui-stop))' : ground.accent;
        return (
          <Link
            key={need.id}
            to={need.to}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '11px 12px',
              borderTop: `1px solid ${ground.rule}`,
              textDecoration: 'none',
              color: ground.ink,
            }}
          >
            <span aria-hidden="true" style={{ width: 3, alignSelf: 'stretch', minHeight: 26, background: ink, flex: '0 0 auto' }} />
            <span style={{ minWidth: 0, flex: 1 }}>
              <span
                style={{
                  display: 'block',
                  fontFamily: condensed,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  lineHeight: 1.15,
                  color: ground.ink,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {t(need.head)}
              </span>
              <span
                style={{
                  display: 'block',
                  marginTop: 3,
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: ground.faint,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {need.sub}
              </span>
            </span>
            <span aria-hidden="true" style={{ fontFamily: mono, fontSize: 14, color: ground.faint }}>
              ›
            </span>
          </Link>
        );
      })}
    </section>
  );
}