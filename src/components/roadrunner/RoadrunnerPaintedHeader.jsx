import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import useTruckHorn from '@/hooks/useTruckHorn';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import RoadrunnerBird, { birdViewBox } from '@/components/roadrunner/RoadrunnerBird';
import { BookMark, ArchiveMark, LockMark, MicMark } from '@/components/roadrunner/RoadrunnerMarks';
const LanguageButton = React.lazy(() => import('@/components/shared/LanguageButton'));

// The yard's own sign. The bird and the name are up top where a man looks for them,
// and every door on the rail is a mark drawn in this one hand — no borrowed pictures,
// no menu of generic glyphs. UF51 is not on the cab: a haulier opening his own book
// should not be told which building he is standing in.
const doors = [
  { label: 'the book', to: '/AdminRoadrunnerInvoices', Mark: BookMark },
  { label: 'the papers', to: '/RoadrunnerArchive', Mark: ArchiveMark },
  { label: 'the conditions', to: '/RoadrunnerTerms', Mark: LockMark },
  { label: 'tell it straight', to: '/roadrunner/what-it-costs', Mark: MicMark },
];

export default function RoadrunnerPaintedHeader({ title = false }) {
  const { t } = useRoadrunnerLanguage();
  const honk = useTruckHorn();
  const Name = title ? 'h1' : 'span';
  return (
    <header className="rrf-yard-head">
      <div className="rrf-native-header">
        <Link to="/roadrunner" className="rrf-identity" aria-label="Roadrunner">
          <svg width="34" height="27" viewBox={birdViewBox} aria-hidden="true"><RoadrunnerBird color="currentColor" /></svg>
          <Name className="rrf-western">{t('Roadrunner')}</Name>
        </Link>
        <div className="rrf-header-controls">
          <button type="button" onClick={honk} aria-label={t('Honk the horn')} title={t('Give it a honk')} className="rrf-horn">
            <svg width="23" height="23" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h7l7-5v14l-7-5H4zM8 16v5h4v-4M22 10q4 4 0 8M22 6l2-2M22 22l2 2" /></svg>
          </button>
          <Suspense fallback={<span className="rrf-language-space" />}><LanguageButton tone="paper" size={23} /></Suspense>
        </div>
      </div>
      <nav className="rrf-yard-rail" aria-label={t('the yard')}>
        {doors.map(({ label, to, Mark }) => (
          <Link key={label} to={to}><Mark size={23} tone="currentColor" /><span>{t(label)}</span></Link>
        ))}
      </nav>
    </header>
  );
}