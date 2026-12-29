import React from 'react';
import { Link } from 'react-router-dom';
import useWorkRecord from '@/components/roadrunner/front/useWorkRecord';
import RecordStamp from '@/components/roadrunner/front/RecordStamp';
import FirstRun from '@/components/roadrunner/front/FirstRun';
import TodaysMoney from '@/components/roadrunner/front/TodaysMoney';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { useSiteLanguage } from '@/components/shared/SiteLanguage';

const stages = [
  { key: 'paper', label: 'PODs to collect', to: '/roadrunner/jobs', edge: 'M69 69a157 157 0 0 1 222 0' },
  { key: 'price', label: 'Invoices to send', to: '/roadrunner/book', edge: 'M23 188a157 157 0 0 0 120 145' },
  { key: 'money', label: 'Awaiting payment', to: '/roadrunner/book', edge: 'M337 188a157 157 0 0 1-120 145' },
];

export default function WorkRecord() {
  const read = useWorkRecord();
  const { t } = useRoadrunnerLanguage();
  const { chosen } = useSiteLanguage();
  const date = new Date();
  const centre = read?.hasRecords ? { to: '/roadrunner/digestion', text: 'next' } : { to: '/roadrunner/jobs', text: 'open jobs' };
  return (
    <section className="rr-record-day" aria-labelledby="rr-work-record-title">
      <div className="rr-record-dateline"><time dateTime={date.toISOString()}>{date.toLocaleDateString(chosen || 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</time><span>{t('on this phone')}</span></div>
      <h2 id="rr-work-record-title">{t('Work record')}</h2>
      {/* ── AN EMPTY BOOK IS NOT A READING ───────────────────────────────────────
          A dial with three dashes in it is an instrument reading nothing, shown to the one
          man who has nothing in it yet. When the book is empty the page asks him for the
          first three things instead; the dial is kept for when there is something to read. */}
      {read && !read.hasRecords ? <FirstRun /> : (
      <>
      <div className="rr-record-disc" aria-busy={!read}>
        <svg className="rr-record-disc-drawing" viewBox="0 0 360 360" fill="none" aria-hidden="true">
          <circle cx="180" cy="180" r="176" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="180" cy="180" r="165" className="rr-record-disc-rule" />
          <path d="M27 92l153 88 153-88M180 180v176" className="rr-record-disc-rule" />
          {stages.map(({ key, edge }) => <path key={key} d={edge} className={`rr-record-edge${read?.[key] ? ' is-waiting' : ''}`} />)}
        </svg>
        {stages.map(({ key, label, to }) => {
          const count = read?.[key];
          const clear = read?.hasRecords && !count;
          const value = !read ? '…' : !read.hasRecords ? '—' : clear ? t('None waiting') : String(count);
          return (
            <Link key={key} to={to} className={`rr-record-sector rr-record-sector--${key}${count ? ' is-waiting' : ''}`} aria-label={`${t(label)}: ${value}`}>
              <RecordStamp kind={key} />
              <strong className={`rr-record-count${clear ? ' rr-record-count--clear' : ''}`}>{value}</strong>
              <span className="rr-record-stage">{t(label)}</span>
              {key === 'money' && read?.late > 0 && <span className="rr-record-late">{t('{n} past due', { n: read.late })}</span>}
            </Link>
          );
        })}
        <Link className="rr-record-centre" to={centre.to}>{t(centre.text)}<span aria-hidden="true">↗</span></Link>
      </div>
      <p className="rr-record-caption" role={!read ? 'status' : undefined}>{!read ? t('Reading the book…') : t('From jobs and invoices on this phone. Tap a stage to open its records.')}</p>
      {/* ── AND WHY THEY HAVE NOT BEEN PAID ──────────────────────────────────────
          The dial counts. This says what each one is waiting for, worst first, read from
          the ticket itself. It is silent when there is nothing wrong. */}
      <TodaysMoney />
      </>
      )}
    </section>
  );
}