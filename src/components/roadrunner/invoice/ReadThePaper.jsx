import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { RR } from '@/components/roadrunner/roadrunnerSurface';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { CameraMark, ClipMark, LoadMark } from '@/components/roadrunner/RoadrunnerMarks';
import SignButton from '@/components/roadrunner/SignButton';
import { addPapers } from '@/components/roadrunner/papers';
import { shrinkForWeb } from '@/components/climate/submit/shrinkPhoto';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { READING_PROMPT, READING_SCHEMA, applyReading, foundLines } from './paperReading';

// ── SHOOT THE PAPER, AND THE TICKET FILLS ITSELF ────────────────────────────
// One door at the top of a new ticket: put the docket in front of the camera. The paper is
// read, the fields it carries are put on the ticket, the photo stays with the ticket as the
// evidence, and the one press that does it is here rather than after four other steps.
//
// Nothing is filled until he presses, and what the paper did not carry is printed above the
// button in plain words — so a missing rate is seen before the invoice goes out, not after the
// customer's accounts department sends it back.
const OFFSCREEN = { position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden', pointerEvents: 'none' };

const ROW = { display: 'flex', gap: 10, alignItems: 'baseline', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' };

export default function ReadThePaper({ draft, onChange, onPapers, narrow }) {
  const { t } = useRoadrunnerLanguage();
  const cameraRef = useRef(null);
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(null);
  const [note, setNote] = useState('');

  const take = async (fileList) => {
    const file = Array.from(fileList || [])[0];
    if (!file) return;
    setNote('');
    setReading(null);
    setBusy(true);
    try {
      // Shrunk in the browser before it goes anywhere, like every other picture the book takes.
      let kept = file;
      if (/^image\//.test(file.type)) {
        try {
          kept = await shrinkForWeb(file);
        } catch {
          kept = file;
        }
      }
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file: kept });
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: READING_PROMPT,
        file_urls: [file_uri],
        response_json_schema: READING_SCHEMA,
      });
      setReading({ result: result || {}, doc: { name: kept.name, file_uri, added_on: new Date().toISOString() } });
    } catch (e) {
      setNote(t('that paper could not be read. try again, flatter and in better light.'));
    } finally {
      setBusy(false);
      if (cameraRef.current) cameraRef.current.value = '';
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const put = () => {
    const { next, filled, added } = applyReading(draft, reading.result);
    onChange(next);
    if (reading.doc) onPapers(addPapers(draft.documents, [reading.doc]).documents);
    const what = [
      ...filled.length ? [t('filled {n}', { n: filled.length })] : [],
      ...added.length ? [t(added.length === 1 ? 'added 1 line' : 'added {n} lines', { n: added.length })] : [],
    ].join(' · ');
    setNote(what ? t('{what}. check every figure against the paper.', { what }) : t('the paper had nothing this ticket was missing.'));
    setReading(null);
  };

  const rows = reading ? foundLines(reading.result) : [];

  return (
    <div style={{ borderTop: `1px solid ${RR.steel}`, paddingTop: 16 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amberDim, marginBottom: 10 }}>
        <LoadMark size={14} tone={RR.amberDim} />
        {t('read the paper onto the ticket')}
      </div>

      <div style={{ fontFamily: condensed, fontSize: narrow ? 16 : 17, lineHeight: 1.35, color: RR.dim, marginBottom: 12, maxWidth: '52ch' }}>
        {t('shoot the docket and the book puts on what it says. a rate it cannot see stays blank and is named below — it never makes one up.')}
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <SignButton tone="lit" onClick={() => cameraRef.current?.click()} disabled={busy}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <CameraMark size={15} tone={RR.onAccent} />
            {busy ? t('reading…') : t('take the photo')}
          </span>
        </SignButton>
        <SignButton tone="quiet" onClick={() => fileRef.current?.click()} disabled={busy}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <ClipMark size={14} tone={RR.bone} />
            {t('or a file')}
          </span>
        </SignButton>
      </div>

      <input ref={cameraRef} type="file" accept="image/*" capture="environment" style={OFFSCREEN} onChange={(e) => take(e.target.files)} />
      <input ref={fileRef} type="file" accept="image/*,application/pdf" style={OFFSCREEN} onChange={(e) => take(e.target.files)} />

      {note ? (
        <div style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.amberDim, marginTop: 12, lineHeight: 1.8 }}>
          {note}
        </div>
      ) : null}

      {reading ? (
        <div style={{ marginTop: 14, border: `1px solid ${RR.steel}`, background: RR.panel, padding: '14px 14px 16px' }}>
          <div style={{ ...mono, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.faint, marginBottom: 6 }}>
            {t('the paper says')}
          </div>
          <div style={{ fontFamily: condensed, fontSize: 16, fontWeight: 800, color: RR.bone, marginBottom: 8 }}>
            {reading.result.what_it_is || t('a paper')}
          </div>

          {rows.map(([word, value], index) => (
            <div key={`${word}-${index}`} style={ROW}>
              <span style={{ fontFamily: mono, fontSize: 8.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: RR.faint, flex: '0 0 76px' }}>{word}</span>
              <span style={{ fontFamily: condensed, fontSize: 14.5, color: RR.bone, flex: 1, minWidth: 0, wordBreak: 'break-word' }}>{value}</span>
            </div>
          ))}

          {reading.result.unreadable ? (
            <div style={{ fontFamily: mono, fontSize: 9, letterSpacing: '0.1em', lineHeight: 1.8, textTransform: 'uppercase', color: RR.stop, marginTop: 10 }}>
              {t('could not be read: {what}', { what: reading.result.unreadable })}
            </div>
          ) : null}

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
            <SignButton tone="lit" onClick={put}>{t('put it on the ticket')}</SignButton>
            <SignButton tone="quiet" onClick={() => setReading(null)}>{t('leave it')}</SignButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}