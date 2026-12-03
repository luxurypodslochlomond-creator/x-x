import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import MarkTongue from '@/components/climate/MarkTongue';
import { LANGS } from './useClimateLanguage';
import { tongueMatches, languageFromTyped } from './tongueNames';
import { findPlaces } from './tonguePlaces';
import { scriptFor } from './ancient/inscriptionWriter';

import TonguePickerDialog from '@/components/climate/TonguePickerDialog';
import TonguePickerPanel from '@/components/climate/TonguePickerPanel';

// ── EVERY TONGUE — the record's own list ──
// A browser's own dropdown cannot be dressed. It opens in the operating system's
// clothes: grey, foreign, and nothing like this record. So the tongue is chosen
// from the record's own panel instead — searchable, in the reader's own scripts,
// and drawn in the same ink, bone and signal as everything else on the record.

const nameFor = (code) => {
  if (!code) return 'English';
  const hit = LANGS.find(l => l.code.toLowerCase() === code.toLowerCase());
  return hit ? hit.label : code;
};

// The trigger is a door in the record's drawn rail — the same mark, the same caption,
// the same full ink at rest as the six destinations beside it. A tongue is not a setting
// bolted onto the page: it is one more way through the record, so it is cut in the same hand.
// ── TWO WAYS TO ASK, ONE LIST ────────────────────────────────────────────────────
// `inline` changes only the trigger's clothes, never the panel: in the rail the tongue is
// a door among doors, stacked mark-over-caption like every other door. On the masthead's
// name line — where it now signs the page beside the record's own name — it is a single
// line, mark then the tongue's own word, because there it is not a destination at all.
// Search, the manual entry, the honesty line and the promise are the same component, so
// there is one list of the world's tongues on this record and no second copy to drift.
export default function TonguePicker({ lang, detected, onChange, tone = 'paper', size = 44, inline = false }) {
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const [query, setQuery] = useState('');
  const [otherOpen, setOtherOpen] = useState(false);
  const [manual, setManual] = useState('');
  const [refusal, setRefusal] = useState('');
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const [anchor, setAnchor] = useState(null);
  const searchRef = useRef(null);
  const manualRef = useRef(null);
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 639px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    const update = () => setMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const ink = tone === 'ink';
  // The panel's rule is the mark's red — x = x — rather than the signal orange. The orange
  // on this record means "this cannot wait"; a list of the world's tongues means the
  // opposite, that nobody is in a hurry here and nobody is turned away. Same ink as the
  // line at the foot of every page, so the door and the promise look like one thing.
  const accent = ink ? '#cc2d2a' : '#b3261e';
  // ── THE PICKER IN THE RECORD'S OWN SIGNAL ───────────────────────────────────────
  // Brian, 17 November: "when choose tongue can it be visually red yellow white
  // coolasfuck, maybe black if needed." So the panel is the record's ink, edged in the
  // mark's red, every tongue in bone, and the one you are standing in printed black on
  // the yellow of the masthead's band — the same three colours used the same way they are
  // used everywhere else on this record, where yellow means you are here and red means the
  // mark. Nothing about the list, the search or the manual entry has changed: only what
  // they are painted in.
  const field = ink
    ? 'border-[#efe7d6]/25 bg-transparent text-[#efe7d6]'
    : 'border-[#efe7d6]/30 bg-[#141210] text-[#efe7d6] placeholder:text-[#efe7d6]/45';

  const chosen = lang === 'auto' ? detected : lang;

  // A tongue answers to its own name and to its English one, accents aside — "French" and
  // "Français" are the same tongue, and a finger without é should not be turned away.
  const found = useMemo(() => {
    if (!query.trim()) return LANGS;
    return LANGS.filter(l => tongueMatches(l, query));
  }, [query]);

  // A place answers too, in its own words: "Chile" is not a tongue, and a reader who types it
  // is not wrong — the tongues spoken there are. Resolved to the list's own rows so choosing
  // one behaves exactly like choosing any other tongue.
  const places = useMemo(() => {
    if (!query.trim()) return [];
    return findPlaces(query)
      .map((entry) => ({
        place: entry.place,
        languages: entry.codes.map((code) => LANGS.find((l) => l.code === code)).filter(Boolean),
      }))
      .filter((entry) => entry.languages.length);
  }, [query]);

  // The panel is drawn into the page rather than inside the strip it was opened from.
  // It used to be absolutely positioned inside the record's masthead, and every masthead
  // on the record is overflow-hidden so the cover cannot bleed out of it — which meant
  // the list was there, and clipped to nothing. Measured from the button, drawn on the
  // body, and it can never be cut off again.
  useEffect(() => {
    if (!open || mobile) return;
    const place = () => {
      const r = triggerRef.current?.getBoundingClientRect();
      if (!r) return;
      // The tongue now lives in the rail at the foot of the glass, so a panel that only ever
      // opened downward would open off the bottom of the phone-shaped window. It opens upward
      // when the door is in the lower half of the screen, and downward when it is high up.
      const flip = r.top > window.innerHeight * 0.55;
      setAbove(flip);
      setAnchor({ top: flip ? r.top : r.bottom, right: Math.max(8, window.innerWidth - r.right) });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, mobile]);

  // Escape closes it, and so does a tap anywhere else — the record never traps a reader.
  useEffect(() => {
    if (!open || mobile) return;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const onDown = (e) => {
      if (wrapRef.current?.contains(e.target)) return;
      if (panelRef.current?.contains(e.target)) return;
      close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, mobile]);

  // A mouse can be sent straight to the search box. A finger cannot: on a phone
  // that throws the keyboard up over the panel before the reader has looked at it,
  // so on touch the field waits to be tapped instead.
  useEffect(() => {
    if (!open) return;
    if (window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) searchRef.current?.focus();
  }, [open]);

  // The mobile panel already follows the keyboard. Never scroll the page on focus.
  useEffect(() => {
    if (otherOpen && !mobile) manualRef.current?.focus({ preventScroll: true });
  }, [otherOpen, mobile]);

  const close = () => {
    searchRef.current?.blur();
    manualRef.current?.blur();
    setOpen(false);
    setQuery('');
    setOtherOpen(false);
  };
  // ── AN OLD SCRIPT KEEPS THE DOOR OPEN ─────────────────────────────────────────
  // Every other tongue shuts the list the moment it is chosen, because the page behind it
  // has already changed and the reader wants to look at it. An old script is the one choice
  // where the page behind cannot change — the record will not set English into cuneiform —
  // so closing the list would hide the only thing there is to see. Choosing Babylonian,
  // Egyptian or Phoenician leaves the list standing with the name-cutter open in it, and
  // Escape or a tap anywhere else puts it away, exactly as before.
  const choose = (code) => {
    onChange(code);
    if (scriptFor(code)) { setQuery(''); setOtherOpen(false); return; }
    close();
  };
  // Every tongue is taken, ancient scripts included. Nothing is refused at the door — but a
  // script with no living speaker is never invented: the English stands, and the page says so
  // plainly rather than dressing a guess up as the record's own words.
  const commit = () => {
    const typed = manual.trim();
    if (!typed) return;
    setRefusal('');
    // Typed in the English word for a tongue already on the list? Take the tongue it means,
    // so the reader lands on the kept one instead of making a second Français by another name.
    const known = languageFromTyped(typed, LANGS);
    if (known) { onChange(known); setManual(''); close(); return; }
    // Typed the name of a PLACE — "Chile", "Babylon", "Wales"? A country is not a tongue, and
    // the record will not set a whole page into one. The name goes into the search instead, so
    // the reader is shown the tongues actually spoken there and picks one. Brian found this on
    // 3 December by typing Chile: before, the record would have tried to speak a country.
    if (findPlaces(typed).length) { setQuery(typed); setManual(''); setOtherOpen(false); return; }
    onChange(typed);
    setManual('');
    close();
  };

  const panel = ink ? 'bg-[#141210] border-[#cc2d2a] text-[#efe7d6]' : 'bg-[#141210] border-[#b3261e] text-[#efe7d6]';
  const divide = 'border-[#efe7d6]/15';
  const rowIdle = 'text-[#efe7d6] hover:bg-[#efe7d6]/10';
  // The tongue you are standing in: black on the masthead's yellow, so the choice is
  // visible from across a room rather than tinted at ten per cent.
  const rowOn = ink ? 'text-[#efe7d6] bg-[#cc2d2a]/25' : 'text-[#141210] bg-[#ffd447]';
  const dim = ink ? 'text-[#efe7d6]/55' : 'text-[#efe7d6]/60';
  const content = open && (
    <TonguePickerPanel theme={{ ink, accent, field, panel, divide, rowIdle, rowOn, dim }}
      above={above}
      mobile={mobile} onClose={close} searchRef={searchRef} query={query} setQuery={setQuery}
      listProps={{ found, places, lang, detected, chosen, nameFor, onChoose: choose }}
      manualProps={{ otherOpen, setOtherOpen, manual, setManual, refusal, setRefusal, manualRef, onCommit: commit }} />
  );

  return (
    <div ref={wrapRef} className={inline ? 'relative min-w-0 shrink-0' : 'rec-art-door-wrap relative min-w-0 flex-1'}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-haspopup={mobile ? 'dialog' : 'listbox'}
        aria-expanded={open}
        aria-label="Choose the record's language"
        title={`The tongue it is read in: ${lang === 'auto' ? `Auto — ${nameFor(detected)}` : nameFor(lang)}`}
        className={inline
          ? `rec-tongue-mark ${open ? 'rec-tongue-mark-on' : ''}`
          : `rec-art-door w-full ${open ? 'rec-art-door-active' : ''}`}
      >
        <span className={inline ? 'block shrink-0' : 'rec-art-drawing'} aria-hidden="true"><MarkTongue size={size} /></span>
        {/* One line, because the rail is now ten marks in two equal rows and a two-line
            caption in one cell would make the second row taller than the first. The name
            of the tongue is the one thing worth the space; that it was chosen for you is
            said in the title and the label, where it belongs. Never translated: a tongue
            is named in its own words. */}
        <span data-no-translate className={inline ? 'rec-tongue-name max-w-[8.5rem] truncate' : 'rec-art-caption'}>
          {lang === 'auto' ? nameFor(detected) : nameFor(lang)}
        </span>
      </button>

      {open && mobile && <TonguePickerDialog onClose={close}>{content}</TonguePickerDialog>}
      {open && !mobile && anchor && createPortal(
        <div ref={panelRef} style={{ position: 'fixed', top: anchor.top, right: anchor.right, zIndex: 80 }}>
          {content}
        </div>,
        document.body
      )}
    </div>
  );
}