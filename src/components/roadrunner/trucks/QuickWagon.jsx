import React, { useState } from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SignButton from '@/components/roadrunner/SignButton';
import { UnitMark, TrailerMark } from '@/components/roadrunner/RoadrunnerMarks';

// ── A PLATE, AND IT IS ON ─────────────────────────────────────────────────────
// Brian, 27 December: "why does it feel like it takes loads of time to add truck trailer
// etc". It did, and the reason was that the book asked for a wagon before it had one: a
// tap created an empty record and opened a full sheet with an empty plate, an empty make,
// a kind to choose again, and a date still to come. Four decisions to write down a motor
// he could already see out of the window.
//
// So the way in is the plate. Type it, say whether it is the unit or the thing behind it,
// and it is on the book — one tap, no form, nothing to save. Everything else (make, notes,
// every date) is waiting on the wagon's own page, and none of it is asked for twice.
//
// It is deliberately one line: on a phone in a yard, a line is a line and a form is a form.
export default function QuickWagon({ onPut }) {
  const { t } = useRoadrunnerLanguage();
  const [reg, setReg] = useState('');
  const [kind, setKind] = useState('unit');
  const [notice, setNotice] = useState('');

  const put = () => {
    const plate = reg.trim().toUpperCase();
    if (!plate) {
      setNotice(t('a plate, and it is on the book.'));
      return;
    }
    setNotice('');
    onPut({ reg: plate, kind });
    setReg('');
  };

  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8C5A1E', marginBottom: 7 }}>
        {t('put a wagon on the book')}
      </div>

      <div style={{ display: 'flex', gap: 7, alignItems: 'stretch', flexWrap: 'wrap' }}>
        <input
          value={reg}
          onChange={(event) => setReg(event.target.value.toUpperCase())}
          onKeyDown={(event) => { if (event.key === 'Enter') put(); }}
          placeholder={t('SV70 ABC')}
          aria-label={t('the plate')}
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          style={{
            flex: '1 1 130px',
            minWidth: 0,
            minHeight: 48,
            padding: '9px 12px',
            background: 'rgba(255,255,255,0.78)',
            border: `1px solid ${RR.hair}`,
            borderBottom: `2px solid ${RR.birdEmber}`,
            borderRadius: 2,
            color: RR.ink,
            fontFamily: condensed,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            outline: 'none',
          }}
        />

        {/* The two shapes, not two words. A unit and a trailer are things a man can see,
            so they are drawn — and the one he has chosen is the one that is lit. */}
        {['unit', 'trailer'].map((option) => {
          const Mark = option === 'unit' ? UnitMark : TrailerMark;
          const chosen = kind === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => setKind(option)}
              aria-pressed={chosen}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                minHeight: 48,
                padding: '0 12px',
                borderRadius: 2,
                border: `1px solid ${chosen ? RR.birdEmber : RR.hair}`,
                background: chosen ? 'rgba(210,69,30,0.08)' : 'rgba(255,255,255,0.6)',
                color: chosen ? '#8A2A0E' : RR.muted,
                fontFamily: condensed,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <Mark size={19} tone="currentColor" />
              {t(option)}
            </button>
          );
        })}

        <SignButton tone="paperLit" onClick={put}>
          {t('on the book')}
        </SignButton>
      </div>

      {notice ? (
        <p style={{ margin: '8px 0 0', fontSize: 12.5, lineHeight: 1.5, color: RR.muted }} role="status">
          {notice}
        </p>
      ) : null}
    </div>
  );
}