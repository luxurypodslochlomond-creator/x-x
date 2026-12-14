import React, { createContext, useContext, useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useSiteLanguage } from '@/components/shared/SiteLanguage';
import words from '@/components/roadrunner/roadrunnerWords';

const Language = createContext(null);
const english = (lang) => /^en(?:-|$)/i.test(lang);
const cacheKey = (lang) => `roadrunner:wording:v1:${lang}`;
const fill = (text, values = {}) => text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
const readCache = (lang) => {
  try { return JSON.parse(localStorage.getItem(cacheKey(lang)) || '{}'); } catch { return {}; }
};

export default function RoadrunnerLanguage({ children }) {
  const { chosen, isRTL, translationRevision, setTranslating, setTranslationError } = useSiteLanguage();
  const [wording, setWording] = useState({ lang: chosen, dict: readCache(chosen) });
  useEffect(() => {
    let active = true;
    const dict = readCache(chosen);
    setWording({ lang: chosen, dict });
    setTranslationError('');
    if (english(chosen)) { setTranslating(false); return; }
    const missing = words.filter((word) => !dict[word]);
    if (!missing.length) { setTranslating(false); return; }
    setTranslating(true);
    base44.functions.invoke('translateClimate', { lang: chosen, strings: Object.fromEntries(missing.map((word, i) => [`r${i}`, word])) }).then(({ data }) => {
      if (!data?.translations || data.error) throw new Error(data?.error || 'Translation unavailable');
      missing.forEach((word, i) => { const value = data.translations[`r${i}`]; if (typeof value === 'string' && value.trim()) dict[word] = value.trim(); });
      try { localStorage.setItem(cacheKey(chosen), JSON.stringify(dict)); } catch { /* Session wording still works. */ }
      if (active) { setWording({ lang: chosen, dict }); if (missing.some((word) => !dict[word])) setTranslationError('Some wording is unavailable in this language. The original is shown.'); }
    }).catch(() => { if (active) setTranslationError('The language could not load. The original is shown.'); })
      .finally(() => { if (active) setTranslating(false); });
    return () => { active = false; };
  }, [chosen, translationRevision, setTranslating, setTranslationError]);
  const dict = wording.lang === chosen && !english(chosen) ? wording.dict : {};
  const t = (source, values) => fill(dict[source] || source, values);
  return <Language.Provider value={{ t }}><div data-no-translate dir={isRTL ? 'rtl' : 'ltr'} lang={chosen}>{children}</div></Language.Provider>;
}

export function useRoadrunnerLanguage() {
  return useContext(Language) || { t: fill };
}