import React from 'react';
import { YARD, card, small, numberFont, plateFont } from '@/components/roadrunner/yard/yardInk';

// ── ONE MAN'S ROAD, READ AT A GLANCE ─────────────────────────────────────────
// The card answers four questions in the order a keeper asks them: who, where, what is still
// owed, and when did this phone last speak. The last one is the honest one — a board that
// shows a man as fine because nothing has changed since six this morning is worse than a board
// that is empty, so silence is printed as silence and never as green.
//
// Set on the same dark plate as the rest of the yard: one line for the name, one for the run,
// one for the ticks. A keeper reads it from a step back, not by leaning in.
const INKS = {
  red: YARD.stop,
  amber: YARD.warn,
  green: YARD.good,
  off: YARD.faint,
};

const minutesSince = (stamp, now) => {
  const then = new Date(stamp || 0).getTime();
  if (!Number.isFinite(then) || !then) return Infinity;
  return Math.max(0, Math.round((new Date(now).getTime() - then) / 60000));
};

const spoken = (minutes) => {
  if (minutes === Infinity) return 'never heard';
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  return `${Math.floor(hours / 24)} days ago`;
};

const clockOf = (stamp) => {
  const at = new Date(stamp || 0);
  if (Number.isNaN(at.getTime())) return '';
  return at.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
};

function Tick({ on, label: word }) {
  return (
    <span style={{ ...small, color: on ? YARD.ink : YARD.faint, opacity: on ? 1 : 0.6 }}>
      {on ? '✓' : '·'} {word}
    </span>
  );
}

export default function YardRow({ road, now }) {
  const minutes = minutesSince(road.seen_at, now);
  // Two hours of silence is not a fault, it is a man driving — but past two hours the office
  // has to be able to tell the difference between a quiet cab and a dead phone, so the card
  // stops claiming to know and says when it last heard instead.
  const quiet = minutes > 120;
  const ink = quiet ? YARD.faint : INKS[road.lamp] || INKS.off;

  return (
    <article style={card}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <p
            style={{
              fontFamily: plateFont,
              fontSize: 20,
              lineHeight: 1.1,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              color: YARD.ink,
              margin: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {road.driver || 'The book on the phone'}
          </p>
          <p style={{ ...small, color: YARD.faint, marginTop: 4 }}>
            {road.vehicle || 'no motor'}
            {road.jobs_today ? ` · ${road.jobs_today} today` : ' · none today'}
          </p>
        </div>
        <span
          aria-hidden="true"
          style={{
            marginTop: 5,
            height: 10,
            width: 10,
            flexShrink: 0,
            borderRadius: 99,
            background: ink,
            boxShadow: quiet ? 'none' : `0 0 0 4px ${ink}22`,
          }}
        />
      </div>

      <div style={{ marginTop: 12, borderTop: `1px solid ${YARD.steel}`, paddingTop: 10 }}>
        {road.job_no || road.from || road.to ? (
          <>
            <p style={{ ...small, color: YARD.amberDim }}>{road.job_no ? `Job ${road.job_no}` : 'On the road'}</p>
            <p
              style={{
                fontFamily: numberFont,
                fontSize: 13,
                color: YARD.dim,
                margin: '4px 0 0',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {[road.from, road.to].filter(Boolean).join('  →  ') || 'no run written down'}
            </p>
          </>
        ) : (
          <p style={{ ...small, color: YARD.faint }}>Nothing written yet today</p>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '4px 16px',
          marginTop: 10,
          borderTop: `1px solid ${YARD.steel}`,
          paddingTop: 10,
        }}
      >
        <Tick on={road.pod} label="POD" />
        <Tick on={road.invoiced} label="Invoice" />
        <Tick on={road.paid} label="Paid" />
        <span style={{ ...small, color: YARD.faint, marginLeft: 'auto' }}>
          {quiet && road.seen_at ? `silent since ${clockOf(road.seen_at)}` : spoken(minutes)}
        </span>
      </div>
    </article>
  );
}