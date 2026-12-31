import React, { useMemo, useState } from 'react';
import useBookSignal from '@/components/roadrunner/useBookSignal';
import { safetyCopy } from '@/components/roadrunner/safetyCopy';
import { handOverBook, restoreSafetyCopy } from '@/components/roadrunner/bookBackup';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import useNarrow from '@/components/roadrunner/useNarrow';

// The date the copy was kept, said the way a man says it out loud.
const dayWords = (value) => {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
};

const action = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 40,
  padding: '0 13px',
  borderRadius: 2,
  border: '1px solid rgba(255,255,255,0.26)',
  background: 'transparent',
  color: RR.bone,
  fontFamily: condensed,
  fontSize: 11.5,
  fontWeight: 800,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  cursor: 'pointer',
};

// ── THE ONE THING A BOOK ON A PHONE OWES A MAN ────────────────────────────────
// The book takes a copy of itself once a day (see safetyCopy.js) and this is where it says
// so, in the same graphite as the plate above it, because it is part of the machine and not a
// settings row. Two plain facts and two plain actions:
//
//   the date it last kept a copy of itself, on this phone;
//   one tap to take a copy OFF the phone, which is the only copy that survives losing it.
//
// The second action puts the kept copy back through the same sealed, merge-only door as any
// hand-over, so it can restore a ticket a wrong tap deleted and can never roll a newer one
// backwards. Nothing here is claimed beyond what it does, and the one line underneath says
// which copy does which job rather than letting a man assume.
export default function SafetyLine() {
  const { t } = useRoadrunnerLanguage();
  // ── ONE GUTTER DOWN THE WHOLE FRONT DOOR ────────────────────────────────
  // On a handset the front page stacked five different left edges: the painting and the work
  // record at the column's own inset, the plate, the safety strip and the trust strip a further
  // 16px in, and the yard card further still. Nothing was broken; everything was just slightly
  // out of line with the thing above it, which is exactly what a man means when he says it is
  // not in the right place. On the glass the strips now take the column's gutter and keep their
  // own only on a desk, where the column is 580 and the strip needs the padding.
  const narrow = useNarrow(760);
  const version = useBookSignal();
  const copy = useMemo(() => safetyCopy(), [version]);
  const [busy, setBusy] = useState('');
  const [said, setSaid] = useState('');
  const [confirming, setConfirming] = useState(false);

  const take = async () => {
    setBusy('take');
    setSaid('');
    try {
      await handOverBook({});
      setSaid(t('the file is in your downloads — put it somewhere that is not this phone'));
    } catch (error) {
      setSaid(error?.message === 'nothing on the book yet' ? t('nothing on the book yet') : t('the copy could not be made'));
    } finally {
      setBusy('');
    }
  };

  const putBack = async () => {
    setBusy('back');
    setSaid('');
    setConfirming(false);
    try {
      const added = await restoreSafetyCopy();
      const total = Object.values(added).reduce((sum, count) => sum + count, 0);
      setSaid(
        total
          ? t('put back {n} — everything already here was left alone', { n: total })
          : t('nothing was missing — the book is already whole')
      );
    } catch (error) {
      setSaid(error?.message === 'no copy on this phone yet' ? t('no copy on this phone yet') : t('the copy could not be put back'));
    } finally {
      setBusy('');
    }
  };

  return (
    <div style={{ background: RR.cab, borderBottom: '1px solid rgba(0,0,0,0.55)', padding: narrow ? '13px 0 14px' : '13px 16px 14px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
          <span
            aria-hidden="true"
            style={{ width: 6, height: 6, borderRadius: '50%', background: copy ? RR.amber : 'rgba(255,255,255,0.28)', flexShrink: 0, transform: 'translateY(-1px)' }}
          />
          <span style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: RR.faint }}>
            {t('a copy of itself')}
          </span>
          <span style={{ fontFamily: condensed, fontSize: 14.5, fontWeight: 800, letterSpacing: '0.03em', color: copy ? RR.amber : RR.dim }}>
            {copy ? dayWords(copy.on) : t('not kept yet')}
          </span>
          <span style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
            <button type="button" onClick={take} disabled={busy === 'take'} style={{ ...action, color: RR.amber, borderColor: 'rgba(255,176,32,0.5)' }}>
              {busy === 'take' ? t('taking it…') : t('take a copy off the phone')}
            </button>
            {copy ? (
              confirming ? (
                <>
                  <button type="button" onClick={putBack} disabled={busy === 'back'} style={{ ...action, color: RR.amber, borderColor: 'rgba(255,176,32,0.5)' }}>
                    {busy === 'back' ? t('putting it back…') : t('yes, put it back')}
                  </button>
                  <button type="button" onClick={() => setConfirming(false)} style={action}>
                    {t('leave it')}
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => setConfirming(true)} style={action}>
                  {t('put it back')}
                </button>
              )
            ) : null}
          </div>
        </div>

        {/* ── THE LINE A MAN HAS TO READ IS NOT A LABEL ────────────────────────────
            This sentence is the only place on the front door that says what would actually be
            lost, so it was set in nine-pixel uppercase monospace — the type a machine uses for
            a field name, not the type a man uses for a warning. It is a sentence now, at a
            sentence's size, and it says the three things in the order they matter: it is kept
            here, clearing the browser clears it, the file off the phone is the one that
            survives losing it. */}
        <p style={{ margin: '8px 0 0', fontFamily: condensed, fontSize: 13, letterSpacing: '0.01em', color: RR.dim, lineHeight: 1.5 }}>
          {said
            ? said
            : confirming
              ? t('This puts back what the copy holds. It never overwrites what is here.')
              : t('Kept once a day, on this phone. Clearing the browser clears it. The file you take off is the only one that survives a lost phone.')}
        </p>
      </div>
    </div>
  );
}