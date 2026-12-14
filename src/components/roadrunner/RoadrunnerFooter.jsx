import React from 'react';
import { Link } from 'react-router-dom';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerFooter({ narrow }) {
  const { t } = useRoadrunnerLanguage();
  const link = { fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', color: RR.faint, textDecoration: 'none' };
  return (
    <div style={{ borderTop: `1px solid ${RR.steel}`, paddingBottom: narrow ? 74 : 0 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: narrow ? '16px 13px 22px' : '20px 18px 32px', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.amberDim }}>
          <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><rect width="12" height="12" fill={RR.saltire} /><path d="M0 0 L12 12 M12 0 L0 12" stroke={RR.paper} strokeWidth="2.6" /></svg>
          {t('roadrunner · haulage invoicing')}
        </span>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Link to="/RoadrunnerTerms" style={link}>{t('the conditions')}</Link>
          <Link to="/" style={link}>{t('← back to UF51')}</Link>
        </div>
      </div>
    </div>
  );
}