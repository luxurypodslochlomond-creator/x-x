import React, { useEffect, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { readADate } from '@/components/roadrunner/say/sayADate';

// ── ONE BUTTON, ONE SENTENCE, ONE LINE ──────────────────────────────────────
// Press it, say the thing, and the sheet opens with what the book heard already in the fields.
// Nothing is saved by the voice: the sentence fills the form and the man puts it on himself, so
// a misheard word costs him one correction instead of a wrong date on a wagon.
//
// ── IT NEVER TAKES THE TYPING AWAY ──────────────────────────────────────────
// Speech recognition lives on the phone's own speech service, which is a stranger: it needs a
// signal, it does not like a running engine, and on some handsets it is simply absent. So when
// there is no engine this button is not drawn at all and the sheet underneath is exactly what
// it was — every field still typed, nothing hidden, nothing waiting on a microphone.
const supported = () =>
  typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

export default function SayIt({ onHear, example = 'MOT due the fourteenth of March' }) {
  const { t } = useRoadrunnerLanguage();
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const ear = useRef(null);

  useEffect(() => () => {
    try {
      ear.current?.stop();
    } catch {
      /* Nothing to stop. */
    }
  }, []);

  if (!supported()) return null;

  const listen = () => {
    const Engine = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Engine) return;
    const next = new Engine();
    next.lang = 'en-GB';
    next.interimResults = false;
    next.maxAlternatives = 1;
    next.onresult = (event) => {
      const said = event.results?.[0]?.[0]?.transcript || '';
      setListening(false);
      if (said.trim()) onHear(readADate(said));
    };
    next.onerror = () => {
      setListening(false);
      setError(t('It did not catch that. Say it again, or type it.'));
    };
    next.onend = () => setListening(false);
    ear.current = next;
    setError('');
    setListening(true);
    next.start();
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={listen}
          aria-pressed={listening}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            minHeight: 40,
            padding: '6px 13px',
            borderRadius: 999,
            border: `1px solid ${listening ? RR.birdEmber : 'rgba(210,69,30,0.38)'}`,
            background: listening ? 'rgba(210,69,30,0.14)' : 'rgba(210,69,30,0.06)',
            color: '#8A2A0E',
            fontFamily: mono,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          <MicMark size={15} tone="currentColor" />
          {listening ? t('listening…') : t('say it')}
        </button>
        <span
          style={{
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'rgba(18,19,15,0.45)',
            lineHeight: 1.6,
          }}
        >
          {listening ? t('say the date, and how often it comes round') : `“${t(example)}”`}
        </span>
      </div>
      {error ? (
        <p role="alert" style={{ margin: '7px 0 0', fontFamily: mono, fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', color: RR.signRed, lineHeight: 1.6 }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}