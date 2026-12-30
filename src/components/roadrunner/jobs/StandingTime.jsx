import React, { useEffect, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono, condensed } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import {
  WAIT_KINDS,
  openWait,
  closedWaits,
  minutesOf,
  waitWords,
  clockOf,
  spanOf,
  kindWord,
} from '@/components/roadrunner/jobs/standing';

// ── THE FOUR HOURS NOBODY AGREED TO ──────────────────────────────────────────
// A wait is the one thing on a job that costs a driver money without paying him. It is also
// the one thing he never writes down, because when it starts he is being shouted at through a
// window and when it ends he has forgotten the time.
//
// So it is one tap at each end and nothing else: no form, no reason box, no rate. The stamp is
// saved the moment it is pressed, because a man who taps "on the bay" and puts the phone back
// in his pocket must not lose the hour — see the save call below, which is the same one the
// POD uses.
//
// Two stamps, because the two waits are argued about differently: a bay, and a border.
const BIG = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  width: '100%',
  minHeight: 58,
  padding: '12px 15px',
  borderRadius: 5,
  background: 'transparent',
  border: `1px solid ${RR.steel}`,
  color: RR.bone,
  cursor: 'pointer',
  textAlign: 'left',
};

export default function StandingTime({ job, onChange, onSave }) {
  const { t } = useRoadrunnerLanguage();
  const running = openWait(job);
  const done = closedWaits(job);
  const [now, setNow] = useState(() => Date.now());

  // Only while a wait is open: a clock ticking on a page nobody is waiting on is a battery
  // spent for nothing.
  const startedAt = running?.from;
  useEffect(() => {
    if (!startedAt) return undefined;
    const tick = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(tick);
  }, [startedAt]);

  // The stamp is written to the book at the moment of the tap. onChange paints the screen,
  // onSave keeps it — and a save that is refused (a job with no run on it yet) leaves the
  // stamp on the sheet rather than swallowing it.
  const commit = async (next) => {
    onChange(next);
    if (onSave) await onSave(next);
  };

  const start = (kind) =>
    commit({
      ...job,
      waits: [...(job.waits || []), { kind, from: new Date().toISOString(), to: null }],
    });

  const stop = () => {
    const at = new Date().toISOString();
    commit({
      ...job,
      waits: (job.waits || []).map((wait) =>
        wait && wait.from && !wait.to ? { ...wait, to: at } : wait
      ),
    });
  };

  const drop = (from) =>
    commit({ ...job, waits: (job.waits || []).filter((wait) => wait?.from !== from) });

  return (
    <div style={{ marginTop: 18 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 10,
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: RR.amberDim,
          }}
        >
          {t('standing time')}
        </span>
        {running ? (
          <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.1em', color: RR.faint }}>
            {t('since')} {clockOf(running.from)}
          </span>
        ) : null}
      </div>

      {/* ── ONE TAP TO START, ONE TO STOP ──
          The two waits sit side by side as two buttons rather than a choice followed by a
          button, because the man is being shouted at through a window and every extra press
          is a reason not to bother. While one is running there is only ever one button, so a
          thumb in a pocket cannot start a second wait by accident. */}
      {running ? (
        <button type="button" onClick={stop} style={{ ...BIG, borderColor: RR.amber }}>
          <span
            style={{
              fontFamily: condensed,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: '0.02em',
              color: RR.amber,
            }}
          >
            {t(running.kind === 'border' ? 'off the border' : 'off the bay')}
          </span>
          <span style={{ fontFamily: mono, fontSize: 15, fontWeight: 800, color: RR.amber }}>
            {waitWords(minutesOf(running, now))}
          </span>
        </button>
      ) : (
        <div style={{ display: 'flex', gap: 8 }}>
          {WAIT_KINDS.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => start(option.key)}
              style={{ ...BIG, flex: 1, minWidth: 0 }}
            >
              <span style={{ fontFamily: condensed, fontSize: 15.5, fontWeight: 700, letterSpacing: '0.02em' }}>
                {t(option.word)}
              </span>
              <span style={{ fontFamily: mono, fontSize: 13, color: RR.faint }}>+</span>
            </button>
          ))}
        </div>
      )}

      {/* ── A STAMP LEFT RUNNING IS A CLAIM THAT ISN'T TRUE ──
          A man taps "on the bay" and drives off at midnight. Left alone the clock would bill
          his customer for a day and a half of standing, and a false claim is worse than no
          record at all — it is the one thing a haulier cannot argue back from. So the book
          says so plainly and lets him stop it. It never stops a wait itself: only he knows
          when the wagon moved. */}
      {running && minutesOf(running, now) > 12 * 60 ? (
        <p style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.06em', color: RR.amber, margin: '8px 0 0', lineHeight: 1.6 }}>
          {t('this has been running a long time — stop it if the wagon has moved.')}
        </p>
      ) : null}

      {/* The waits already kept on this job, each with the hours worked out from the man's own
          two taps. Quiet, because the figure is the point and the label is not. */}
      {done.length ? (
        <div style={{ marginTop: 8, display: 'grid', gap: 4 }}>
          {done.map((wait) => (
            <div
              key={wait.from}
              style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: mono, fontSize: 11 }}
            >
              <span style={{ color: RR.amber, fontWeight: 700, minWidth: 56 }}>
                {waitWords(minutesOf(wait))}
              </span>
              <span style={{ color: RR.dim, flex: 1, minWidth: 0 }}>
                {t(kindWord(wait.kind))} · {spanOf(wait)}
              </span>
              <button
                type="button"
                onClick={() => drop(wait.from)}
                title={t('take it off')}
                aria-label={t('take it off')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: RR.faint,
                  cursor: 'pointer',
                  fontFamily: mono,
                  fontSize: 14,
                  lineHeight: 1,
                  padding: 4,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      ) : null}

      <p style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.06em', color: RR.faint, margin: '8px 0 0', lineHeight: 1.6 }}>
        {t('two taps, and the book keeps the two times — no rate, no location, nothing sent anywhere. the wait goes onto the invoice with the hours in it and the money left for you.')}
      </p>
    </div>
  );
}