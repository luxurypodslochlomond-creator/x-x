import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Loader2, X } from 'lucide-react';
import RecordVoiceSearch from '@/components/climate/RecordVoiceSearch';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';

// ── THE LINE, AND THE KEYBOARD ──────────────────────────────────────────────
// The field owns the words while they are being written; the address only changes
// when a search is actually made. On a phone the keyboard covers half the glass,
// so the line is taken to the middle of what is left the moment it opens and
// kept there while the reader writes — it never ends up under a thumb or a key.
export default function RecordSearchLine({ value, onSearch, loading }) {
  const [draft, setDraft] = useState(value);
  const [voice, setVoice] = useState({ text: '', loud: false });
  const [writing, setWriting] = useState(false);
  const box = useRef(null);
  const input = useRef(null);
  const composing = useRef(false);

  useEffect(() => { setDraft(value); }, [value]);

  const noteVoice = useCallback((text, loud) => setVoice({ text, loud }), []);

  const onVoice = useCallback((text, final) => {
    setDraft(text);
    if (final && text.trim().length >= 2) { input.current?.blur(); onSearch(text); }
  }, [onSearch]);

  // What is left of the glass once the keyboard is up.
  useEffect(() => {
    if (!writing) return undefined;
    const reveal = () => {
      const el = box.current;
      if (!el) return;
      const view = window.visualViewport;
      const top = view?.offsetTop ?? 0;
      const bottom = top + (view?.height ?? window.innerHeight);
      const r = el.getBoundingClientRect();
      if (r.top < top + 12 || r.bottom > bottom - 12) {
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    };
    const timer = setTimeout(reveal, 300);
    window.visualViewport?.addEventListener('resize', reveal);
    window.visualViewport?.addEventListener('scroll', reveal);
    return () => {
      clearTimeout(timer);
      window.visualViewport?.removeEventListener('resize', reveal);
      window.visualViewport?.removeEventListener('scroll', reveal);
    };
  }, [writing]);

  const submit = (event) => {
    event.preventDefault();
    if (composing.current || loading || draft.trim().length < 2) return;
    input.current?.blur();
    onSearch(draft);
  };

  const clear = () => { setDraft(''); input.current?.focus(); };

  // ── THE SIGNAL BAND ───────────────────────────────────────────────────────────────
  // Brian, 17 November: "our search needs to be coolasfuck … in every tongue and properly
  // connected … maybe need the red and yellow." So the box is no longer a bone field lying
  // on the paper: it sits in the record's own yellow band, on white, with the mark's red on
  // the one control that does the work — the same three colours the masthead and the foot
  // are built from, used the way the record uses them.
  return (
    <form
      role="search"
      onSubmit={submit}
      className="relative overflow-hidden border-b border-record-ink/20 bg-cartoon-sun px-4 pb-4 pt-2 sm:px-6"
    >
      {/* ── THE BAND IS BEING READ ───────────────────────────────────────────────────
          A search here reads every room of the record at once, and for a second and a half
          the reader was given a pulsing dot to look at. This is the record saying it is
          working in its own hand: one red line crossing the yellow band from left to right,
          the way a signal crosses a plate. It is drawn only while a search is in flight,
          it is one compositor layer, and it stops the moment the answer lands. */}
      {loading && <span aria-hidden="true" className="record-search-sweep" />}
      {/* The plate above the band already says whose index this is, so the band itself goes
          straight to the work: one field, the mark's red on the one control that answers. */}
      <div
        ref={box}
        className="base-one-line flex items-center overflow-hidden border border-record-ink/40 bg-record-paper focus-within:border-record-mark"
        style={{ scrollMarginBlock: '96px' }}
      >
        <input
          ref={input}
          type="text"
          inputMode="search"
          name="q"
          role="searchbox"
          dir="auto"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onFocus={() => setWriting(true)}
          onBlur={() => setWriting(false)}
          onCompositionStart={() => { composing.current = true; }}
          onCompositionEnd={() => { composing.current = false; }}
          placeholder="Ask BASE 1 — a place, a name, a word…"
          aria-label="Ask BASE 1"
          enterKeyHint="search"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck="false"
          className="block h-[52px] w-0 min-w-0 flex-1 appearance-none select-text rounded-none bg-transparent px-3 font-body text-base leading-normal text-record-ink caret-record-ink placeholder:text-record-muted focus:outline-none"
        />
        {draft && (
          <button type="button" onClick={clear} aria-label="Clear search text" className="grid h-11 w-11 shrink-0 place-items-center text-record-muted">
            <X className="h-4 w-4" />
          </button>
        )}
        <RecordVoiceSearch variant="mark" onTranscript={onVoice} onMessage={noteVoice} disabled={loading} />
        <button
          type="submit"
          aria-label="Ask BASE 1"
          disabled={loading || draft.trim().length < 2}
          className="base-one-send m-1 grid h-11 w-11 shrink-0 place-items-center bg-record-mark text-record-paper transition-colors active:bg-record-ink disabled:bg-record-ink/15 disabled:text-record-ink/50"
        >
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-6 w-6" />}
        </button>
      </div>

      {/* ── EVERY TONGUE, A HAND'S WIDTH FROM THE BOX ─────────────────────────────
          The tongue sits in the band itself, so the list that changes the record's voice is
          the same control a reader can reach without leaving the search — and the search
          sends that tongue with the question, not the phone's. */}
      <div className="mt-1.5 flex items-center justify-between gap-3 pl-0.5">
        <span className="base-one-label font-mono uppercase text-record-ink">
          Every tongue · type it or say it
        </span>
        <RecordTongueDoor size={15} inline />
      </div>

      {voice.text ? (
        <p role="status" className={`mt-2 font-mono text-xs leading-relaxed ${voice.loud ? 'text-record-red' : 'text-record-ink/80'}`}>
          {voice.text}
        </p>
      ) : (
        draft.trim().length === 1 && <p className="mt-2 font-mono text-xs text-record-ink/80">Use at least two letters.</p>
      )}
    </form>
  );
}