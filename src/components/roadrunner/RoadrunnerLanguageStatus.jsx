import React from 'react';
import { useSiteLanguage, LANGS } from '@/components/shared/SiteLanguage';
import { RR } from '@/components/roadrunner/roadrunnerBrand';

export default function RoadrunnerLanguageStatus() {
  const { chosen, translating, translationError, retryLanguage, setLanguage } = useSiteLanguage();
  if (!translating && !translationError) return null;
  const name = LANGS.find((language) => language.code === chosen)?.label || chosen;
  return (
    <div data-no-translate role="status" aria-live="polite" style={{ padding: '10px 13px', background: RR.cab, color: RR.bone, fontSize: 13, lineHeight: 1.5 }}>
      {translating ? `${name} · Translating…` : <>
        <span>{translationError} </span>
        <button type="button" onClick={retryLanguage} style={{ color: RR.amber, padding: '8px', textDecoration: 'underline' }}>Try again</button>
        <button type="button" onClick={() => setLanguage('en')} style={{ color: RR.bone, padding: '8px', textDecoration: 'underline' }}>English</button>
      </>}
    </div>
  );
}