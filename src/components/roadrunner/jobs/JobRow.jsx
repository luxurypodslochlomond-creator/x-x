import React from 'react';
import { RR, statusInk } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { jobStage, dayOf } from '@/components/roadrunner/jobs/jobTraffic';
import { clockOf } from '@/components/roadrunner/jobs/standing';
import StageTrace from '@/components/roadrunner/StageTrace';

// ── ONE JOB ON THE SHEET ─────────────────────────────────────────────────────
// Read left to right the way the paper is read: the number, the day it came in, the run, then
// the lamp that says how far along it is. The whole row is the way in — a man in a cab should
// not have to find a small word to press.
export default function JobRow({ job, onOpen }) {
  const { t } = useRoadrunnerLanguage();
  const stage = jobStage(job);

  // ── WHAT THE MAN IN THE CAB ALREADY TICKED ───────────────────────────────────
  // The cab has two ticks of its own — loaded, and through the border — and until now they
  // were written to the book and read by nothing but the cab itself. That is a fact recorded
  // and never read, which is the same as a fact not recorded: the office was still ringing to
  // ask whether a wagon was under a load. They appear here with the time they were ticked,
  // because "loaded" with no clock on it is a memory by the afternoon.
  //
  // They sit under the route and not in the lamp row, on purpose. The lamp is what the run is
  // owed — a POD, an invoice, the money — and it is read from jobStage() alone. Loading a wagon
  // does not pay a bill, so it must never move that light.
  const driven = [
    job.loaded ? `${t('loaded')}${job.loaded_at ? ` ${clockOf(job.loaded_at)}` : ''}` : '',
    job.border_cleared
      ? `${t('cleared')}${job.border_cleared_at ? ` ${clockOf(job.border_cleared_at)}` : ''}`
      : '',
  ].filter(Boolean);

  return (
    <button
      type="button"
      onClick={() => onOpen(job)}
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        background: 'transparent',
        border: 'none',
        borderBottom: `1px solid ${RR.steel}`,
        padding: '13px 2px',
        cursor: 'pointer',
        color: RR.bone,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 12.5, letterSpacing: '0.03em', color: RR.amber }}>
          {job.job_no}
        </span>
        <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.12em', color: RR.faint }}>
          {dayOf(job.date_accepted)}
        </span>
        {/* Whose job it is, when it is not the hand holding the phone. Left off a book with
            one driver, so nothing appears on the sheet that was not already there. */}
        {job.driver ? (
          <span
            style={{
              fontFamily: condensed,
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: RR.amberDim,
            }}
          >
            {job.driver}
          </span>
        ) : null}
        {/* The motor, when one was named. Quiet and beside the hand that drove it, because on a
            five-truck book the two words a man scans for are who and which. Nothing appears on a
            one-wagon book where the field was never filled in. */}
        {job.vehicle_reg || job.trailer_reg ? (
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: RR.dim }}>
            {[job.vehicle_reg, job.trailer_reg].filter(Boolean).join(' + ')}
          </span>
        ) : null}
        <span style={{ flex: 1, minWidth: 0 }} />
        <StageTrace stage={stage.key} width={34} />
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.13em', textTransform: 'uppercase', color: statusInk[stage.lamp] }}>
          {t(stage.word)}
        </span>
      </div>

      <div style={{ fontFamily: condensed, fontSize: 15.5, fontWeight: 700, letterSpacing: '0.01em', marginTop: 6, lineHeight: 1.3 }}>
        {job.from || '—'} <span style={{ color: RR.amberDim }}>→</span> {job.to || '—'}
      </div>

      {job.via ? (
        <div style={{ fontFamily: condensed, fontSize: 12.5, color: RR.faint, marginTop: 3 }}>
          {t('via')} {job.via}
        </div>
      ) : null}

      {/* The cab's own two ticks, in the order the day happens. Absent on a job nobody has
          driven yet, so a fresh sheet does not grow two empty labels on every line. */}
      {driven.length ? (
        <div
          style={{
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: RR.amberDim,
            marginTop: 6,
          }}
        >
          {driven.join(' · ')}
        </div>
      ) : null}

      {/* ── THE THREE WORDS CAME OFF EVERY ROW ──────────────────────────────────
          POD · INVOICE · PAID was printed on every line of the sheet, dim, identical, row
          after row — three labels a man reads once and then has to skip, on the one screen
          where his thumb is doing the work. The rail above says the same thing and says it
          differently on every job, so the row keeps the customer's name and nothing else. */}
      {job.customer ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginTop: 9 }}>
          <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.dim }}>
            {job.customer}
          </span>
        </div>
      ) : null}
    </button>
  );
}