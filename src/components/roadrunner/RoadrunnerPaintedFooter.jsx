import React from 'react';
import { Link } from 'react-router-dom';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerPaintedFooter() {
  const { t } = useRoadrunnerLanguage();
  return (
    <footer className="rrf-native-footer">
      <span>{t('roadrunner · haulage invoicing')}</span>
      <Link to="/">UF51 <span aria-hidden="true">↗</span></Link>
    </footer>
  );
}