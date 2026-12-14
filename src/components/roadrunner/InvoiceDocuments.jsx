import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Camera, Plus, X } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { btnAmber, condensed, mono } from './roadrunnerUi';
import { ClipMark, LoadMark } from './RoadrunnerMarks';
import PaperThumb from './PaperThumb';
import PaperHelp from './PaperHelp';
import { addPapers, namesOn, tidyPapers } from './papers';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE PAPERS THAT GO WITH THE JOB ───────────────────────────────────────────
// The signed POD, the CMR, the weighbridge ticket, a photograph of a delivery note with
// mud on it. They stay on the invoice they belong to, in private storage, so nobody has to
// go looking through a phone three weeks later.
//
// This was two permanent buttons — "Photo" and "Attach a document" — which read as the same
// control printed twice, and a third door in the paste-a-block box quietly attached the same
// sheet again. So it is one door now, opened into the two things a driver actually does at a
// gate: photograph the sheet in his hand, or attach the file the office sent him.
//
// And the papers are paper. A POD is a piece of paper on a dash, not a row in a list of
// grey rectangles, so each one is drawn as a bone sheet with the ink on it and a lit edge
// down its side — the same paper-and-ink the rest of the platform is printed in, sitting on
// the dark of the cab where it belongs.
const OFFSCREEN = {
  position: 'absolute',
  width: 1,
  height: 1,
  opacity: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
};

const shortDate = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const door = {
  flex: 1,
  minWidth: 130,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  background: RR.bone,
  color: RR.ink,
  border: '1px solid rgba(26,22,18,0.18)',
  borderRadius: 3,
  padding: '13px 10px',
  fontFamily: condensed,
  fontSize: 14,
  fontWeight: 700,
  cursor: 'pointer',
};

const smallLink = {
  background: 'transparent',
  border: 'none',
  padding: 0,
  cursor: 'pointer',
  fontFamily: mono,
  fontSize: 9.5,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: RR.muted,
};

export default function InvoiceDocuments({ documents, onChange, invoice }) {
  const { t } = useRoadrunnerLanguage();
  const fileRef = useRef(null);
  const cameraRef = useRef(null);
  const [choosing, setChoosing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [helpFor, setHelpFor] = useState(null);

  const papers = tidyPapers(documents);

  const attach = async (fileList) => {
    const chosen = Array.from(fileList || []);
    if (!chosen.length) return;
    setNote('');
    setChoosing(false);

    // Turned away before it is uploaded, not after: a paper already on this invoice is
    // already on this invoice, and a second copy of it helps nobody check anything.
    const on = namesOn(papers);
    const keep = [];
    const already = [];
    for (const file of chosen) {
      const key = file.name.trim().toLowerCase();
      if (on.has(key)) {
        already.push(file.name);
      } else {
        on.add(key);
        keep.push(file);
      }
    }
    if (already.length) {
      setNote(t('{names} already on here.', { names: already.join(', ') }));
    }
    if (!keep.length) {
      if (fileRef.current) fileRef.current.value = '';
      if (cameraRef.current) cameraRef.current.value = '';
      return;
    }

    setBusy(true);
    try {
      const added = [];
      for (const file of keep) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
        added.push({ name: file.name, file_uri, added_on: new Date().toISOString() });
      }
      onChange(addPapers(papers, added).documents);
    } catch (e) {
      setNote('That one did not go up. Try it again.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
      if (cameraRef.current) cameraRef.current.value = '';
    }
  };

  const open = async (doc) => {
    const tab = window.open('', '_blank');
    const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({ file_uri: doc.file_uri });
    if (tab) {
      tab.opener = null;
      tab.location.replace(signed_url);
    }
  };

  const remove = (doc) => {
    if (helpFor === doc) setHelpFor(null);
    onChange(papers.filter((paper) => paper !== doc));
  };

  return (
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 11 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amberDim }}>
          <ClipMark size={14} tone={RR.amberDim} />
          {t('papers — POD, CMR, weighbridge')}
        </span>
        <button
          type="button"
          onClick={() => setChoosing((open) => !open)}
          disabled={busy}
          style={{ ...btnAmber, padding: '8px 13px', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 7, opacity: busy ? 0.7 : 1 }}
        >
          {busy ? (
            <>
              <LoadMark size={13} tone={RR.cab} /> {t('putting it up…')}
            </>
          ) : (
            <>
              <Plus size={14} /> {t(choosing ? 'never mind' : 'add a paper')}
            </>
          )}
        </button>
      </div>

      {/* The two things a driver actually does, and only when he is doing them. */}
      {choosing && !busy ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 11 }}>
          <button type="button" onClick={() => cameraRef.current?.click()} style={door}>
            <Camera size={16} /> {t('photograph it')}
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} style={door}>
            <Plus size={16} /> {t('the file from the office')}
          </button>
        </div>
      ) : null}

      {/* Not `hidden`. A display:none file input is refused by some phone browsers when the
          tap comes from the button beside it, which is exactly how a driver standing at a
          gate is trying to use it. Off-screen but present always works. */}
      <input
        ref={fileRef}
        type="file"
        multiple
        accept="image/*,application/pdf"
        onChange={(e) => attach(e.target.files)}
        style={OFFSCREEN}
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => attach(e.target.files)}
        style={OFFSCREEN}
      />

      {note ? (
        <div style={{ fontSize: 12.5, color: RR.neon, marginBottom: 9, fontFamily: condensed }}>{t(note)}</div>
      ) : null}

      {papers.length === 0 ? (
        <div style={{ fontSize: 13, color: RR.faint, fontFamily: condensed, lineHeight: 1.5 }}>
          {t('Nothing on here yet. A POD photographed at the gate is worth more than a memory of it three weeks later.')}
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 7 }}>
          {papers.map((doc) => (
            <div key={doc.file_uri || doc.name}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: RR.bone,
                  color: RR.ink,
                  borderLeft: `3px solid ${RR.amber}`,
                  borderRadius: 3,
                  padding: '8px 10px',
                  boxShadow: '0 1px 0 rgba(0,0,0,0.45), 0 8px 18px rgba(0,0,0,0.32)',
                }}
              >
                <PaperThumb doc={doc} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: condensed,
                      fontSize: 14.5,
                      fontWeight: 700,
                      lineHeight: 1.25,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {doc.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                    {shortDate(doc.added_on) ? (
                      <span style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: RR.muted }}>
                        {shortDate(doc.added_on)}
                      </span>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setHelpFor(helpFor === doc ? null : doc)}
                      style={{ ...smallLink, color: RR.signRed, fontWeight: 700 }}
                    >
                      {t('ask about it')}
                    </button>
                    <button type="button" onClick={() => open(doc)} style={smallLink}>
                      {t('open')}
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => remove(doc)}
                  title={t('Take this paper off')}
                  aria-label={t('Take this paper off')}
                  style={{ background: 'transparent', border: 'none', color: RR.muted, cursor: 'pointer', padding: 4, lineHeight: 0 }}
                >
                  <X size={14} />
                </button>
              </div>

              {helpFor === doc ? (
                <PaperHelp doc={doc} invoice={invoice} onClose={() => setHelpFor(null)} />
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}