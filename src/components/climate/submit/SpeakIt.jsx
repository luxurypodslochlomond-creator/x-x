import React, { useMemo } from 'react';
import { LANGS } from '@/components/climate/useClimateLanguage';
import { useVoiceIn, speechCode } from '@/components/climate/useRecordVoice';

/* ── SAY IT INSTEAD ───────────────────────────────────────────────────────────
   Brian, 10 December: "you think people should be able to talk to the crisis actions
   solutions groups as well, make life easier, as well as text... why not in every tongue
   auto detect... needs to feel like us, why we exist, not a clone."

   Three things are true here, and the honest edge of each one matters more than the
   feature:

   1. IT IS THEIR OWN WORDS. The ear turns sound into the words they said and nothing
      else. It does not tidy them, shorten them, translate them, summarise them or make
      them sound better. A record where the machine rewrote the witness would be worth
      nothing at all, so this appends exactly what was heard and stops. That is the
      difference between a door and a clone.

   2. THE TONGUE IS ALREADY KNOWN. The record asks a reader which tongue they read in and
      keeps it. The mic follows that choice without asking again, so from the reader's
      side it is automatic and there is no guessing in it. No browser on earth can detect
      a spoken tongue by itself: anything claiming to is either uploading the audio to be
      guessed at somewhere else, or quietly listening in English and hoping nobody
      notices. This does neither. Where the device has no ear for the chosen tongue, the
      line says so plainly instead of mangling the words.

   3. NOTHING IS UPLOADED AND NOTHING IS KEPT. The listening happens on the device, the
      same way the record's search mic does it — see useRecordVoice.js for why that is
      the only kind of voice door that belongs on a record whose promise is that a
      sender's words stay theirs.

   Where a browser has no ear at all, this renders nothing. Typing is always the door, and
   nobody is left outside because of their device. */

const MicMark = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" className="shrink-0">
    <rect x="9" y="2.4" width="6" height="11.2" rx="3" fill="currentColor" />
    <path d="M5.4 11.4a6.6 6.6 0 0 0 13.2 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M12 18v3.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

function tongueName(code) {
  const hit = LANGS.find((l) => l.code === code);
  return hit ? hit.label : code;
}

// The tongue the reader already chose, read without waking the translation hook — that
// hook asks a model for a dictionary when it mounts, and a mic must never cost a call.
function storedTongue() {
  try {
    const saved = localStorage.getItem('climate51_lang');
    if (saved && saved !== 'auto') return saved;
  } catch {
    /* storage off: the device's own tongue is the honest answer */
  }
  try {
    return (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  } catch {
    return 'en';
  }
}

export default function SpeakIt({ value, onChange, what = 'it' }) {
  const tongue = useMemo(storedTongue, []);

  const { canListen, listening, heard, problem, start } = useVoiceIn({
    tongue,
    onHeard: (said) => {
      const before = String(value || '').trim();
      onChange(before ? `${before} ${said}` : said);
    },
  });

  if (!canListen) return null;

  const name = tongueName(tongue);

  /* ── WHERE THE DEVICE HAS NO EAR, SAY SO ────────────────────────────────────
     A tongue the browser cannot even name — Scots, Latin, Ancient Greek, Sumerian —
     would otherwise be "listened to" in the device's own tongue and come back as
     nonsense the reader would blame themselves for. The record does not do that. It
     says what it cannot do, and points at the door that always works. */
  if (!speechCode(tongue)) {
    return (
      <div className="mt-2 border-t border-[#141210]/15 pt-2">
        <p className="text-[12px] leading-snug text-[#141210]/60">
          This device has no ear for {name}. Type it instead, in any tongue — nothing is lost.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-2 border-t border-[#141210]/15 pt-2">
      <button
        type="button"
        onClick={start}
        aria-pressed={listening}
        className={`flex items-center gap-2 text-left text-[13px] font-bold transition-colors ${
          listening ? 'text-[#b3261e]' : 'text-[#141210]/70 hover:text-[#b3261e]'
        }`}
      >
        <MicMark />
        <span>
          {listening ? `Listening in ${name} — tap to stop` : `Say ${what} instead of typing`}
        </span>
      </button>
      {listening && heard && (
        <p className="mt-1 text-[13px] italic leading-snug text-[#141210]/60">&ldquo;{heard}&rdquo;</p>
      )}
      {problem && <p className="mt-1 text-[12px] leading-snug text-[#141210]/60">{problem}</p>}
    </div>
  );
}