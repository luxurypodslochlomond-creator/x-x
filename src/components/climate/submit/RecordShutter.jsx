import React, { useRef, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { MarkPhoto, MarkFilm, MarkClear } from '@/components/climate/marks/CaptureMarks';
import { shrinkForWeb } from '@/components/climate/submit/shrinkPhoto';

/* ── THE SHUTTER ──────────────────────────────────────────────────────────────────
   Brian, 10 December: "if someone is going to record a crisis from a mobile device, how
   best on the planet should they do that?" The honest answer was that they could not. The
   form asked for a photo LINK, so a person standing in front of the thing could only paste
   somebody else's picture of it — and a borrowed photograph standing in for an entry is the
   one failure the record's own terms forbid.

   So this is one button. It opens the camera, takes the picture, shrinks it in the browser
   and puts it on the entry with the words the person is already writing.

   ── AND A FILM, BECAUSE SOME THINGS ARE NOT A PHOTOGRAPH ────────────────────────
   Brian, 10 December, the same night: "isn't a way to photograph video crisis etc". Some
   things — water going over a wall, a fire still burning, a street under a metre of mud —
   are only true when they move. So the same plate records a short film from the phone and
   puts it on the entry, in the record's own player. One thought, two ways to show it.

   Nothing is stored until the person presses send: the picture or the film is uploaded when
   it is taken, and the entry carries its address. The credit is not asked for and not
   guessed — the form writes "Photograph by" the name the sender gave, because the hand that
   took it is the hand that sent it. A picture from somewhere else still has a way in,
   further down the sheet, where it asks who made it. */
const MAX_FILM = 90 * 1024 * 1024;

export default function RecordShutter({ url, filmUrl, onTaken, onFilm, onCleared, onFilmCleared }) {
  const camera = useRef(null);
  const film = useRef(null);
  const library = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const takePhoto = async (event) => {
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

  const takeFilm = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > MAX_FILM) {
      setError('That film is too big. About a minute is plenty.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      onFilm(file_url);
    } catch {
      setError('That film did not send. Try once more.');
    } finally {
      setBusy(false);
    }
  };

  const inputs = (
    <>
      <input ref={camera} type="file" accept="image/*" capture="environment" className="hidden" aria-label="Take a photograph" onChange={takePhoto} />
      <input ref={film} type="file" accept="video/*" capture="environment" className="hidden" aria-label="Film it" onChange={takeFilm} />
      <input ref={library} type="file" accept="image/*,video/*" className="hidden" aria-label="Choose a photograph or film already on this phone" onChange={(event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        if (file.type.startsWith('video/')) takeFilm(event);
        else takePhoto(event);
      }} />
    </>
  );

  if (url || filmUrl) {
    return (
      <div className="border border-[#141210]/20 bg-[#f7f1e5] p-2">
        {url ? (
          <img src={url} alt="" className="w-full h-auto max-h-[260px] object-cover" />
        ) : (
          <video src={filmUrl} controls playsInline preload="metadata" className="w-full h-auto max-h-[260px] bg-black" />
        )}
        <div className="flex gap-2 mt-2">
          <button type="button" onClick={() => (url ? camera : film).current.click()} disabled={busy}
            className="flex-1 flex items-center justify-center gap-1.5 border border-[#141210]/25 px-3 min-h-[44px] text-[12px] font-bold text-[#141210] active:bg-[#141210]/5 disabled:opacity-50">
            {url ? <MarkPhoto size={15} /> : <MarkFilm size={15} />}
            {busy ? 'Sending…' : url ? 'Take another' : 'Film again'}
          </button>
          <button type="button" onClick={url ? onCleared : onFilmCleared} disabled={busy}
            className="flex items-center justify-center gap-1.5 border border-[#141210]/25 px-3 min-h-[44px] text-[12px] font-bold text-[#6b6258] active:bg-[#141210]/5 disabled:opacity-50">
            <MarkClear size={15} />
            Remove
          </button>
        </div>
        {error && <p role="alert" className="text-[12px] font-bold text-[#b3261e] mt-2 leading-snug">{error}</p>}
        {inputs}
      </div>
    );
  }

  return (
    <div>
      {/* ── ONE PLATE, NOT A ROW OF BUTTONS ────────────────────────────────────────
          It was three boxes shouting in capitals — PHOTO · FILM · OR ONE ALREADY ON
          THIS PHONE — stacked at the top of the sheet, which is the shape of a settings
          panel, not a door. Brian, 10 December: "why does it feel not us and old tech."
          That row was most of the answer.
          So the thing a person actually came to do is one plate with the mark on it and a
          sentence in the record's own voice, and the two quieter ways in sit under it as
          words rather than as a second and third box. */}
      <button type="button" onClick={() => camera.current.click()} disabled={busy}
        className="w-full flex items-center gap-3.5 border-2 border-[#141210] bg-transparent px-4 py-4 text-left active:bg-[#141210]/5 transition-colors disabled:opacity-50">
        {/* ── OUR OWN MARK, NOT A BORROWED GLYPH ──────────────────────────────────
            Brian, 10 December: "you stole the camera icon coolasfuck." It was a stock
            outline from a library, drawn by a different hand to every other mark on
            this record. This one is a solid mass with one part in the red, cut the way
            the four rooms are cut. */}
        <MarkPhoto size={30} className="shrink-0 text-[#141210]" />
        <span className="min-w-0">
          {/* ── AND NOT "POINT IT AT THE THING" ─────────────────────────────────────
              Brian, 10 December: "why say point at a thing bro, sounds like we're not
              interested and not know what this is all about." He is right. "Point it"
              is an instruction on a fence. What a person is doing here is putting the
              thing itself on the record, in their own hand, so it cannot be argued
              with later — which is the whole reason this record exists. The words say
              that now, in the record's own phrase.

              ── AND THEN HE SAID THE PHRASE WAS WRONG TOO ────────────────────────
              Brian, 10 December, a minute later: "why say show the thing itself bri,
              it's weird to me bro." He is right again, and for a sharper reason: "the
              thing itself" is the record's internal rule — the sentence a keeper writes
              in a schema about why a borrowed photograph is not allowed. It is not a
              sentence a person standing in a street would ever say. A plate a stranger
              reads should use the words a stranger has.
              So it says what is happening, because that is the whole reason the camera
              is on the sheet: something is happening in front of them and they want it
              on the record before it is gone. */}
          <span className="block font-heading text-[17px] font-bold leading-[1.1] tracking-[-0.02em] text-[#141210]">
            {busy ? 'Sending it…' : "Show what's happening"}
          </span>
          <span className="mt-1 block text-[12px] leading-[1.35] text-[#6b6258]">
            A photograph, taken here, credited to you.
          </span>
        </span>
      </button>
      <div className="flex items-center justify-center gap-3 mt-0.5">
        <button type="button" onClick={() => film.current.click()} disabled={busy}
          className="min-h-[44px] px-1 text-[12px] font-bold text-[#6b6258] underline decoration-[#141210]/25 underline-offset-4 active:text-[#141210] disabled:opacity-50">
          Film it instead
        </button>
        <span aria-hidden="true" className="text-[#141210]/20">·</span>
        <button type="button" onClick={() => library.current.click()} disabled={busy}
          className="min-h-[44px] px-1 text-[12px] font-bold text-[#6b6258] underline decoration-[#141210]/25 underline-offset-4 active:text-[#141210] disabled:opacity-50">
          One already on this phone
        </button>
      </div>
      {error && <p role="alert" className="text-[12px] font-bold text-[#b3261e] mt-2 leading-snug">{error}</p>}
      {inputs}
    </div>
  );
}