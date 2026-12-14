import React from 'react';
import SignButton from './SignButton';
import RoadrunnerBadge from './RoadrunnerBadge';
import RoadrunnerNightRoad from './RoadrunnerNightRoad';
import RoadrunnerWordmark from './RoadrunnerWordmark';
import RoadSign from './RoadSign';
import useTruckHorn from '@/hooks/useTruckHorn';
import { RR } from './roadrunnerBrand';
import { mono, label } from './roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

export default function RoadrunnerHeader({ narrow, editing, busy, saving, onNew, onBack, onDownload, onSave }) {
  const honk = useTruckHorn();
  const { t } = useRoadrunnerLanguage();

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 8,
        border: `1px solid ${RR.steel}`,
        background: RR.cab,
        marginBottom: 22,
      }}
    >
      <RoadrunnerNightRoad />

      <div style={{ position: 'relative', padding: narrow ? 14 : 20 }}>
        {/* the roof lights, over the road */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, alignItems: 'center' }}>
          {Array.from({ length: narrow ? 7 : 11 }, (_, i) => (
            <span
              key={i}
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: RR.amber,
                opacity: i % 3 === 0 ? 1 : 0.26,
                boxShadow: i % 3 === 0 ? '0 0 9px rgba(255,176,32,0.95)' : 'none',
              }}
            />
          ))}
          <span style={{ marginLeft: 8 }}>
            <RoadSign tone="primary" lit size="sm">
              {t('the book')}
            </RoadSign>
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button
              type="button"
              onClick={honk}
              title={t('Give it a honk')}
              aria-label={t('Honk the horn')}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                lineHeight: 0,
                filter: 'drop-shadow(0 0 16px rgba(255,176,32,0.22))',
              }}
            >
              <RoadrunnerBadge size={narrow ? 72 : 92} />
            </button>
            <div>
              <RoadrunnerWordmark size={narrow ? 21 : 29} />
              <div style={{ ...label, marginTop: 7, letterSpacing: '0.22em' }}>{t('haulage · scotland')}</div>
              <div style={{ fontSize: 11, color: 'rgba(245,242,234,0.62)', marginTop: 5, fontFamily: mono }}>
                {t('tap the badge — it honks')}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {editing ? (
              <>
                <SignButton tone="quiet" onClick={onBack}>
                  {t('Back')}
                </SignButton>
                <SignButton tone="plate" onClick={onDownload} disabled={busy}>
                  {t(busy ? 'Making PDF…' : 'Download PDF')}
                </SignButton>
                <SignButton tone="lit" onClick={onSave} disabled={saving}>
                  {t(saving ? 'Saving…' : 'Save')}
                </SignButton>
              </>
            ) : (
              <SignButton tone="lit" onClick={onNew}>
                {t('New invoice')}
              </SignButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}