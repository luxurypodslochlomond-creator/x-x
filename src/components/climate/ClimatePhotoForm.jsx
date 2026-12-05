import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Check, ImagePlus } from 'lucide-react';
import RecordSheet from '@/components/climate/submit/RecordSheet';
import Field, { fieldClass, hintClass } from '@/components/climate/submit/Field';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

// A photograph straight from a camera is often 10–20 MB. On a phone that is the
// difference between a picture appearing and a blank space, so it is shrunk here,
// in the browser, before it is ever stored.
const MAX_WIDTH = 1800; // wide enough to look sharp on a phone at 3× and on a desktop
const QUALITY = 0.82; // the point where a photograph still looks like itself

async function shrinkForWeb(file) {
  const bitmap = await window.createImageBitmap(file);
  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', QUALITY));
  bitmap.close?.();
  return new File([blob], `${(file.name || 'photo').replace(/\.[^.]+$/, '')}.jpg`, { type: 'image/jpeg' });
}

const size = (bytes) => (bytes > 1024 * 1024 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`);

/* ── THE LAST DOOR THAT REPLACED THE RECORD ───────────────────────────────────────
   Adding a picture was the one door left standing in the old shape: a black bar across the
   top and the whole page taken over at every size, so on a desk the record vanished and a
   form sat in a field of empty paper. It is the same sheet as the record's other two doors
   now — a panel laid on the record on a desk, rising from the bottom edge on a phone — with
   the same header, the same ruled line to write on and the same ink for the one action.
   The shrinking, the upload and the record it writes are untouched. */
export default function ClimatePhotoForm({ onSaved, onClose }) {
  const [webFile, setWebFile] = useState(null);
  const [original, setOriginal] = useState(null);
  const [preview, setPreview] = useState('');
  const [caption, setCaption] = useState('');
  const [credit, setCredit] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useBodyScrollLock(true);

  const handlePick = async (event) => {
    const picked = event.target.files?.[0];
    if (!picked) return;
    setError('');
    setOriginal(picked);
    try {
      const small = await shrinkForWeb(picked);
      setWebFile(small);
      setPreview(URL.createObjectURL(small));
    } catch {
      setWebFile(picked);
      setPreview(URL.createObjectURL(picked));
      setError('This device could not shrink that picture, so it would be stored at full size. Choose a smaller copy if you can.');
    }
  };

  const handleSave = async () => {
    if (!webFile) { setError('Choose a picture first.'); return; }
    if (!credit.trim()) { setError('A picture needs its credit — who made it.'); return; }
    setBusy(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file: webFile });
      await base44.entities.ClimatePhoto.create({
        image_url: file_url,
        caption: caption.trim(),
        credit: credit.trim(),
        status: 'published',
      });
      onSaved();
    } catch (err) {
      setError(err?.message || 'The picture could not be saved.');
      setBusy(false);
    }
  };

  return (
    <RecordSheet onClose={onClose} resetKey={preview}>
      <header className="contribution-header">
        <div className="contribution-location">
          <span><b className="text-record-mark">x = x</b> · The Commons / The crawl</span>
          <button type="button" onClick={onClose} className="contribution-return">
            Back to the crawl <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="contribution-heading">
          <div>
            <p className="contribution-room">Add a picture</p>
            <h2 id="contribution-title" tabIndex={-1}>A picture for the crawl</h2>
          </div>
        </div>
      </header>

      <div className="record-kind-form px-4 pt-4">
        <p className="contribution-intro">
          One picture, and the name of whoever made it. The credit travels with the picture
          everywhere the record shows it — never separated, never guessed.
        </p>

        <div className="space-y-4 pb-4">
          <Field label="The picture">
            <label className="flex items-center justify-center gap-2 w-full px-4 py-3 min-h-[52px] bg-[#141210] text-[#efe7d6] text-[12px] font-bold uppercase tracking-[0.08em] border-2 border-[#141210] cursor-pointer active:bg-[#e2602a] active:text-[#141210] transition-colors">
              <ImagePlus className="w-4 h-4" />
              {webFile ? 'Choose a different picture' : 'Choose a picture'}
              <input type="file" accept="image/*" onChange={handlePick} className="hidden" />
            </label>
          </Field>

          {preview && (
            <div className="border border-[#141210]/20 bg-[#f7f1e5] p-2">
              <img src={preview} alt="" className="w-full h-auto" />
              {original && webFile && (
                <p className="text-[11px] font-mono text-[#6b6258] mt-2">
                  {size(original.size)} → <span className="text-[#1e3a2b] font-bold">{size(webFile.size)}</span> for the record
                </p>
              )}
            </div>
          )}

          <Field label="What it shows">
            <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Mangroves above · coral below" className={fieldClass} />
          </Field>

          <Field label="Credit * — who made it" hint="The source and the photographer, exactly as it should be printed.">
            <input value={credit} onChange={(e) => setCredit(e.target.value)} placeholder="Ocean Image Bank · Photographer Alex Mustard" className={fieldClass} />
          </Field>

          {error && <p className="text-[12px] text-[#b3261e] leading-relaxed">{error}</p>}
        </div>
      </div>

      <div className="contribution-footer sticky bottom-0 z-10 -mx-0 mt-0 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[#efe7d6]/97 backdrop-blur border-t border-[#141210]/20">
        <button
          type="button"
          onClick={handleSave}
          disabled={busy}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 min-h-[52px] bg-[#141210] text-[#efe7d6] text-[13px] font-bold border-2 border-[#141210] active:bg-[#e2602a] active:text-[#141210] transition-colors disabled:opacity-50"
        >
          <Check className="w-4 h-4" />
          {busy ? 'Saving…' : 'Put it in the crawl'}
        </button>
      </div>
    </RecordSheet>
  );
}