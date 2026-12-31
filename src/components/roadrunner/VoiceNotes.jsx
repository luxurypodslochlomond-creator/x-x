import React, { useEffect, useRef, useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import { deleteNote, listNotes, setNoteText } from '@/components/roadrunner/noteStore';
import { transcribeNote } from '@/components/roadrunner/transcribeNote';
import useVoiceNoteRecorder from '@/components/roadrunner/useVoiceNoteRecorder';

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
  const [playing, setPlaying] = useState(null);
  const audio = useRef(null);
  const refresh = () => listNotes().then(setNotes);
  const { canRecord, recording, busy, status, seconds, error, start, stop } = useVoiceNoteRecorder(about, refresh);
  // Which note is being read back to him as words, and anything that went wrong doing it.
  const [reading, setReading] = useState('');
  const [trouble, setTrouble] = useState('');

  // ── ONE NOTE, ON HIS SAY-SO ─────────────────────────────────────────────────
  // Nothing here runs by itself: a recording only leaves this phone when he presses this on the
  // one note he wants in words, which is the same rule the POD keeps.
  const words = async (note) => {
    setTrouble('');
    setReading(note.id);
    try {
      const heard = await transcribeNote(note);
      await setNoteText(note.id, heard);
      await refresh();
    } catch (problem) {
      setTrouble(problem.message || 'It could not make out the words.');
    } finally {
      setReading('');
    }
  };

  useEffect(() => {
    refresh();
    return () => {
      audio.current?.pause();
    };
  }, []);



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
            disabled={busy}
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
            {recording ? `${t('stop')} ${clock(seconds)}` : t(status === 'requesting' ? 'requesting microphone…' : status === 'saving' ? 'saving voice note…' : 'say a note')}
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
          {t(error)}{' '}
          <a href="/roadrunner/cab" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>{t('Open Cab in a new tab')}</a>
        </p>
      ) : null}

      {trouble ? (
        <p style={{ fontSize: 12.5, lineHeight: 1.55, color: RR.signRed, marginTop: 8 }} role="alert">
          {t(trouble)}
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
                flexWrap: 'wrap',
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
              {/* ── THE WORDS, ON HIS SAY-SO ─────────────────────────────────────
                  A tape nobody plays is a note nobody reads. This turns the one he points at
                  into words he can read at a glance and the office can search — and it is
                  labelled as the machine's reading everywhere, because his voice is the record
                  and this is only what a machine heard. */}
              <button
                type="button"
                onClick={() => words(note)}
                disabled={reading === note.id}
                style={{
                  border: `1px solid ${note.text ? 'transparent' : RR.steel}`,
                  background: 'transparent',
                  color: note.text ? RR.amberDim : RR.amber,
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  padding: '6px 8px',
                }}
              >
                {reading === note.id ? t('listening…') : note.text ? t('again') : t('words')}
              </button>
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
              {note.text ? (
                <div style={{ flex: '1 0 100%', marginTop: 4 }}>
                  <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.amberDim }}>
                    {t('the machine heard')}
                  </span>
                  <p style={{ margin: '3px 0 0', fontSize: 13, lineHeight: 1.55, color: RR.bone }}>
                    {note.text}
                  </p>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}