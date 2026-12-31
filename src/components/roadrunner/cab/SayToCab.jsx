import React, { useState } from 'react';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { groundVars } from '@/components/roadrunner/cab/cabGround';
import useCabSpeech from '@/components/roadrunner/cab/useCabSpeech';
import { canSpeak, spokenOn, setSpoken } from '@/components/roadrunner/cab/say';
import { condensed } from '@/components/roadrunner/roadrunnerUi';
export { heardCommand } from '@/components/roadrunner/cab/cabVoiceCommands';

export default function SayToCab({ onCommand, onNote, ground, suspended = false }) {
  const { t } = useRoadrunnerLanguage();
  const { status, heard, message, trouble, supported, toggle } = useCabSpeech(onCommand, suspended);
  const active = status !== 'idle';
  const [outLoud, setOutLoud] = useState(spokenOn);

  return <section className="rr-cab-voice" style={{ ...groundVars(ground), background: ground.panel }}>
    <button type="button" className="rr-cab-voice-command" onClick={toggle} disabled={!supported || suspended} aria-pressed={active}>
      <MicMark size={24} tone="currentColor" />
      {t(status === 'starting' ? 'starting microphone…' : status === 'listening' ? 'listening — tap to stop' : 'say it')}
    </button>

    {/* ── THE ANSWER, AT THE SIZE OF AN ANSWER ────────────────────────────────
        It used to be a line of grey text under a list of phrases. If the point of the block is
        that the cab knows the score, the score is the thing that should be readable from a
        step away, not the instructions for asking. */}
    {message ? (
      <p
        role="status"
        style={{ margin: '2px 0 0', fontFamily: condensed, fontSize: 17, fontWeight: 700, lineHeight: 1.35, color: ground.ink }}
      >
        {t(message)}
      </p>
    ) : (
      <p className="text-record-muted">
        {t(supported
          ? 'ask it anything — what’s the score, what’s due, what’s blocking, how long'
          : 'Voice commands are not supported in this browser. Use the buttons or record a voice note.')}
      </p>
    )}

    {heard && <p>{t('heard: “{words}”', { words: heard })}</p>}
    {trouble && <p role="alert" className="text-record-red">{t(trouble)}{' '}
      <a href="/roadrunner/cab" target="_blank" rel="noopener noreferrer" className="underline">{t('Open Cab in a new tab')}</a>
    </p>}
    {/* ── TWO LINKS THAT WERE ONE WORD ──────────────────────────────────────────
        Found on the audit, 31 December: these two were inline buttons with no whitespace
        between them, so on a handset the cab printed "record a voice noteanswers spoken
        aloud" — one word that means nothing, on the screen a driver reads at a barrier.
        A row with a gap now, and it wraps rather than running together in a long tongue. */}
    {(onNote || canSpeak()) && (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 18px' }}>
        {onNote && <button type="button" className="rr-cab-voice-note" onClick={onNote}>{t('record a voice note')}</button>}
        {canSpeak() && (
          <button
            type="button"
            className="rr-cab-voice-note"
            onClick={() => { const next = !outLoud; setSpoken(next); setOutLoud(next); }}
          >
            {t(outLoud ? 'answers spoken aloud' : 'answers silent')}
          </button>
        )}
      </div>
    )}
    <p className="text-record-muted">{t('use while parked. it answers from your own book — nothing is sent anywhere.')}</p>
  </section>;
}