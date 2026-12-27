import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { papersStopped, STOP_LAMP, STOP_WORDS } from '@/components/roadrunner/jobs/nothingMissed';

// ── NOTHING MISSED ───────────────────────────────────────────────────────────
// One band, read off the sheet, saying where every unpaid paper has stopped and how long it has
// been stopped there. It sits above the list because it is the only line on this page that
// answers the question a man actually has at seven in the morning: what is holding my money up.
//
// It is not a dashboard and it has no figures of its own. Every word in it comes from the ticks
// already on the sheet and from whether a photograph is on this phone, so it cannot drift out of
// agreement with the paperwork underneath it. Tap a line and the job opens.
//
// Four lines, then the rest on request — a register that shows everything at once is a wall, and
// a wall is what a man scrolls past. The oldest is always first, because the oldest is the one
// that has cost the most.
const SHOWN = 4;

const ageWords = (days, t) => {
  if (days === null || days === undefined) return '';
  if (days <= 0) return t('today');
  if (days === 1) return t('yesterday');
  return t('{days} days ago', { days });
};

export default function NothingMissed({ jobs = [], podIds, onOpen, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const [all, setAll] = useState(false);
  const stopped = papersStopped(jobs, podIds);

  // Nothing on the sheet yet: the band has no opinion, and a page that says "all clear" about an
  // empty book is telling a man something it cannot know.
  if (jobs.length === 0) return null;

  const shown = all ? stopped : stopped.slice(0, SHOWN);

  return (
    <div
      style={{
        marginBottom: 16,
        border: `1px solid ${RR.steel}`,
        borderLeft: `3px solid ${stopped.length ? STOP_LAMP[stopped[0].key] : '#5FB894'}`,
        background: RR.panel,
        borderRadius: 3,
        padding: '11px 12px 4px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: stopped.length ? 6 : 8 }}>
        <span style={{ ...mono, flex: 1, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(245,242,234,0.45)' }}>
          {t('nothing missed')}
        </span>
        <span
          style={{
            ...mono,
            fontSize: 9,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: stopped.length ? STOP_LAMP[stopped[0].key] : '#5FB894',
          }}
        >
          {stopped.length ? t('{count} stopped', { count: stopped.length }) : t('all clear')}
        </span>
      </div>

      {stopped.length === 0 ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '2px 0 8px' }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: '#5FB894', flexShrink: 0 }} />
          <span style={{ fontSize: 12.5, lineHeight: 1.5, color: 'rgba(245,242,234,0.7)' }}>
            {t('every paper on the sheet is where it should be.')}
          </span>
        </div>
      ) : (
        <>
          {shown.map(({ job, key, days }) => (
            <button
              key={job.id}
              type="button"
              onClick={() => onOpen(job)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 9,
                width: '100%',
                padding: '7px 0',
                background: 'transparent',
                border: 'none',
                borderTop: `1px solid rgba(245,242,234,0.07)`,
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: 99, background: STOP_LAMP[key], flexShrink: 0, marginTop: 6 }} />
              <span style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: condensed,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: RR.bone,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {job.job_no || t('a job with no number')}
                  {job.customer ? ` · ${job.customer}` : ''}
                  {job.vehicle_reg ? ` · ${job.vehicle_reg}` : ''}
                </span>
                <span style={{ display: 'block', fontSize: 12.5, lineHeight: 1.45, color: 'rgba(245,242,234,0.62)', marginTop: 2 }}>
                  {t(STOP_WORDS[key])}
                </span>
              </span>
              {days !== null ? (
                <span style={{ ...mono, fontSize: 10, letterSpacing: '0.06em', color: 'rgba(245,242,234,0.4)', flexShrink: 0, marginTop: 3 }}>
                  {days > 0 ? `${days}d` : t('today')}
                </span>
              ) : null}
            </button>
          ))}

          {stopped.length > SHOWN ? (
            <button
              type="button"
              onClick={() => setAll((value) => !value)}
              style={{
                display: 'block',
                width: '100%',
                padding: '8px 0 9px',
                background: 'transparent',
                border: 'none',
                borderTop: `1px solid rgba(245,242,234,0.07)`,
                textAlign: 'left',
                cursor: 'pointer',
                ...mono,
                fontSize: 9.5,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: RR.amber,
              }}
            >
              {all ? t('just the oldest four') : t('all {count}', { count: stopped.length })}
            </button>
          ) : (
            <div style={{ height: 6 }} />
          )}
        </>
      )}

      {/* ── AND THE WHOLE BOOK, READ TOGETHER ────────────────────────────────
          This band sees the sheet and nothing else, which is exactly as far as it should go: a
          paper that has stopped is a fact about a job. The money it is holding up, the date that
          will take the motor off the road and the customer who owes on three tickets at once are
          facts about the whole book, and they are read in one room. One line, so the door is
          found without the band turning into a menu. */}
      <Link
        to="/roadrunner/digestion"
        style={{
          ...mono,
          display: 'block',
          padding: '8px 0 9px',
          borderTop: `1px solid rgba(245,242,234,0.07)`,
          fontSize: 9.5,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'rgba(245,242,234,0.45)',
          textDecoration: 'none',
        }}
      >
        {t('the digestion')} →
      </Link>
    </div>
  );
}