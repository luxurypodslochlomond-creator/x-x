import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Camera, Plus, X } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { btnQuiet, mono } from './roadrunnerUi';
import { ClipMark } from './RoadrunnerMarks';
import PaperThumb from './PaperThumb';

// The papers that go with a job: the signed POD, the CMR, the weighbridge ticket,
// a photo of the delivery note with mud on it. Kept with the invoice so nobody has
// to go looking through a phone's camera roll three weeks later.
//
// Two doors, because a driver at a gate does two different things: he photographs the
// sheet in his hand, or he attaches the PDF the office already sent him.
const OFFSCREEN = {
  position: 'absolute',
  width: 1,
  height: 1,
  opacity: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
};

export default function InvoiceDocuments({ documents, onChange }) {
  const inputRef = useRef(null);
  const cameraRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const attach = async (files) => {
    setError('');
    setBusy(true);
    try {
      const added = [];
      for (const file of Array.from(files)) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
        added.push({ name: file.name, file_uri, added_on: new Date().toISOString() });
      }
      onChange([...(documents || []), ...added]);
    } catch (e) {
      setError('That one did not go up. Try it again.');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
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

  const remove = (index) => onChange((documents || []).filter((_, i) => i !== index));

  return (
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: mono, fontSize: 9, letterSpacing: '0.16em', textTransform: 'uppercase', color: RR.amberDim }}>
          <ClipMark size={14} tone={RR.amberDim} />
          papers — POD, CMR, weighbridge
        </span>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => cameraRef.current?.click()}
            disabled={busy}
            style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}
          >
            <Camera size={13} /> Photo
          </button>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}
          >
            <Plus size={13} /> {busy ? 'Uploading…' : 'Attach a document'}
          </button>
        </div>
        {/* Not `hidden`. A display:none file input is refused by some phone browsers
            when the tap comes from the button beside it, which is exactly how a driver
            standing at a gate is trying to use it. Off-screen but present always works. */}
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,application/pdf"
          onChange={(e) => e.target.files?.length && attach(e.target.files)}
          style={OFFSCREEN}
        />
        {/* the camera straight out — a POD is photographed, not chosen from a folder */}
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => e.target.files?.length && attach(e.target.files)}
          style={OFFSCREEN}
        />
      </div>

      {error ? (
        <div style={{ fontSize: 12, color: '#E2602A', marginBottom: 8 }}>{error}</div>
      ) : null}

      {(documents || []).length === 0 ? (
        <div style={{ fontSize: 12, color: RR.faint }}>
          Nothing attached. Drop the signed POD on here and it stays with the invoice.
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 6 }}>
          {(documents || []).map((doc, i) => (
            <div
              key={`${doc.file_uri}-${i}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                border: `1px solid ${RR.steel}`,
                borderRadius: 4,
                padding: '7px 10px',
              }}
            >
              <PaperThumb doc={doc} />
              <button
                type="button"
                onClick={() => open(doc)}
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: RR.bone,
                  fontFamily: mono,
                  fontSize: 12,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {doc.name}
              </button>
              <button
                type="button"
                onClick={() => remove(i)}
                title="Remove this document"
                style={{ background: 'transparent', border: 'none', color: RR.faint, cursor: 'pointer', padding: 3, lineHeight: 0 }}
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}