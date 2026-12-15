import React from 'react';
import { Link } from 'react-router-dom';
import { BookMark, PaperMark, LoadMark, ShareMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

const doors = [
  { label: 'the book', to: '/AdminRoadrunnerInvoices', Mark: BookMark },
  { label: 'the papers', to: '/RoadrunnerArchive', Mark: PaperMark },
  { label: 'the money', to: '/AdminRoadrunnerInvoices', Mark: LoadMark },
];

export default function RoadrunnerFrontActions({ onShare }) {
  const { t } = useRoadrunnerLanguage();
  return (
    <section className="rrf-workbench">
      <p className="rrf-purpose">{t('every load priced · out as a pdf')}</p>
      <Link to="/AdminRoadrunnerInvoices" className="rrf-open-book"><span>{t('open the book')}</span><span aria-hidden="true">↗</span></Link>
      <nav className="rrf-pocket-doors" aria-label={t('the book, the papers and the money')}>
        {doors.map(({ label, to, Mark }) => <Link key={label} to={to}><Mark size={24} tone="currentColor" /><span>{t(label)}</span></Link>)}
      </nav>
      <Link to="/roadrunner/what-it-costs" className="rrf-word-door">
        <span>{t('Drive for a living? Tell us what it is really costing you.')}</span>
        <span aria-hidden="true">↗</span>
      </Link>
      <p className="rrf-private">{t('private to the haulier whose book it is')}</p>
      <div className="rrf-small-actions">
        <Link to="/RoadrunnerTerms">{t('the conditions')} <span aria-hidden="true">↗</span></Link>
        <button type="button" onClick={onShare}><ShareMark size={18} tone="currentColor" />{t('send the card')}</button>
      </div>
    </section>
  );
}