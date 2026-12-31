import React from 'react';
import useNarrow from '@/components/roadrunner/useNarrow';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE ENGINE CAME OFF THE DOOR, AND A SENTENCE WENT ON ──────────────────────
// Brian, 31 December: "the engine stuff is too much as well the images and plans of an engine
// don't do us any justice bro... the painting coolasfuck bro but the other stuff below don't
// make sense to me".
//
// He was right twice over, and the second one is the serious one. A cutaway V8, a dimensioned
// chassis and a JOB / PAPER / TICKET / PAID scale is three pages of workshop manual standing
// between a man and the only thing a front door owes him: a sentence saying what this is.
//
// Worse, it contradicted the product's own rule. roadrunnerPainting.js carries his words from
// 15 December — "no v8 16 liter detail for me... never mind cowboys" — which is why the
// painting has no badge and no capacity on it. The plate underneath then set 16.4 LITRE V8 in
// type a foot high. A man who knows lorries reads that as touting, and touting is exactly what
// makes him doubt the rest of the page.
//
// So the drawings are gone and the words are here, in the order a load actually runs: the job,
// the POD, the invoice, the money. Then the one limit that is honest to say before he has spent
// a morning on it. Nothing on this band is a claim that cannot be checked in the rooms below.
const INK = 'rgb(var(--record-ink))';
const PAPER = 'rgb(var(--record-paper))';
const SIGNAL = 'rgb(var(--record-signal))';

export default function FrontStatement() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);

  return (
    <section
      className="rr-front-statement"
      aria-labelledby="rr-front-what"
      style={{
        background: INK,
        color: PAPER,
        margin: narrow ? '0 -1.125rem' : 0,
        padding: narrow ? '1.1rem 1.125rem 1.2rem' : '26px 34px 30px',
      }}
    >
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <span style={{ fontFamily: mono, fontSize: 8.5, fontWeight: 700, letterSpacing: '0.26em', textTransform: 'uppercase', color: SIGNAL }}>
          {t('what this is')}
        </span>

        {/* `balance` because at handset width the line broke as "...the money's / in." — one
            orphaned word holding up the whole front door. Balanced, it breaks where a man
            would say it. */}
        <h1
          id="rr-front-what"
          style={{
            margin: '9px 0 0',
            fontFamily: condensed,
            fontSize: narrow ? 29 : 'clamp(34px, 4.4vw, 54px)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.025em',
            textWrap: 'balance',
            color: PAPER,
          }}
        >
          {t("A load isn't done till the money's in.")}
        </h1>

        <p style={{ margin: '11px 0 0', fontFamily: condensed, fontSize: narrow ? 15.5 : 17, lineHeight: 1.55, letterSpacing: '0.005em', color: 'rgb(var(--record-paper) / .86)', maxWidth: 720 }}>
          {t('Roadrunner is the paperwork for a working lorry: one sheet per load — the job, the POD signed at the gate, the invoice that follows it, and the day the money landed. The wagon’s dates and your hours sit on the same phone.')}
        </p>

        {/* The limit is a footnote, not a siren: in capitals it read as a warning sticker on
            the one band that is trying to sound like a man talking. */}
        <p style={{ margin: '14px 0 0', paddingTop: 9, borderTop: '1px solid rgb(var(--record-paper) / .22)', fontFamily: condensed, fontSize: narrow ? 12.5 : 13.5, letterSpacing: '0.01em', lineHeight: 1.5, color: 'rgb(var(--record-paper) / .62)' }}>
          {t('One phone keeps one book. It is not shared across a fleet yet.')}
        </p>
      </div>
    </section>
  );
}