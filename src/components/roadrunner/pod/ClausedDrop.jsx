import React, { useEffect, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { label, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { CLEAN, CLAUSED, isClaused } from '@/components/roadrunner/pod/condition';

// ── TWO WORDS AND HIS OWN SENTENCE ───────────────────────────────────────────
// A driver at the back of a trailer has one hand free and somebody waiting. So the whole of this
// is two buttons, and only the second one opens a box.
//
//   clean drop      — nothing to say. One tap, done.
//   damaged / short — the box opens, and he says what was wrong. Typed, or spoken into the
//   phone and written down as he says it, because a man describing a crushed pallet will talk
//   faster and more accurately than he will type with a glove on.
//
// ── WHY THE VOICE IS A CONVENIENCE AND NEVER THE ONLY WAY IN ─────────────────
// Speech on a phone depends on the handset's own speech service, on a signal, and on a permission
// the driver may never have granted. Any of those can be missing at a gate in Calais. So the box
// is always there to type in, the microphone is a button beside it rather than a replacement for
// it, and if it cannot hear him the book says so in one line instead of pretending to listen.
//
// The clause is written the moment he chooses it, and again the moment he finishes speaking, so
// nothing he said at the gate depends on him remembering to press save afterwards.
const choice = (on) => ({
  minHeight: 44,
  flex: 1,
  padding: '9px 12px',
  borderRadius: 2,
  cursor: 'pointer',
  fontFamily: mono,
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  border: `1px solid ${on ? RR.amber : RR.steel}`,
  background: on ? 'rgb(var(--rr-ui-accent) / .12)' : 'transparent',
  color: on ? RR.amber : RR.dim,
});

export default function ClausedDrop({ job, onChange, onSave }) {
  const { t } = useRoadrunnerLanguage();
  const claused = isClaused(job);
  const note = String(job?.pod_clause_note || '');
  const [listening, setListening] = useState(false);
  const [voice, setVoice] = useState('');
  const hearing = useRef(null);

  // A microphone left running when the sheet closes is a phone listening in a pocket.
  useEffect(() => () => {
    if (hearing.current) {
      try { hearing.current.abort(); } catch { /* already stopped */ }
    }
  }, []);

  const keep = async (patch) => {
    const next = { ...job, ...patch };
    onChange(next);
    if (onSave) await onSave(next);
  };

  const choose = (kind) => keep({
    pod_condition: kind,
    pod_clause_at: kind === CLAUSED ? new Date().toISOString() : '',
  });

  const write = (value) => onChange({ ...job, pod_clause_note: value });

  const listen = () => {
    if (listening) {
      hearing.current?.stop();
      return;
    }
    // Asked for at the moment of the tap, not when the page loaded: a browser that has the API
    // and a handset that will not run it both answer honestly this way.
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) {
      setVoice(t('this phone will not take it spoken — type it instead'));
      return;
    }
    const heard = new Speech();
    heard.lang = 'en-GB';
    heard.interimResults = false;
    heard.continuous = false;
    heard.maxAlternatives = 1;
    heard.onresult = (event) => {
      const said = Array.from(event.results || [])
        .map((result) => result[0]?.transcript || '')
        .join(' ')
        .trim();
      if (said) keep({ pod_clause_note: `${note.trim()} ${said}`.trim() });
    };
    heard.onerror = () => {
      setListening(false);
      setVoice(t('it did not hear that — type it instead'));
    };
    heard.onend = () => setListening(false);
    hearing.current = heard;
    setVoice('');
    setListening(true);
    heard.start();
  };

  return (
    <div style={{ marginTop: 14 }}>
      <span style={{ ...label, display: 'block', marginBottom: 7 }}>{t('how it came off')}</span>

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" onClick={() => choose(CLEAN)} style={choice(!claused)}>
          {t('clean drop')}
        </button>
        <button type="button" onClick={() => choose(CLAUSED)} style={choice(claused)}>
          {t('damaged or short')}
        </button>
      </div>

      {claused ? (
        <>
          <label style={{ display: 'block', marginTop: 11 }}>
            <span style={{ ...label, display: 'block', marginBottom: 6 }}>{t('what was wrong — in your own words')}</span>
            <textarea
              value={note}
              onChange={(event) => write(event.target.value)}
              onBlur={() => onSave && onSave(job)}
              rows={3}
              placeholder={t('two pallets crushed on the near side — signed for short')}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: `1px solid ${RR.steel}`,
                padding: '7px 2px',
                color: RR.bone,
                fontSize: 16,
                lineHeight: 1.5,
                outline: 'none',
                resize: 'vertical',
              }}
            />
          </label>

          <button
            type="button"
            onClick={listen}
            style={{
              ...choice(listening),
              marginTop: 9,
              width: '100%',
              flex: 'none',
            }}
          >
            {listening ? t('listening — tap to stop') : t('say it out loud instead')}
          </button>

          {voice ? (
            <p role="status" style={{ margin: '7px 0 0', fontSize: 12, lineHeight: 1.55, color: RR.amberDim }}>
              {voice}
            </p>
          ) : null}

          <p
            style={{
              margin: '8px 0 0',
              fontFamily: mono,
              fontSize: 9,
              letterSpacing: '0.1em',
              lineHeight: 1.7,
              textTransform: 'uppercase',
              color: RR.faint,
            }}
          >
            {t('a clause with no picture behind it is a claim with nothing to show. photograph the sheet before you leave.')}
          </p>
        </>
      ) : null}
    </div>
  );
}