import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import { ArchiveMark } from '@/components/roadrunner/RoadrunnerMarks';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE OTHER END OF THE CONVERSATION ─────────────────────────────────────────
// Brian, 20 December: "you sure it's wired... can stored what needed in right place... nothing
// missing, zero loss as foundation."
//
// He was right to ask, and the answer was no. A driver could send a case from his phone and it
// landed in a private table that nothing on earth ever opened — which is not zero loss, it is
// a letter posted into a locked drawer. The writing end was wired; the reading end did not
// exist. This is the reading end: what came in, in the driver's own words, with the book's
// reading kept beside it and not blended into it, and the honest note about the pictures —
// they are still on his phone, because that is where they were promised to stay.
const when = (iso) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return '';
  }
};

export default function AdminRoadrunnerCases() {
  const { t } = useRoadrunnerLanguage();
  const narrow = useNarrow(760);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.RoadrunnerWord
      .filter({}, { sort: '-created_date', limit: 100 })
      .then((page) => setCases(page.items || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: narrow ? '16px 14px 40px' : '26px 18px 34px', color: RR.ink }}>
      {/* The sheet's own page, like every other room: 900 was a fourth width invented by one
          keeper's screen. These are letters to read, so they are read at the sheet's measure. */}
      <div style={{ maxWidth: 'var(--rr-page)', margin: '0 auto' }}>
        <RoadrunnerPageHead
          tone="paper"
          Mark={ArchiveMark}
          title="what came in"
          standfirst="What drivers sent in, in their own words. The book's reading sits under each one, kept apart from the man's own account. Nobody sees this but the keeper."
        />

        {loading ? (
          <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.muted, padding: '40px 0' }}>
            {t('opening the post…')}
          </div>
        ) : cases.length === 0 ? (
          <div
            style={{
              border: `1px solid ${RR.hair}`,
              borderLeft: `3px solid ${RR.birdEmber}`,
              borderRadius: 3,
              background: 'rgba(255,255,255,0.7)',
              padding: narrow ? '15px 15px 17px' : '19px 22px 21px',
            }}
          >
            <div style={{ fontFamily: condensed, fontSize: narrow ? 15.5 : 17, fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase', lineHeight: 1.25, color: RR.ink }}>
              {t('nothing has come in yet')}
            </div>
            <p style={{ margin: '9px 0 0', fontSize: narrow ? 13.5 : 14, lineHeight: 1.68, color: 'rgba(18,19,15,0.76)', maxWidth: '48ch' }}>
              {t('A driver sends a case in from his own phone, on the page at /roadrunner/your-say. The moment one arrives it lands here, with the book’s reading of it beside his words.')}
            </p>
          </div>
        ) : (
          <div style={{ borderTop: `1px solid ${RR.hair}` }}>
            {cases.map((item) => (
              <article key={item.id} style={{ borderBottom: `1px solid ${RR.hair}`, padding: narrow ? '15px 0 17px' : '18px 0 20px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'baseline', marginBottom: 8 }}>
                  <span style={{ fontFamily: condensed, fontSize: narrow ? 15 : 16.5, fontWeight: 800, letterSpacing: '0.02em', textTransform: 'uppercase', color: RR.ink }}>
                    {item.name || t('no name given')}
                  </span>
                  <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.muted }}>
                    {when(item.created_date)}
                  </span>
                </div>

                {[item.trade, item.years, item.place].filter(Boolean).length ? (
                  <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.05em', color: RR.muted, marginBottom: 9 }}>
                    {[item.trade, item.years, item.place].filter(Boolean).join(' · ')}
                  </div>
                ) : null}

                <p style={{ margin: '0 0 10px', fontSize: narrow ? 14.5 : 15.5, lineHeight: 1.7, color: RR.ink, borderLeft: `2px solid ${RR.birdEmber}`, paddingLeft: 12 }}>
                  {item.problem}
                </p>

                {item.first_fix ? (
                  <p style={{ margin: '0 0 10px', fontSize: 13.5, lineHeight: 1.6, color: 'rgba(18,19,15,0.8)' }}>
                    <strong style={{ fontFamily: mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.muted, display: 'block', marginBottom: 3 }}>
                      {t('the first thing he would fix')}
                    </strong>
                    {item.first_fix}
                  </p>
                ) : null}

                {item.intel ? (
                  <pre style={{ margin: '0 0 10px', fontFamily: mono, fontSize: 11.5, lineHeight: 1.65, color: 'rgba(18,19,15,0.72)', whiteSpace: 'pre-wrap', background: 'rgba(255,255,255,0.6)', border: `1px solid ${RR.hair}`, borderRadius: 3, padding: '10px 12px' }}>
                    {item.intel}
                  </pre>
                ) : null}

                <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.05em', color: RR.muted }}>
                  {item.evidence_count
                    ? t('{n} pictures kept — they stay on his phone, in the case they belong to', { n: item.evidence_count })
                    : t('no pictures kept with it')}
                  {item.email ? (
                    <>
                      {' · '}
                      <a href={`mailto:${item.email}`} style={{ color: RR.birdEmber, fontWeight: 700 }}>
                        {t('answer him')}
                      </a>
                    </>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}