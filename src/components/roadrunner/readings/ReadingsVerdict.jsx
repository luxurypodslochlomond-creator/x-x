import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { asClock, drivingLines, tightest, jobsOnOrAfter, paperBehind } from '@/components/roadrunner/readings/readingsMaths';
import { dayOf } from '@/components/roadrunner/jobs/jobTraffic';

// ── THE ANSWER, BEFORE THE FORM ──────────────────────────────────────────────
// A man opening this at four in the morning wants the verdict, not a worksheet. So the sums
// come first and the numbers that fed them sit underneath, in the same three figures he typed,
// with the rule printed beside each one — a figure whose rule is hidden is a figure he cannot
// argue with, and this book does not do that.
const stateColour = (line) => (line.over ? '#FF5A4E' : line.tight ? RR.amber : RR.signal);

const Head = ({ children }) => <div style={{ ...label, marginBottom: 9 }}>{children}</div>;

export default function ReadingsVerdict({ readings, jobs, narrow, wagon }) {
  const { t } = useRoadrunnerLanguage();
  const lines = drivingLines(readings);
  const worst = tightest(lines);
  const atRisk = wagon ? jobsOnOrAfter(jobs, wagon.due_on) : [];
  const behind = paperBehind(jobs);

  const sentence = worst.over
    ? t('{time} over on {name}', { time: asClock(-worst.left), name: t(worst.name) })
    : worst.tight
      ? t('{name} is what is short: {time} left.', { name: t(worst.name), time: asClock(worst.left) })
      : t('nothing is tight. {name} has the least room, at {time}.', { name: t(worst.name), time: asClock(worst.left) });

  // ── WHICH MOTOR, AND WHICH PAPER ──
  // Two dates were enough to name a thing ("the MOT"). A fleet has an MOT, a test on the
  // trailer, an insurance, an O-licence and a calibration, so the sentence has to say which
  // motor it is about or it is a warning a man cannot act on.
  const subject = wagon ? (wagon.reg ? `${t(wagon.label)} · ${wagon.reg}` : t(wagon.label)) : '';
  const wagonLine = wagon
    ? wagon.days > 0
      ? t('the {name} is due in {days} days, on {date}.', { name: subject, days: wagon.days, date: dayOf(wagon.due_on) })
      : wagon.days === 0
        ? t('the {name} is due today.', { name: subject })
        : t('the {name} was due {days} days ago.', { name: subject, days: Math.abs(wagon.days) })
    : '';

  return (
    <div>
      {/* ── WHAT IS SHORT ── */}
      <div style={{ ...label, marginBottom: 7 }}>{t('what is short')}</div>
      <div
        style={{
          fontFamily: condensed,
          fontSize: narrow ? 19 : 22,
          fontWeight: 800,
          lineHeight: 1.3,
          letterSpacing: '-0.005em',
          color: stateColour(worst),
          maxWidth: '26ch',
        }}
      >
        {sentence}
      </div>

      <div style={{ marginTop: 16 }}>
        {lines.map((line) => {
          const colour = stateColour(line);
          const fill = Math.min(100, (line.used / line.limit) * 100);
          return (
            <div key={line.key} style={{ padding: '10px 0', borderBottom: `1px solid ${RR.steel}` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span
                  style={{
                    flex: 1,
                    minWidth: 0,
                    fontFamily: condensed,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: RR.dim,
                  }}
                >
                  {t(line.name)}
                </span>
                <span style={{ fontFamily: mono, fontSize: 14.5, fontWeight: 800, color: colour }}>
                  {line.over ? `+${asClock(-line.left)}` : asClock(line.left)}
                  <span style={{ fontSize: 8.5, letterSpacing: '0.12em', textTransform: 'uppercase', marginLeft: 5, color: RR.faint }}>
                    {line.over ? t('over') : t('left')}
                  </span>
                </span>
              </div>
              <div style={{ height: 3, marginTop: 8, borderRadius: 2, background: RR.steel }}>
                <div style={{ height: 3, borderRadius: 2, width: `${fill}%`, background: colour, boxShadow: `0 0 8px ${colour}` }} />
              </div>
              <div style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.1em', lineHeight: 1.6, textTransform: 'uppercase', color: RR.faint, marginTop: 7 }}>
                {t(line.rule)}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── THE WAGON ── */}
      {wagonLine ? (
        <div style={{ marginTop: 22 }}>
          <Head>{t('what will stop something first')}</Head>
          <div
            style={{
              fontFamily: condensed,
              fontSize: narrow ? 16 : 18,
              fontWeight: 700,
              lineHeight: 1.45,
              color: wagon.days < 0 ? '#FF5A4E' : wagon.days <= 14 ? RR.amber : RR.bone,
            }}
          >
            {wagonLine}
          </div>
          {atRisk.length ? (
            <div style={{ marginTop: 9, paddingLeft: 11, borderLeft: `2px solid ${RR.amber}`, fontSize: 12.5, lineHeight: 1.6, color: RR.dim }}>
              {t('{count} on the sheet are dated on or after that day — if the wagon is off the road, those are the ones to look at.', { count: atRisk.length })}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* ── WHAT IS BEHIND ON PAPER ──
          The inversion, in two counts: the lamp on the paperwork, never on the man. */}
      {jobs.length ? (
        <div style={{ marginTop: 22 }}>
          <Head>{t('what is behind on paper')}</Head>
          <div style={{ fontFamily: condensed, fontSize: 15, lineHeight: 1.55, color: RR.bone }}>
            {behind.owedPod || behind.unpaid
              ? [
                  behind.owedPod ? t('{count} still owed a POD', { count: behind.owedPod }) : '',
                  behind.unpaid ? t('{count} out and not paid', { count: behind.unpaid }) : '',
                ]
                  .filter(Boolean)
                  .join(' · ')
              : t('nothing behind on paper.')}
          </div>
        </div>
      ) : null}
    </div>
  );
}