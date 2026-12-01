import { useCallback, useEffect, useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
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

// ── TWO VOICES, BECAUSE ONE WAS NEVER ENOUGH ────────────────────────────────────
// The phone's own voice is free, instant and works with no connection — but a phone in
// Glasgow has no voice for Edo, and a phone in Benin City has no voice for Scots Gaelic.
// That is why "Hear it" kept appearing to do nothing: it was honestly refusing rather
// than reading the wrong tongue, and a refusal is indistinguishable from a fault.
//
// So there is a second voice, made on the record's own server and played back as audio,
// used only when the device has nothing for the tongue. The device voice is still tried
// first, because it costs nothing and answers in a blink. Nothing about the child is
// stored or sent anywhere but the sentence already on the card.
const made = new Map();

export default function useCardSpeech(contentRef) {
  const { chosen, translating } = useSiteLanguage();
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  const supported = typeof window !== 'undefined' && typeof window.SpeechSynthesisUtterance === 'function';
  const [speaking, setSpeaking] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [loadingVoices, setLoadingVoices] = useState(!!synth);
  const [problem, setProblem] = useState('');
  const current = useRef(null);
  const player = useRef(null);
  const waiting = useRef(false);

  const stop = useCallback(() => {
    waiting.current = false;
    const utterance = current.current;
    current.current = null;
    if (utterance) {
      utterance.onend = null;
      utterance.onerror = null;
      synth?.cancel();
    }
    if (player.current) {
      player.current.pause();
      player.current = null;
    }
    setSpeaking(false);
    setPreparing(false);
  }, [synth]);

  useEffect(() => {
    if (!synth) return undefined;
    const load = () => { if (synth.getVoices().length) setLoadingVoices(false); };
    load();
    synth.addEventListener('voiceschanged', load);
    const timer = setTimeout(() => setLoadingVoices(false), 1500);
    return () => { clearTimeout(timer); synth.removeEventListener('voiceschanged', load); };
  }, [synth]);

  useEffect(() => {
    setProblem('');
    return stop;
  }, [chosen, stop]);

  const speakWithDevice = (text, voice) => {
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

  // The second voice. Cached by sentence and tongue, so a child who taps twice is not
  // charged twice for the same sentence.
  const speakWithRecord = async (text) => {
    const code = tag(chosen).split('-')[0] || 'en';
    const key = `${code}|${text}`;
    setPreparing(true);
    try {
      let url = made.get(key);
      if (!url) {
        const response = await base44.integrations.Core.GenerateSpeech({ text, language_code: code });
        url = response?.url || response?.data?.url;
        if (!url) throw new Error('no audio');
        made.set(key, url);
      }
      const audio = new Audio(url);
      player.current = audio;
      audio.onended = () => { if (player.current === audio) { player.current = null; setSpeaking(false); } };
      audio.onerror = () => { if (player.current === audio) { player.current = null; setSpeaking(false); setProblem('That voice could not be played here.'); } };
      setSpeaking(true);
      await audio.play();
    } catch {
      setSpeaking(false);
      setProblem('The record could not make that voice just now. Please try again.');
    } finally {
      setPreparing(false);
    }
  };

  const speak = async () => {
    setProblem('');
    const { ready, text } = readCardSpeech(contentRef.current, chosen, getDictionary(chosen));
    if (!ready) {
      // The words are still turning over. Tap again once they have, and the voice follows.
      waiting.current = true;
      setProblem('The words are still turning over — one moment.');
      return;
    }
    waiting.current = false;
    const voice = selectCardVoice(synth ? synth.getVoices() : [], chosen, typeof navigator === 'undefined' ? '' : navigator.language);
    if (voice) { speakWithDevice(text, voice); return; }
    await speakWithRecord(text);
  };

  // When the translation lands, finish the tap the child already made.
  useEffect(() => {
    if (translating || !waiting.current) return;
    if (readCardSpeech(contentRef.current, chosen, getDictionary(chosen)).ready) {
      waiting.current = false;
      setProblem('');
      speak();
    }
  }, [translating, chosen, contentRef]);

  return {
    speaking,
    preparing,
    speak,
    stop,
    // Wait for the device's own voice list before spending the record's voice on a sentence.
    disabled: loadingVoices,
    problem,
  };
}