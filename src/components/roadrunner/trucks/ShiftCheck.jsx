import React, { useState } from 'react';
import { condensed, fieldPaper, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import {
  CHECK_ITEMS,
  checkedToday,
  faultWords,
  latestCheck,
  stampCheck,
  timeWords,
} from '@/components/roadrunner/trucks/checks';
import { raiseDefects } from '@/components/roadrunner/trucks/defects';

// ── THE WALK ROUND, ON THE WAGON'S OWN PAGE ──────────────────────────────────
// Two states and no third one. Either it has been looked at today, and the page says when
// and what was found — or it has not, and the page says that plainly and offers one button.
//
// The button is not "start a check": it opens the nine chips already set to fine, because
// the honest default of a walk round is that nothing is wrong, and making a man tap nine
// times to say so is how a daily check becomes a weekly one. He taps only what is wrong.
export default function ShiftCheck({ vehicle, onStamp }) {
  const { t } = useRoadrunnerLanguage();
  const [open, setOpen] = useState(false);
  const [wrong, setWrong] = useState([]);
  const [note, setNote] = useState('');

  const last = latestCheck(vehicle);
  const done = checkedToday(vehicle);
  const found = faultWords(last?.faults || []);

  const flip = (key) =>
    setWrong((held) => (held.includes(key) ? held.filter((item) => item !== key) : [...held, key]));

  // ── THE STAMP RAISES THE WORK ──
  // One press does two things, because a driver will never do them separately: it records
  // that he looked, and it puts what he found in front of somebody as an open defect. A
  // fault that is only a sentence under a stamp is a fault nobody fixes.
  const stamp = () => {
    const stamped = stampCheck(vehicle, { faults: wrong, note });
    if (onStamp(raiseDefects(stamped, { faults: wrong, note })) === false) return;
    setOpen(false);
    setWrong([]);
    setNote('');
  };

  const chip = (on) => ({
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: 40,
    padding: '0 12px',
    borderRadius: 2,
    border: `1px solid ${on ? '#B3261E' : 'rgba(18,19,15,0.22)'}`,
    background: on ? 'rgba(179,38,30,0.07)' : 'rgba(255,255,255,0.62)',
    color: on ? '#8A2A0E' : 'rgba(18,19,15,0.62)',
    fontFamily: condensed,
    fontSize: 12.5,
    fontWeight: 800,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    cursor: 'pointer',
    textAlign: 'left',
  });

  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8C5A1E', flex: 1 }}>
          {t('the walk round')}
        </span>
        <span
          style={{
            fontFamily: mono,
            fontSize: 9.5,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: done ? '#336B38' : 'rgba(18,19,15,0.42)',
          }}
        >
          {done ? `${t('checked')} ${timeWords(last.at)}` : t('not checked today')}
        </span>
      </div>

      {/* ── WHAT WAS FOUND, WHERE IT IS STILL READABLE ──
          A check with a fault in it is the only kind worth keeping. It stays on the page
          after the stamp, in the stop ink, with his own sentence under it — so the thing he
          noticed at half five is still there at dinner time, and the fitter can read it. */}
      {!open && done && last ? (
        <div style={{ marginTop: 9 }}>
          {found.length ? (
            <>
              <p style={{ margin: 0, fontFamily: condensed, fontSize: 14, fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#8A2A0E', lineHeight: 1.5 }}>
                {found.join(' · ')}
              </p>
              {last.note ? (
                <p style={{ margin: '5px 0 0', fontSize: 13.5, lineHeight: 1.6, color: 'rgba(18,19,15,0.72)' }}>{last.note}</p>
              ) : null}
            </>
          ) : (
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'rgba(18,19,15,0.62)' }}>
              {t('nothing found')}
            </p>
          )}
          <button type="button" onClick={() => setOpen(true)} style={{ ...chip(false), marginTop: 10 }}>
            {t('check it again')}
          </button>
        </div>
      ) : null}

      {!open && !done ? (
        <div style={{ marginTop: 9 }}>
          <button type="button" onClick={() => setOpen(true)} style={{ ...chip(false), minHeight: 44, borderColor: 'rgba(18,19,15,0.34)' }}>
            {t('walk round it — 30 seconds')}
          </button>
          <p style={{ margin: '7px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', lineHeight: 1.7, textTransform: 'uppercase', color: 'rgba(18,19,15,0.4)' }}>
            {t('kept on this phone. nothing is tracked while you drive.')}
          </p>
        </div>
      ) : null}

      {open ? (
        <div style={{ marginTop: 9 }}>
          <p style={{ margin: '0 0 8px', fontSize: 13, lineHeight: 1.6, color: 'rgba(18,19,15,0.6)' }}>
            {t('tap anything that is wrong. everything else is fine.')}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {CHECK_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => flip(item.key)}
                aria-pressed={wrong.includes(item.key)}
                style={chip(wrong.includes(item.key))}
              >
                {t(item.word)}
              </button>
            ))}
          </div>

          {wrong.length ? (
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={t('what was wrong — in your own words')}
              style={{ ...fieldPaper, width: '100%', marginTop: 9, fontSize: 14 }}
            />
          ) : null}

          <div style={{ display: 'flex', gap: 8, marginTop: 11 }}>
            <button
              type="button"
              onClick={stamp}
              style={{ ...chip(false), minHeight: 44, flex: 1, justifyContent: 'center', borderColor: 'rgba(18,19,15,0.34)', background: 'rgba(18,19,15,0.9)', color: '#F4EFE4' }}
            >
              {t('stamp it')}
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setWrong([]);
                setNote('');
              }}
              style={{ ...chip(false), minHeight: 44, justifyContent: 'center', background: 'transparent' }}
            >
              {t('leave it')}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}