import React from 'react';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import { LoadMark } from '@/components/roadrunner/RoadrunnerMarks';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono, label } from '@/components/roadrunner/roadrunnerUi';
import useNarrow from '@/components/roadrunner/useNarrow';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import SamNote from '@/components/roadrunner/sam/SamNote';
import { SHEET_COLUMNS, SHEET_TICKS, SAM_NOTES, WILL_NOT } from '@/components/roadrunner/samNotes';

// ── THE CHASSIS, READ BACK TO HIM ─────────────────────────────────────────────
// A man with years on the road sent one page of handwriting: the sheet he keeps, and five
// notes under it. He is not asking for a system. He is asking whether the thing can hold the
// sheet he already knows how to read, and take the typing off him.
//
// So this page does three things and no more. It prints his columns back to him as the chassis,
// because they are — eleven columns, and every one of his five notes hangs off them. It answers
// the five in his own order, in his own words, with a lamp that says where the book honestly
// stands. And it says what the book will not do, because the four things on that list are the
// four things he has been sold before.
export default function RoadrunnerSam() {
  const narrow = useNarrow(760);
  const { t } = useRoadrunnerLanguage();
  const pad = narrow ? '0 18px' : '0 26px';

  return (
    <main style={{ background: RR.bone, color: RR.ink, paddingBottom: narrow ? 40 : 64 }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: pad }}>

        <div style={{ paddingTop: narrow ? 22 : 34 }}>
          <RoadrunnerPageHead
            Mark={LoadMark}
            tone="paper"
            title="the page that came in"
            standfirst="One sheet of handwriting, sent on the 15th of December: the columns he keeps across the top, and five notes under them. Read back in his order, with what the book does about each one today."
          />
        </div>

        {/* ── HIS SHEET, AS HE DREW IT ──
            The eleven columns are the chassis. Not a feature list, not a roadmap: the sheet a
            man already keeps, and the only thing this product has to be able to hold. The three
            he ticks are marked, because those three are the lamps. */}
        <section style={{ borderTop: `2px solid ${RR.ink}`, paddingTop: 12 }}>
          <span style={{ ...label, color: '#8C5A1E' }}>{t('the sheet he keeps')}</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px 0', marginTop: 10 }}>
            {SHEET_COLUMNS.map((column, index) => (
              <span
                key={column}
                style={{
                  fontFamily: mono,
                  fontSize: 10.5,
                  letterSpacing: '0.13em',
                  textTransform: 'uppercase',
                  color: SHEET_TICKS.includes(column) ? RR.ink : RR.muted,
                  fontWeight: SHEET_TICKS.includes(column) ? 700 : 400,
                  paddingRight: 9,
                  marginRight: 9,
                  borderRight: index === SHEET_COLUMNS.length - 1 ? 'none' : `1px solid ${RR.hair}`,
                }}
              >
                {t(column)}
              </span>
            ))}
          </div>
        </section>

        {/* ── THE CHASSIS, IN ONE LINE ──
            The one dark plate on the page, the way the book's own screen is dark: this is the
            sentence that answers "does it hold what he does". Everything he asked for hangs off
            these four things, and none of them needs inventing. */}
        <section
          style={{
            marginTop: 22,
            background: RR.slate,
            border: `1px solid ${RR.steel}`,
            borderRadius: 3,
            padding: narrow ? '16px 15px' : '20px 22px',
            boxShadow: 'inset 0 1px 0 rgba(255,176,32,0.10)',
          }}
        >
          <div style={{ ...label, color: RR.amberDim, fontSize: 10.5 }}>{t('the chassis')}</div>
          <p
            style={{
              margin: '9px 0 0',
              fontFamily: condensed,
              fontSize: narrow ? 19 : 22,
              fontWeight: 800,
              lineHeight: 1.35,
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              color: RR.bone,
            }}
          >
            {t('one job')} <span style={{ color: RR.amber }}>·</span> {t('one number')}{' '}
            <span style={{ color: RR.amber }}>·</span> {t('three lamps')}{' '}
            <span style={{ color: RR.amber }}>·</span> {t('one paper')}
          </p>
          <p style={{ margin: '10px 0 0', fontFamily: condensed, fontSize: 15, lineHeight: 1.6, color: RR.dim }}>
            {t('That is the whole machine. Every note he sent hangs off one of those four, which is why none of them needs a new system built to hold it.')}
          </p>
        </section>

        {/* ── HIS FIVE, IN HIS ORDER ── */}
        <section style={{ marginTop: 26 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderBottom: `2px solid ${RR.ink}`, paddingBottom: 8 }}>
            <span style={{ ...label, color: RR.ink }}>{t('his five notes')}</span>
            <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.muted }}>
              {t('in his words')}
            </span>
          </div>
          {SAM_NOTES.map((note) => (
            <SamNote key={note.n} note={note} />
          ))}
        </section>

        {/* ── WHY THE ORDER CHANGED ──
            Said plainly, because he will notice that 3 and 4 came before 1 and 2 in the book and
            might read that as being ignored. */}
        <section style={{ marginTop: 4, borderTop: `1px solid ${RR.hair}`, paddingTop: 16 }}>
          <span style={{ ...label, color: '#8C5A1E' }}>{t('on the order')}</span>
          <p style={{ margin: '9px 0 0', fontFamily: condensed, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(18,19,15,0.82)' }}>
            {t('He wrote them in the order they annoyed him. The book builds them in the order they cost him money: the number and the lamps cost nothing and save a morning, the paper reaching the desk is the one that gets him paid, the upload is a decision that costs nothing to make, and the tacho and maintenance side is a different product wearing this one’s coat.')}
          </p>
        </section>

        {/* ── WHAT IT WILL NOT DO ──
            The four things he has been sold before. On the page, not in a policy nobody opens. */}
        <section style={{ marginTop: 26 }}>
          <div style={{ borderBottom: `2px solid ${RR.ink}`, paddingBottom: 8 }}>
            <span style={{ ...label, color: RR.ink }}>{t('what it will not do')}</span>
          </div>
          <ul style={{ listStyle: 'none', margin: '4px 0 0', padding: 0 }}>
            {WILL_NOT.map((line) => (
              <li
                key={line}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '12px 1fr',
                  gap: 10,
                  padding: '11px 0',
                  borderBottom: `1px solid ${RR.hair}`,
                  fontFamily: condensed,
                  fontSize: 15.5,
                  lineHeight: 1.6,
                  color: 'rgba(18,19,15,0.84)',
                }}
              >
                <span aria-hidden style={{ fontFamily: mono, fontSize: 11, color: '#C1121F', paddingTop: 2 }}>×</span>
                <span>{t(line)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── THE ONE HONEST FOOT ── */}
        <p
          style={{
            margin: '24px 0 0',
            paddingTop: 16,
            borderTop: `1px solid ${RR.hair}`,
            fontFamily: mono,
            fontSize: 10.5,
            lineHeight: 1.9,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: RR.muted,
          }}
        >
          {t('nothing to sign · nothing to install · the driver needs no account · it works with one bar or none, and nothing leaves the phone until he sends it')}
        </p>
      </div>
    </main>
  );
}