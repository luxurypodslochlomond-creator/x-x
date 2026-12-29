import React, { useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';

// ── A NAME, AND HE IS ON THE BOOK ────────────────────────────────────────────
// The same way in as a wagon, for the same reason: a man adding his second driver in a yard
// on a phone has a name in his head, not a form. Type the name, tap once, he is on — and
// everything else (his number, his card, his CPC, his medical) is waiting on his own page.
//
// No email, no address, no next of kin. This book is not a personnel file and will not
// pretend to be one; it keeps the three or four things that stop a man earning.
export default function QuickDriver({ onPut }) {
  const { t } = useRoadrunnerLanguage();
  const [name, setName] = useState('');

  const put = () => {
    const who = name.trim();
    if (!who) return;
    onPut({ name: who, phone: '', notes: '', lines: [] });
    setName('');
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 7 }}>
        {t('put a driver on the book')}
      </div>

      <div style={{ display: 'flex', gap: 7, alignItems: 'stretch', flexWrap: 'wrap' }}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => { if (event.key === 'Enter') put(); }}
          placeholder={t('type a name')}
          aria-label={t('the driver')}
          autoComplete="off"
          style={{
            flex: '1 1 160px',
            minWidth: 0,
            minHeight: 48,
            padding: '9px 12px',
            background: 'rgba(255,255,255,0.78)',
            border: `1px solid ${RR.hair}`,
            borderBottom: `2px solid ${RR.birdEmber}`,
            borderRadius: 2,
            color: RR.ink,
            fontFamily: condensed,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: '0.03em',
            outline: 'none',
          }}
        />
        <SignButton tone="paperLit" onClick={put}>
          {t('on the book')}
        </SignButton>
      </div>
    </div>
  );
}