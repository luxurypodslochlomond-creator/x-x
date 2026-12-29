import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { LockMark, WayMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { heldForPapers, STOPPING } from '@/components/roadrunner/papers/paidPapers';

// ── THE ONE THING HOLDING THE MONEY ───────────────────────────────────────────
// A ticket can be perfect and still not be paid, and the reason is almost never the
// price. It is a signature that was never taken, a CMR that stayed in the cab, a zero
// that nobody wrote "reverse charge" beside. Those are not opinions and they are not
// advice — every line below is read off this invoice, and a man can check each one
// against the paper in his hand.
//
// It sits above the two buttons on purpose. The reason comes before the action: if the
// answer is "there is no signature on here", the next thing his thumb should meet is
// the camera, and he should already know why.
export default function HeldForPapers({ invoice, papers, jobs }) {
  const { t } = useRoadrunnerLanguage();
  const findings = heldForPapers({ invoice, papers, jobs });
  if (!findings.length) return null;

  const stopping = STOPPING(findings);
  const headline = stopping
    ? t(stopping === 1 ? '1 thing will stop this being paid' : '{n} things will stop this being paid', { n: stopping })
    : t('Nothing here stops it. These will slow it.');

  return (
    <div style={{ borderLeft: `3px solid ${stopping ? RR.signRed : RR.amber}`, paddingLeft: 11, marginBottom: 14 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
        <LockMark size={13} tone={stopping ? RR.signRed : RR.amberDim} />
        <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: stopping ? RR.signRed : RR.amberDim }}>
          {t('held for papers')}
        </span>
      </div>

      <div style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase', lineHeight: 1.2, color: RR.bone, marginBottom: 9 }}>
        {headline}
      </div>

      <div style={{ display: 'grid', gap: 11 }}>
        {findings.map((finding) => (
          <div key={finding.key}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, fontFamily: condensed, fontSize: 13.5, fontWeight: 700, lineHeight: 1.3, color: finding.stops ? RR.signRed : RR.bone }}>
              <span aria-hidden="true" style={{ width: 5, height: 5, borderRadius: 1, background: finding.stops ? RR.signRed : RR.amber, flexShrink: 0, transform: 'translateY(-2px)' }} />
              {t(finding.title)}
            </div>
            <div style={{ fontFamily: condensed, fontSize: 12.5, lineHeight: 1.5, color: RR.faint, marginTop: 3 }}>
              {t(finding.why)}
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'flex-start', gap: 5, fontFamily: condensed, fontSize: 12.5, fontWeight: 700, lineHeight: 1.4, color: RR.bone, marginTop: 4 }}>
              <WayMark size={12} tone={RR.amber} />
              {t(finding.doThis)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}