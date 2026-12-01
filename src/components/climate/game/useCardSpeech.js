import { useCallback, useEffect, useRef, useState } from 'react';
import { useSiteLanguage } from '@/components/shared/SiteLanguage';
import { getDictionary } from '@/components/shared/translation/translationCache';

const ALIASES = { iw: 'he', in: 'id', ji: 'yi', fil: 'tl', nb: 'no' };
const tag = (value) => String(value || '').toLowerCase().replace(/_/g, '-').replace(/^[^-]+/, (base) => ALIASES[base] || base);

export function selectCardVoice(voices, language, deviceLanguage = '') {
  const wanted = tag(language), device = tag(deviceLanguage);
  const matching = voices.filter((voice) => tag(voice.lang).split('-')[0] === wanted.split('-')[0]);
  const rank = (voice) => (tag(voice.lang) === wanted ? 100 : 0)
    + (tag(voice.lang) === device ? 20 : 0)
    + (/natural|enhanced|premium|neural/i.test(voice.name || '') ? 4 : 0) + (voice.default ? 1 : 0);
  return matching.sort((a, b) => rank(b) - rank(a))[0] || null;
}

// The site translator changes text nodes, not React props. Read those same nodes at
// the moment of the tap, and never speak an old tongue or untranslated English fallback.
export function readCardSpeech(root, language, dictionary = {}) {
  const parts = Array.from(root?.querySelectorAll('[data-card-speech]') || []);
  const ready = parts.length > 0 && parts.every((node) => {
    const source = node.getAttribute('data-card-speech').trim();
    const expected = tag(language).split('-')[0] === 'en' ? source : dictionary[source];
    return typeof expected === 'string' && !!expected.trim() && node.textContent.trim() === expected.trim();
  });
  return { ready, text: ready ? parts.map((node) => node.textContent.trim()).join('\n') : '' };
}

export default function useCardSpeech(contentRef) {
  const { chosen, translating } = useSiteLanguage();
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  const supported = !!synth && typeof window.SpeechSynthesisUtterance === 'function';
  const [speaking, setSpeaking] = useState(false);
  const [loadingVoices, setLoadingVoices] = useState(supported);
  const [problem, setProblem] = useState('');
  const current = useRef(null);

  const stop = useCallback(() => {
    const utterance = current.current;
    current.current = null;
    if (utterance) {
      utterance.onend = null;
      utterance.onerror = null;
      synth.cancel();
    }
    setSpeaking(false);
  }, [synth]);

  useEffect(() => {
    if (!supported) return;
    const load = () => { if (synth.getVoices().length) setLoadingVoices(false); };
    load();
    synth.addEventListener('voiceschanged', load);
    const timer = setTimeout(() => setLoadingVoices(false), 1500);
    return () => { clearTimeout(timer); synth.removeEventListener('voiceschanged', load); };
  }, [supported, synth]);

  useEffect(() => {
    setProblem('');
    return stop;
  }, [chosen, stop]);

  const speak = () => {
    if (!supported || translating) return;
    setProblem('');
    const { ready, text } = readCardSpeech(contentRef.current, chosen, getDictionary(chosen));
    if (!ready) { setProblem('Speech is waiting for this card’s translation.'); return; }
    const voice = selectCardVoice(synth.getVoices(), chosen, navigator.language);
    if (!voice) { setProblem('This device has no voice for the selected language. It will not switch to English.'); return; }
    stop();
    synth.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.92;
    const finish = () => {
      if (current.current !== utterance) return false;
      current.current = null;
      setSpeaking(false);
      return true;
    };
    utterance.onend = finish;
    utterance.onerror = () => { if (finish()) setProblem('The voice could not start. Please try Hear it again.'); };
    current.current = utterance;
    setSpeaking(true);
    synth.speak(utterance);
  };

  return { speaking, speak, stop, disabled: !supported || loadingVoices || (translating && !speaking), problem: supported ? problem : 'Speech is not available in this browser.' };
}