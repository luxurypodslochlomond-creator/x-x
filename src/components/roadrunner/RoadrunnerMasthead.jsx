import React from 'react';
import { Link } from 'react-router-dom';
import RoadrunnerBadge from './RoadrunnerBadge';
import { BookMark, PaperMark } from './RoadrunnerMarks';
import useTruckHorn from '@/hooks/useTruckHorn';
import { RR } from './roadrunnerBrand';
import { mono } from './roadrunnerUi';

const items = [
  { key: 'book', label: 'the book', to: '/roadrunner', Mark: BookMark },
  { key: 'terms', label: 'the rules', to: '/RoadrunnerTerms', Mark: PaperMark },
];

const wordmark = {
  fontFamily: mono,
  fontWeight: 800,
  fontSize: 13,
  letterSpacing: '0.2em',
  background: 'linear-gradient(180deg,#FFFFFF 0%,#C9CED3 40%,#767C82 56%,#E8EBEE 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  lineHeight: 1,
};

export default function RoadrunnerMasthead({ current, narrow }) {
  const honk = useTruckHorn();

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: 'rgba(11,12,14,0.94)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${RR.steel}`,
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: narrow ? '8px 11px' : '9px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: narrow ? 8 : 12,
        }}
      >
        <button
          type="button"
          onClick={honk}
          title="Give it a honk"
          aria-label="Honk the horn"
          style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', lineHeight: 0 }}
        >
          <RoadrunnerBadge size={narrow ? 27 : 31} />
        </button>

        {!narrow ? <span style={wordmark}>ROADRUNNER</span> : null}

        <div style={{ flex: 1 }} />

        <nav style={{ display: 'flex', gap: narrow ? 2 : 5 }}>
          {items.map(({ key, label, to, Mark }) => {
            const active = current === key;
            return (
              <Link
                key={key}
                to={to}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: narrow ? 5 : 7,
                  padding: narrow ? '6px 7px' : '7px 11px',
                  borderRadius: 4,
                  textDecoration: 'none',
                  fontFamily: mono,
                  fontSize: narrow ? 9.5 : 10.5,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: active ? RR.cab : 'rgba(245,242,234,0.62)',
                  background: active ? RR.amber : 'transparent',
                  border: `1px solid ${active ? RR.amber : 'rgba(255,255,255,0.1)'}`,
                }}
              >
                <Mark size={narrow ? 13 : 15} tone={active ? RR.cab : RR.amberDim} />
                {label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/"
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.16em',
            color: 'rgba(245,242,234,0.38)',
            textDecoration: 'none',
            paddingLeft: narrow ? 6 : 10,
            borderLeft: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          UF51
        </Link>
      </div>
    </div>
  );
}