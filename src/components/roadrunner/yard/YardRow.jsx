import React from 'react';

// ── ONE MAN'S ROAD, READ AT A GLANCE ─────────────────────────────────────────
// The card answers four questions in the order a keeper asks them: who, where, what is still
// owed, and when did this phone last speak. The last one is the honest one — a board that
// shows a man as fine because nothing has changed since six this morning is worse than a board
// that is empty, so silence is printed as silence and never as green.
const INKS = {
  red: 'rgb(var(--record-red))',
  amber: 'rgb(var(--record-ochre))',
  green: 'rgb(var(--record-botanical))',
  off: 'rgb(var(--record-muted))',
};

const minutesSince = (stamp, now) => {
  const then = new Date(stamp || 0).getTime();
  if (!Number.isFinite(then) || !then) return Infinity;
  return Math.max(0, Math.round((new Date(now).getTime() - then) / 60000));
};

const spoken = (minutes) => {
  if (minutes === Infinity) return 'never heard from this phone';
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

function Tick({ on, label }) {
  return (
    <span
      className="text-[11px] uppercase tracking-[0.14em]"
      style={{ color: on ? 'rgb(var(--record-ink))' : 'rgb(var(--record-muted))', opacity: on ? 1 : 0.55 }}
    >
      {on ? '✓' : '·'} {label}
    </span>
  );
}

export default function YardRow({ road, now }) {
  const minutes = minutesSince(road.seen_at, now);
  // Two hours of silence is not a fault, it is a man driving — but past two hours the office
  // has to be able to tell the difference between a quiet cab and a dead phone, so the card
  // stops claiming to know and says when it last heard instead.
  const quiet = minutes > 120;
  const ink = quiet ? 'rgb(var(--record-muted))' : INKS[road.lamp] || INKS.off;

  return (
    <article className="rounded-sm border border-record-ink/15 bg-record-bone/70 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-base font-bold text-record-ink">
            {road.driver || 'The book on the phone'}
          </p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-record-muted">
            {road.vehicle || 'no motor typed'}
            {road.jobs_today ? ` · ${road.jobs_today} on today` : ' · nothing on today'}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ background: ink, boxShadow: quiet ? 'none' : `0 0 0 3px ${ink}22` }}
        />
      </div>

      {road.job_no || road.from || road.to ? (
        <div className="mt-3 border-t border-record-ink/10 pt-3">
          <p className="text-[11px] uppercase tracking-[0.16em] text-record-muted">
            {road.job_no ? `Job ${road.job_no}` : 'On the road'}
          </p>
          <p className="mt-1 truncate text-sm text-record-ink">
            {[road.from, road.to].filter(Boolean).join('  →  ') || 'no run written down'}
          </p>
        </div>
      ) : (
        <p className="mt-3 border-t border-record-ink/10 pt-3 text-sm text-record-muted">
          Nothing written on the sheet yet today.
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-record-ink/10 pt-3">
        <Tick on={road.pod} label="POD" />
        <Tick on={road.invoiced} label="Invoice" />
        <Tick on={road.paid} label="Paid" />
        <span className="ml-auto text-[11px] uppercase tracking-[0.14em] text-record-muted">
          {quiet && road.seen_at ? `silent since ${clockOf(road.seen_at)}` : spoken(minutes)}
        </span>
      </div>
    </article>
  );
}