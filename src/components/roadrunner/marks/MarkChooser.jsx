import React from 'react';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { RUN_MARKS } from '@/components/roadrunner/marks/markSet';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── PICK THE MARK THIS RUN WEARS ────────────────────────────────────────────────
// A grid of what is already drawn, at a size a glove can hit, with the mark filled in the
// book's own amber. One tap chooses and closes — there is no save button, because a man
// choosing a sticker does not expect to be asked twice.
export default function MarkChooser({ chosen, onPick }) {
  const { t } = useRoadrunnerLanguage();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
      {RUN_MARKS.map(({ key, word, Mark }) => {
        const on = chosen === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onPick(key)}
            aria-pressed={on}
            style={{
              display: 'grid',
              justifyItems: 'center',
              alignContent: 'center',
              gap: 8,
              minHeight: 86,
              padding: '10px 4px',
              border: `1px solid ${on ? 'rgb(var(--rr-ui-accent))' : 'rgb(var(--rr-ui-rule))'}`,
              background: on ? 'rgb(var(--rr-ui-accent) / .14)' : 'transparent',
              color: 'rgb(var(--rr-ui-ink))',
              cursor: 'pointer',
            }}
          >
            <Mark size={28} tone={on ? 'rgb(var(--rr-ui-accent))' : 'rgb(var(--rr-ui-ink) / .78)'} />
            <span
              style={{
                fontFamily: mono,
                fontSize: 8.6,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                lineHeight: 1.35,
                textAlign: 'center',
              }}
            >
              {t(word)}
            </span>
          </button>
        );
      })}
    </div>
  );
}