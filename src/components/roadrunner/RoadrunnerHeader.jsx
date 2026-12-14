import React from 'react';
import { Plus, Download, Save, ArrowLeft } from 'lucide-react';
import RoadrunnerBadge from './RoadrunnerBadge';
import RoadrunnerNightRoad from './RoadrunnerNightRoad';
import RoadrunnerWordmark from './RoadrunnerWordmark';
import RoadSign from './RoadSign';
import useTruckHorn from '@/hooks/useTruckHorn';
import { RR } from './roadrunnerBrand';
import { btnAmber, btnQuiet, mono, label } from './roadrunnerUi';

export default function RoadrunnerHeader({ narrow, editing, busy, saving, onNew, onBack, onDownload, onSave }) {
  const honk = useTruckHorn();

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
              the book
            </RoadSign>
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button
              type="button"
              onClick={honk}
              title="Give it a honk"
              aria-label="Honk the horn"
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
              <div style={{ ...label, marginTop: 7, letterSpacing: '0.22em' }}>haulage · scotland</div>
              <div style={{ fontSize: 11, color: 'rgba(245,242,234,0.62)', marginTop: 5, fontFamily: mono }}>
                tap the badge — it honks
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {editing ? (
              <>
                <button onClick={onBack} style={btnQuiet}>
                  <ArrowLeft size={14} /> Back
                </button>
                <button onClick={onDownload} disabled={busy} style={btnQuiet}>
                  <Download size={14} /> {busy ? 'Making PDF…' : 'Download PDF'}
                </button>
                <button onClick={onSave} disabled={saving} style={btnAmber}>
                  <Save size={14} /> {saving ? 'Saving…' : 'Save'}
                </button>
              </>
            ) : (
              <button onClick={onNew} style={btnAmber}>
                <Plus size={15} /> New invoice
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}