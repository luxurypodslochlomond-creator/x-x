import React from 'react';
import { MicMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { groundVars } from '@/components/roadrunner/cab/cabGround';
import useCabSpeech from '@/components/roadrunner/cab/useCabSpeech';
export { heardCommand } from '@/components/roadrunner/cab/cabVoiceCommands';

export default function SayToCab({ onCommand, onNote, ground, suspended = false }) {
  const { t } = useRoadrunnerLanguage();
  const { status, heard, message, trouble, supported, toggle } = useCabSpeech(onCommand, suspended);
  const active = status !== 'idle';
  return <section className="rr-cab-voice" style={{ ...groundVars(ground), background: ground.panel }}>
    <button type="button" className="rr-cab-voice-command" onClick={toggle} disabled={!supported || suspended} aria-pressed={active}>
      <MicMark size={24} tone="currentColor" />
      {t(status === 'starting' ? 'starting microphone…' : status === 'listening' ? 'listening — tap to stop' : 'voice command')}
    </button>
    <p className="text-record-muted">{t(supported
      ? 'English commands: loaded, border cleared, on the bay, moving, paper, note.'
      : 'Voice commands are not supported in this browser. Use the buttons or record a voice note.')}</p>
    {heard && <p>{t('heard: “{words}”', { words: heard })}</p>}
    {message && <p role="status">{t(message)}</p>}
    {trouble && <p role="alert" className="text-record-red">{t(trouble)}{' '}
      <a href="/roadrunner/cab" target="_blank" rel="noopener noreferrer" className="underline">{t('Open Cab in a new tab')}</a>
    </p>}
    {onNote && <button type="button" className="rr-cab-voice-note" onClick={onNote}>{t('record a voice note')}</button>}
    <p className="text-record-muted">{t('Use while parked. Voice commands need a supported browser and may need internet.')}</p>
  </section>;
}