import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, X } from 'lucide-react';
import { RR } from './roadrunnerBrand';
import { btnQuiet, mono } from './roadrunnerUi';
import { ClipMark } from './RoadrunnerMarks';

// The papers that go with a job: the signed POD, the CMR, the weighbridge ticket,
// a photo of the delivery note with mud on it. Kept with the invoice so nobody has
// to go looking through a phone's camera roll three weeks later.
export default function InvoiceDocuments({ documents, onChange }) {
  const inputRef = useRef(null);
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
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          style={{ ...btnQuiet, padding: '6px 11px', fontSize: 12 }}
        >
          <Plus size={13} /> {busy ? 'Uploading…' : 'Attach a document'}
        </button>
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          onChange={(e) => e.target.files?.length && attach(e.target.files)}
        />
      </div>

      {error ? (
        <div style={{ fontSize: 12, color: '#E2602A', marginBottom: 8 }}>{error}</div>
      ) : null}

      {(documents || []).length === 0 ? (
        <div style={{ fontSize: 12, color: 'rgba(245,242,234,0.42)' }}>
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
              <ClipMark size={13} tone={RR.amberDim} />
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
                style={{ background: 'transparent', border: 'none', color: 'rgba(245,242,234,0.35)', cursor: 'pointer', padding: 3, lineHeight: 0 }}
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