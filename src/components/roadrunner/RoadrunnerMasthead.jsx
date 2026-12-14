import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerBadge from './RoadrunnerBadge';
import RoadrunnerWordmark from './RoadrunnerWordmark';
import RoadSign from './RoadSign';
import { BookMark, PaperMark } from './RoadrunnerMarks';
import useTruckHorn from '@/hooks/useTruckHorn';
import { RR } from './roadrunnerBrand';
import { condensed } from './roadrunnerUi';

const items = [
  { key: 'book', label: 'the book', to: '/roadrunner', Mark: BookMark },
  { key: 'terms', label: 'the rules', to: '/RoadrunnerTerms', Mark: PaperMark },
];

// The masthead is a gantry. The sign is lit, the plate you are standing at is the
// green one, and the edge of the whole thing is a tube you can see burning.
export default function RoadrunnerMasthead({ current, narrow }) {
  const honk = useTruckHorn();

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        // A blurred backdrop on a sticky bar is the single most expensive thing you can
        // put on a phone: every scrolled pixel is re-blurred, and the whole page feels
        // like it is dragging. It is a solid bar on a handset instead, which nobody can
        // tell apart from the blur because the bar is already 94% solid.
        background: narrow ? RR.cab : 'rgba(11,12,14,0.94)',
        backdropFilter: narrow ? undefined : 'blur(12px)',
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: narrow ? '9px 12px' : '11px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: narrow ? 9 : 14,
        }}
      >
        <button
          type="button"
          onClick={honk}
          title="Give it a honk"
          aria-label="Honk the horn"
          style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            lineHeight: 0,
            filter: `drop-shadow(0 0 12px ${RR.glow})`,
          }}
        >
          <RoadrunnerBadge size={narrow ? 26 : 30} />
        </button>

        <RoadrunnerWordmark size={narrow ? 11 : 14} />

        <div style={{ flex: 1 }} />

        <nav style={{ display: 'flex', gap: narrow ? 4 : 6 }}>
          {items.map(({ key, label, to, Mark }) => {
            const active = current === key;
            return (
              <Link key={key} to={to} style={{ textDecoration: 'none', display: 'inline-flex' }}>
                <RoadSign tone={active ? 'primary' : 'dark'} lit={active} size={narrow ? 'sm' : 'md'}>
                  {!narrow ? <Mark size={13} tone={active ? RR.signWhite : RR.amberDim} /> : null}
                  {label}
                </RoadSign>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/"
          style={{
            fontFamily: condensed,
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: '0.2em',
            color: RR.faint,
            textDecoration: 'none',
            paddingLeft: narrow ? 7 : 11,
            borderLeft: '1px solid rgba(255,255,255,0.14)',
          }}
        >
          UF51
        </Link>
      </div>

      {/* the tube under the gantry — the sign is on, and this is the edge of it */}
      <div
        style={{
          height: 1,
          background: RR.neon,
          opacity: 0.8,
          boxShadow: `0 0 8px ${RR.glow}, 0 0 22px ${RR.glowWide}`,
        }}
      />
    </div>
  );
}