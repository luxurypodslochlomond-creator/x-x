import React, { useRef, useState } from 'react';
import { ArchiveMark, PaperMark } from './RoadrunnerMarks';
import SignButton from './SignButton';
import { exportBook, restoreBook } from './bookBackup';
import { RR } from './roadrunnerBrand';
import { condensed } from './roadrunnerUi';
import { useRoadrunnerLanguage } from './RoadrunnerLanguage';

// ── ONE FILE, SO THE BOOK IS NOT A BET ────────────────────────────────────────
// Two plates at the top of the drawer and nothing else: save the whole book, or put one
// back. No schedule, no account, no cloud — a file he keeps, which is the only kind of
// backup that works on a phone with no signal in a yard.
const OFFSCREEN = {
  position: 'absolute',
  width: 1,
  height: 1,
  opacity: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
};

export default function BookBackup({ onRestored }) {
  const { t } = useRoadrunnerLanguage();
  const fileRef = useRef(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const save = () => {
    try {
      const count = exportBook();
      setNote(t('{n} tickets saved to a file. Keep it somewhere that is not this phone.', { n: count }));
    } catch (e) {
      setNote(t('That did not save. Try it again.'));
    }
  };

  const putBack = async (files) => {
    const file = files?.[0];
    if (!file) return;
    setBusy(true);
    setNote('');
    try {
      const count = await restoreBook(file);
      setNote(
        count
          ? t('{n} tickets put back. Nothing already here was touched.', { n: count })
          : t('Every ticket in that file is already here.')
      );
      if (count && onRestored) onRestored();
    } catch (e) {
      setNote(t('That file is not a roadrunner book.'));
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div style={{ borderTop: `1px solid ${RR.hair}`, paddingTop: 13, marginBottom: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <SignButton size="sm" tone="paperLit" onClick={save}>
          <ArchiveMark size={13} tone={RR.birdEmber} /> {t('save the whole book')}
        </SignButton>
        <SignButton size="sm" tone="paper" onClick={() => fileRef.current?.click()} disabled={busy}>
          <PaperMark size={13} tone={RR.birdUmber} /> {busy ? t('putting it back…') : t('put a book back')}
        </SignButton>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        onChange={(e) => putBack(e.target.files)}
        style={OFFSCREEN}
      />
      {note ? (
        <div style={{ fontFamily: condensed, fontSize: 12.5, color: RR.birdUmber, marginTop: 9, lineHeight: 1.5 }}>
          {note}
        </div>
      ) : null}
    </div>
  );
}