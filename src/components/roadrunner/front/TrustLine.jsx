import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useNarrow from '@/components/roadrunner/useNarrow';

// ── THE TWO FACTS A DRIVER SHOULD NOT HAVE TO TAKE ON TRUST ───────────────────
// Every app a driver is handed now watches him. So the front door says, in the same plain
// voice as the rest of the book, the two things that are true here and are checkable:
//
//   Nothing leaves the phone. There is no tracker, no account, no analytics, no push, and no
//   server holding a copy of his day. That is not a promise about our intentions — it is what
//   the code does, and the code is public.
//
//   And it is open source, under the AGPL-3.0 — the licence this repository actually carries.
//   The spec that asked for this line said MIT. Printing MIT would be a false statement about
//   a legal document, which is exactly the sort of thing a man finds out at the worst moment,
//   so the line names the licence that is on the repository. If the repository is ever
//   relicensed, this line changes with it.
export default function TrustLine() {
  const { t } = useRoadrunnerLanguage();
  // The same gutter as the plate above it and the work record below it. See SafetyLine.
  const narrow = useNarrow(760);

  const fact = {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    fontFamily: mono,
    fontSize: 9.5,
    letterSpacing: '0.13em',
    textTransform: 'uppercase',
    color: RR.faint,
    lineHeight: 1.7,
  };

  return (
    <div
      className="rr-trust"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px 18px',
        alignItems: 'baseline',
        padding: narrow ? '11px 0' : '11px 16px',
        borderTop: `1px solid ${RR.steel}`,
        borderBottom: `1px solid ${RR.steel}`,
        background: RR.panel,
      }}
    >
      <span style={fact}>
        <span aria-hidden="true" style={{ color: RR.amberDim }}>●</span>
        {t('no live tracking · nothing leaves this phone')}
      </span>
      <span style={fact}>
        <span aria-hidden="true" style={{ color: RR.amberDim }}>●</span>
        {t('open source · AGPL-3.0')}
      </span>
      <span style={fact}>
        <span aria-hidden="true" style={{ color: RR.amberDim }}>●</span>
        {t('no account · no adverts')}
      </span>
    </div>
  );
}