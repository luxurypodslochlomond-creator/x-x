import { useEffect, useRef, useState } from 'react';
import { saveNote } from '@/components/roadrunner/noteStore';

export default function useVoiceNoteRecorder(about, onSaved) {
  const [status, setStatus] = useState('idle');
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState('');
  const active = useRef(true);
  const held = useRef({ recorder: null, stream: null, timer: null, busy: false });
  const refresh = useRef(onSaved);
  refresh.current = onSaved;
  const canRecord = typeof window !== 'undefined' && Boolean(window.MediaRecorder && navigator.mediaDevices?.getUserMedia);
  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
      const current = held.current;
      clearInterval(current.timer);
      if (current.recorder?.state !== 'inactive') current.recorder?.stop();
      current.stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);
  const start = async () => {
    if (held.current.busy || !canRecord) return;
    held.current.busy = true;
    setError('');
    setStatus('requesting');
    setSeconds(0);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!active.current) { stream.getTracks().forEach((track) => track.stop()); return; }
      held.current.stream = stream;
      const recorder = new MediaRecorder(stream);
      held.current.recorder = recorder;
      const chunks = [];
      const started = Date.now();
      recorder.ondataavailable = (event) => { if (event.data?.size) chunks.push(event.data); };
      recorder.onstop = async () => {
        clearInterval(held.current.timer);
        stream.getTracks().forEach((track) => track.stop());
        if (active.current) setStatus('saving');
        try {
          const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type || 'audio/webm' });
          if (!blob.size) throw new Error('No audio was recorded. Try again.');
          await saveNote(blob, (Date.now() - started) / 1000, about);
          if (active.current) await refresh.current();
        } catch (failure) {
          if (active.current) setError(failure.message || 'The voice note did not save. Try again.');
        } finally {
          held.current.busy = false;
          held.current.recorder = null;
          held.current.stream = null;
          if (active.current) { setStatus('idle'); setSeconds(0); }
        }
      };
      recorder.onerror = () => {
        if (active.current) setError('The recording stopped. Check the saved note before relying on it.');
        if (recorder.state !== 'inactive') recorder.stop();
        stream.getTracks().forEach((track) => track.stop());
      };
      recorder.start();
      setStatus('recording');
      held.current.timer = setInterval(() => {
        if (active.current) setSeconds(Math.floor((Date.now() - started) / 1000));
      }, 1000);
    } catch (failure) {
      held.current.stream?.getTracks().forEach((track) => track.stop());
      held.current.busy = false;
      if (active.current) {
        setStatus('idle');
        setError(failure.name === 'NotAllowedError'
          ? 'Microphone access was blocked. Allow it in the browser site settings, or open the Cab in a new tab.'
          : failure.name === 'NotReadableError'
            ? 'The microphone is busy in another app. Close that recording and try again.'
            : 'The microphone could not start. Check the microphone connection and try again.');
      }
    }
  };
  const stop = () => {
    const current = held.current;
    clearInterval(current.timer);
    if (current.recorder && current.recorder.state !== 'inactive') {
      setStatus('saving');
      current.recorder.stop();
    }
  };
  return { canRecord, recording: status === 'recording', busy: status === 'requesting' || status === 'saving', status, seconds, error, start, stop };
}