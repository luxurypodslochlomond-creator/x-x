import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Camera, ImagePlus, X } from 'lucide-react';
import { shrinkForWeb } from '@/components/climate/submit/shrinkPhoto';

/* ── THE SHUTTER ──────────────────────────────────────────────────────────────────
   Brian, 10 December: "if someone is going to record a crisis from a mobile device, how
   best on the planet should they do that?" The honest answer was that they could not. The
   form asked for a photo LINK, so a person standing in front of the thing could only paste
   somebody else's picture of it — and a borrowed photograph standing in for an entry is the
   one failure the record's own terms forbid.

   So this is one button. It opens the camera, takes the picture, shrinks it in the browser
   and puts it on the entry with the words the person is already writing. It works for a
   crisis, a solution and an action, because the act is the same in all three rooms: I saw
   this, here it is.

   Nothing is stored until the person presses send: the picture is uploaded when it is
   taken, and the entry carries its address. The credit is not asked for and not guessed —
   the form writes "Photograph by" the name the sender gave, because the hand that took it
   is the hand that sent it. A picture from somewhere else still has a way in, further down
   the sheet, where it asks who made it. */
export default function RecordShutter({ url, onTaken, onCleared }) {
  const camera = useRef(null);
  const library = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const pick = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const small = await shrinkForWeb(file);
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file: small });
      onTaken(file_url);
    } catch {
      setError('That picture did not send. Try once more.');
    } finally {
      setBusy(false);
    }
  };

  if (url) {
    return (
      <div className="border border-[#141210]/20 bg-[#f7f1e5] p-2">
        <img src={url} alt="" className="w-full h-auto max-h-[260px] object-cover" />
        <div className="flex gap-2 mt-2">
          <button type="button" onClick={() => camera.current.click()} disabled={busy}
            className="flex-1 flex items-center justify-center gap-1.5 border border-[#141210]/25 px-3 min-h-[44px] text-[11px] font-bold uppercase tracking-[0.08em] text-[#141210] active:bg-[#141210]/5 disabled:opacity-50">
            <Camera className="w-4 h-4" />
            {busy ? 'Sending…' : 'Take another'}
          </button>
          <button type="button" onClick={onCleared} disabled={busy}
            className="flex items-center justify-center gap-1.5 border border-[#141210]/25 px-3 min-h-[44px] text-[11px] font-bold uppercase tracking-[0.08em] text-[#6b6258] active:bg-[#141210]/5 disabled:opacity-50">
            <X className="w-4 h-4" />
            Remove
          </button>
        </div>
        <input ref={camera} type="file" accept="image/*" capture="environment" className="hidden" aria-label="Take a photograph" onChange={pick} />
      </div>
    );
  }

  return (
    <div>
      <button type="button" onClick={() => camera.current.click()} disabled={busy}
        className="w-full flex items-center justify-center gap-2 px-4 min-h-[56px] bg-[#141210] text-[#efe7d6] text-[12px] font-bold uppercase tracking-[0.08em] border-2 border-[#141210] active:bg-[#e2602a] active:text-[#141210] transition-colors disabled:opacity-50">
        <Camera className="w-4 h-4" />
        {busy ? 'Sending the photograph…' : 'Take the photo'}
      </button>
      <button type="button" onClick={() => library.current.click()} disabled={busy}
        className="w-full flex items-center justify-center gap-1.5 mt-2 px-3 min-h-[44px] text-[11px] font-bold uppercase tracking-[0.08em] text-[#6b6258] active:text-[#141210] disabled:opacity-50">
        <ImagePlus className="w-4 h-4" />
        Or choose one already on this phone
      </button>
      {error && <p role="alert" className="text-[12px] font-bold text-[#b3261e] mt-2 leading-snug">{error}</p>}
      <input ref={camera} type="file" accept="image/*" capture="environment" className="hidden" aria-label="Take a photograph" onChange={pick} />
      <input ref={library} type="file" accept="image/*" className="hidden" aria-label="Choose a photograph already on this phone" onChange={pick} />
    </div>
  );
}