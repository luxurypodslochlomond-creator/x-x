import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import useTruckHorn from '@/hooks/useTruckHorn';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
const LanguageButton = React.lazy(() => import('@/components/shared/LanguageButton'));

export default function RoadrunnerPaintedHeader() {
  const { t } = useRoadrunnerLanguage();
  const honk = useTruckHorn();
  return (
    <header className="rrf-native-header">
      <Link to="/" aria-label={t('Back to UF51')} className="rrf-home-link"><span aria-hidden="true">←</span> UF51</Link>
      <span className="rrf-place">{t('haulage · scotland')}</span>
      <div className="rrf-header-controls">
        <button type="button" onClick={honk} aria-label={t('Honk the horn')} title={t('Give it a honk')} className="rrf-horn">
          <svg width="23" height="23" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h7l7-5v14l-7-5H4zM8 16v5h4v-4M22 10q4 4 0 8M22 6l2-2M22 22l2 2" /></svg>
        </button>
        <Suspense fallback={<span className="rrf-language-space" />}><LanguageButton tone="paper" size={23} /></Suspense>
      </div>
    </header>
  );
}