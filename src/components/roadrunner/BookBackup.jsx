import React, { useRef, useState } from 'react';
import { ArchiveMark, PaperMark } from './RoadrunnerMarks';
import SignButton from './SignButton';
import { countsOf, handOverBook, mergeBook, openHandover, readWholeBook } from './bookBackup';
import { RR } from './roadrunnerBrand';
import { condensed, mono } from './roadrunnerUi';
import { useRoadrunnerLanguage } from './RoadrunnerLanguage';

// ── ONE FILE, AND THE PROOF THAT NOTHING WAS LOST ON THE WAY ──────────────────
// Brian, 29 December: "you sure can share records etc what cowboys need to source… zero loss
// and secure beyond". The book was already leaving the phone as a file, but only half of it:
// the tickets and the versions went, and the jobs, the wagons, the men and the readings stayed
// behind. A hand-over that drops half the book is not a hand-over.
//
// So this is the whole shelf, sealed, and it can be locked with a passphrase. Two people can
// prove the file is the file by reading one block of the seal down a phone. Nothing is sent
// anywhere and nothing is stored on a server: it is a file a man carries, which is the only
// kind that works in a yard with no signal.
const OFFSCREEN = { position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden', pointerEvents: 'none' };
const SEAL_FONT = mono;

export default function BookBackup({ onRestored }) {
  const { t } = useRoadrunnerLanguage();
  const fileRef = useRef(null);
  const [passphrase, setPassphrase] = useState('');
  const [note, setNote] = useState('');
  const [seal, setSeal] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const counts = countsOf(readWholeBook());

  const handOver = async () => {
    setBusy(true);
    setNote('');
    setSeal('');
    try {
      const made = await handOverBook({ passphrase });
      setSeal(made.seal);
      setNote(
        t('{n} records written to a file. Keep it somewhere that is not this phone.', {
          n: made.counts.tickets + made.counts.jobs + made.counts.vehicles + made.counts.drivers,
        })
      );
    } catch (e) {
      setNote(t(e.message === 'nothing on the book yet' ? 'nothing on the book yet' : 'That did not save. Try it again.'));
    } finally {
      setBusy(false);
    }
  };

  const takeIn = async (files) => {
    const file = files?.[0];
    if (!file) return;
    setBusy(true);
    setNote('');
    setSeal('');
    try {
      const opened = await openHandover(file, passphrase);
      const added = mergeBook(opened.book);
      const total = added.tickets + added.versions + added.jobs + added.wagons + added.drivers;
      setSeal(opened.seal);
      setNote(
        total
          ? t('{n} records put in. Nothing already on this phone was touched.', { n: total })
          : t('Everything in that file is already on this phone.')
      );
      if (total && onRestored) onRestored();
    } catch (e) {
      const known = ['that hand-over is locked', 'the seal does not match', 'not a roadrunner handover'];
      setNote(t(known.includes(e.message) ? e.message : 'That file would not open.'));
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const copySeal = async () => {
    try {
      await navigator.clipboard.writeText(seal);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div style={{ borderTop: `1px solid ${RR.hair}`, paddingTop: 14, marginBottom: 18 }}>
      <div style={{ fontFamily: condensed, fontSize: 15, fontWeight: 800, letterSpacing: '0.02em', color: RR.ink }}>
        {t('Hand the book over')}
      </div>
      <p style={{ margin: '5px 0 11px', fontSize: 13, lineHeight: 1.6, color: RR.birdUmber, maxWidth: '52ch' }}>
        {t('Every ticket, version, job, wagon, driver and reading leaves as one file, with a seal. The seal is the proof nothing was lost on the way.')}
      </p>
      <div style={{ fontFamily: SEAL_FONT, fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted, marginBottom: 11 }}>
        {t('on this phone:')} {counts.tickets} · {counts.jobs} · {counts.vehicles} · {counts.drivers}
      </div>

      <label style={{ display: 'block', marginBottom: 12 }}>
        <span style={{ display: 'block', fontFamily: SEAL_FONT, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.birdUmber, marginBottom: 5 }}>
          {t('Passphrase (optional)')}
        </span>
        <input
          type="password"
          value={passphrase}
          onChange={(event) => setPassphrase(event.target.value)}
          placeholder={t('the same words at both ends — the file is unreadable without them')}
          autoComplete="new-password"
          style={{
            width: '100%',
            minHeight: 46,
            padding: '9px 11px',
            background: 'rgba(255,255,255,0.8)',
            border: `1px solid ${RR.hair}`,
            borderBottom: `2px solid ${RR.birdEmber}`,
            borderRadius: 2,
            color: RR.ink,
            fontFamily: condensed,
            fontSize: 16,
            outline: 'none',
          }}
        />
      </label>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <SignButton size="sm" tone="paperLit" onClick={handOver} disabled={busy}>
          <ArchiveMark size={13} tone={RR.birdEmber} /> {busy ? t('Writing it…') : t('Hand the book over')}
        </SignButton>
        <SignButton size="sm" tone="paper" onClick={() => fileRef.current?.click()} disabled={busy}>
          <PaperMark size={13} tone={RR.birdUmber} /> {busy ? t('Putting it in…') : t('Take a book in')}
        </SignButton>
      </div>
      <input ref={fileRef} type="file" accept="application/json,.json" onChange={(e) => takeIn(e.target.files)} style={OFFSCREEN} />

      {seal ? (
        <div style={{ marginTop: 13, padding: '10px 11px', border: `1px solid ${RR.hair}`, borderLeft: `3px solid ${RR.birdEmber}`, background: 'rgba(255,255,255,0.66)' }}>
          <div style={{ fontFamily: SEAL_FONT, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.birdUmber }}>
            {t('The seal matches. Nothing was lost on the way.')}
          </div>
          <code style={{ display: 'block', marginTop: 6, fontFamily: SEAL_FONT, fontSize: 11.5, lineHeight: 1.5, wordBreak: 'break-all', color: RR.ink }}>
            {seal.slice(0, 32)}
          </code>
          <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.5, color: RR.birdUmber }}>
            {t('Send this block to the other end so they can check it against theirs.')}
          </div>
          <button
            type="button"
            onClick={copySeal}
            style={{ marginTop: 6, minHeight: 40, padding: 0, border: 0, background: 'none', color: RR.birdEmber, fontFamily: SEAL_FONT, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}
          >
            {copied ? t('seal copied') : t('Copy the seal')}
          </button>
        </div>
      ) : null}

      {note ? (
        <div style={{ fontFamily: condensed, fontSize: 12.5, color: RR.birdUmber, marginTop: 9, lineHeight: 1.5 }}>
          {note}
        </div>
      ) : null}

      <p style={{ margin: '10px 0 0', fontSize: 11.5, lineHeight: 1.6, color: RR.muted, maxWidth: '52ch' }}>
        {t('Nothing is stored and nothing is sent. You carry the file.')}
      </p>
    </div>
  );
}