import React, { useEffect, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import { deleteNote, listNotes, saveNote } from '@/components/roadrunner/noteStore';

// ── SAY IT, AND IT IS KEPT ───────────────────────────────────────────────────
// One button. Press it, say the thing in the cab, press it again, and the note is on the phone
// with the time it was made. No title, no form, no account, nothing sent — the same promise the
// photographs keep. It is here on the sheet because this is the page a man is standing on when
// something happens that he will need to remember in three weeks.
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const when = (iso) =>
  new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function VoiceNotes({ about = '' }) {
  const { t } = useRoadrunnerLanguage();
  const [notes, setNotes] = useState([]);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(null);
  const recorder = useRef(null);
  const chunks = useRef([]);
  const ticker = useRef(null);
  const secs = useRef(0);
  const audio = useRef(null);

  const canRecord =
    typeof window !== 'undefined' &&
    typeof window.MediaRecorder !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia;

  const refresh = () => listNotes().then(setNotes).catch(() => setNotes([]));

  useEffect(() => {
    refresh();
    return () => {
      clearInterval(ticker.current);
      audio.current?.pause();
    };
  }, []);

  const start = async () => {
    setError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunks.current = [];
      secs.current = 0;
      setSeconds(0);
      rec.ondataavailable = (event) => {
        if (event.data && event.data.size) chunks.current.push(event.data);
      };
      rec.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunks.current, { type: chunks.current[0]?.type || 'audio/webm' });
        if (blob.size > 0) {
          await saveNote(blob, secs.current, about);
          refresh();
        }
        setSeconds(0);
      };
      rec.start();
      recorder.current = rec;
      setRecording(true);
      clearInterval(ticker.current);
      ticker.current = setInterval(() => {
        secs.current += 1;
        setSeconds(secs.current);
      }, 1000);
    } catch {
      setError(t('no microphone, or it was not allowed.'));
    }
  };

  const stop = () => {
    clearInterval(ticker.current);
    setRecording(false);
    recorder.current?.stop();
  };

  const play = (note) => {
    if (playing === note.id) {
      audio.current?.pause();
      setPlaying(null);
      return;
    }
    audio.current?.pause();
    const url = URL.createObjectURL(note.blob);
    const element = new Audio(url);
    element.onended = () => {
      setPlaying(null);
      URL.revokeObjectURL(url);
    };
    element.play().catch(() => setPlaying(null));
    audio.current = element;
    setPlaying(note.id);
  };

  const remove = async (id) => {
    if (playing === id) {
      audio.current?.pause();
      setPlaying(null);
    }
    await deleteNote(id);
    refresh();
  };

  return (
    <section style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {canRecord ? (
          <button
            type="button"
            onClick={recording ? stop : start}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              padding: '9px 15px',
              minHeight: 44,
              borderRadius: 3,
              border: `1px solid ${recording ? RR.signRed : RR.steel}`,
              background: recording ? 'rgba(193,18,31,0.16)' : 'transparent',
              color: recording ? RR.bone : RR.amber,
              fontFamily: condensed,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            <MicMark size={17} tone="currentColor" />
            {recording ? `${t('stop')} ${clock(seconds)}` : t('say a note')}
          </button>
        ) : (
          <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.faint }}>
            {t('this phone cannot record. the notes still play.')}
          </span>
        )}
        {recording ? (
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.signRed }}>
            {t('on this phone only')}
          </span>
        ) : null}
      </div>

      {error ? (
        <p style={{ fontSize: 12.5, lineHeight: 1.55, color: RR.signRed, marginTop: 8 }} role="alert">
          {error}
        </p>
      ) : null}

      {notes.length ? (
        <div style={{ marginTop: 10, borderTop: `1px solid ${RR.steel}` }}>
          {notes.map((note) => (
            <div
              key={note.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 0',
                borderBottom: `1px solid ${RR.steel}`,
              }}
            >
              <button
                type="button"
                onClick={() => play(note)}
                style={{
                  minWidth: 58,
                  minHeight: 36,
                  borderRadius: 3,
                  border: `1px solid ${RR.steel}`,
                  background: playing === note.id ? RR.amber : 'transparent',
                  color: playing === note.id ? RR.cab : RR.bone,
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                }}
              >
                {playing === note.id ? t('stop') : clock(note.seconds)}
              </button>
              <span style={{ flex: 1, minWidth: 0, fontSize: 13, color: RR.dim }}>
                {when(note.made_on)}
                {note.about ? <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.1em', color: RR.amberDim }}> · {note.about}</span> : null}
              </span>
              <button
                type="button"
                onClick={() => remove(note.id)}
                aria-label={t('take it off')}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: RR.faint,
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  padding: '6px 2px',
                }}
              >
                {t('off')}
              </button>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}