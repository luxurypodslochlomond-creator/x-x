import { useEffect, useRef, useState } from 'react';
import { heardCommand } from '@/components/roadrunner/cab/cabVoiceCommands';

const speechError = (code) => ({
  'not-allowed': 'Microphone access was blocked. Allow it in the browser site settings, or open the Cab in a new tab.',
  'service-not-allowed': 'Microphone access was blocked. Allow it in the browser site settings, or open the Cab in a new tab.',
  'audio-capture': 'The microphone could not start. Check the microphone connection and try again.',
  network: 'The speech service could not connect. Check the connection and tap to try again.',
  'no-speech': 'No speech was heard. Tap and try again, or use the buttons.',
  'language-not-supported': 'The speech service does not support English on this device. Use the buttons or record a voice note.',
}[code] || 'Voice recognition stopped. Tap to try again, or use the buttons.');
const release = (recognition) => {
  if (!recognition) return;
  recognition.onstart = recognition.onend = recognition.onerror = recognition.onresult = null;
  recognition.abort();
};
export default function useCabSpeech(onCommand, suspended) {
  const [status, setStatus] = useState('idle');
  const [heard, setHeard] = useState('');
  const [message, setMessage] = useState('');
  const [trouble, setTrouble] = useState('');
  const current = useRef(null);
  const command = useRef(onCommand);
  command.current = onCommand;
  const supported = typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  const stop = () => {
    const previous = current.current;
    current.current = null;
    release(previous);
    setStatus('idle');
  };
  useEffect(() => {
    const pause = () => { if (document.visibilityState === 'hidden') stop(); };
    const leave = () => stop();
    document.addEventListener('visibilitychange', pause);
    window.addEventListener('pagehide', leave);
    return () => {
      document.removeEventListener('visibilitychange', pause);
      window.removeEventListener('pagehide', leave);
      release(current.current);
      current.current = null;
    };
  }, []);
  useEffect(() => { if (suspended) stop(); }, [suspended]);
  const toggle = () => {
    if (current.current) return stop();
    setTrouble(''); setHeard(''); setMessage('');
    if (!supported) return;
    const policy = document.permissionsPolicy || document.featurePolicy;
    if (policy?.allowsFeature && !policy.allowsFeature('microphone')) {
      setTrouble(speechError('not-allowed'));
      return;
    }
    const API = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new API();
    recognition.lang = 'en-GB';
    recognition.continuous = false;
    recognition.interimResults = true;
    current.current = recognition;
    setStatus('starting');
    recognition.onstart = () => { if (current.current === recognition) setStatus('listening'); };
    recognition.onerror = (event) => {
      if (current.current !== recognition) return;
      stop();
      setTrouble(speechError(event.error));
    };
    recognition.onend = () => {
      if (current.current !== recognition) return;
      current.current = null;
      setStatus('idle');
    };
    recognition.onresult = (event) => {
      if (current.current !== recognition) return;
      let text = '';
      let final = '';
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        text += result[0].transcript;
        if (result.isFinal) final += result[0].transcript;
      }
      setHeard(text.trim());
      if (!final.trim()) return;
      stop();
      const key = heardCommand(final);
      if (!key) return setTrouble('That did not match anything. Try: what’s the score, what’s due, how long.');
      try { setMessage(command.current?.(key) || ''); }
      catch { setTrouble('The command did not complete. Use the button to try again.'); }
    };
    // Keep start() inside the actual tap, required by some mobile speech services.
    try { recognition.start(); }
    catch (failure) {
      stop();
      setTrouble(speechError(failure.name === 'NotAllowedError' ? 'not-allowed' : 'audio-capture'));
    }
  };
  return { status, heard, message, trouble, supported, toggle };
}