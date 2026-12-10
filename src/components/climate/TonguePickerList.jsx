import React from 'react';
import { Check } from 'lucide-react';
import { englishBeside, TONGUE_EN } from './tongueNames';
import { TONGUE_GROUPS } from './tongueGroups';
import { isAncientScript } from './ancientScripts';

// ── THE LIST OF THE WORLD'S TONGUES, AND WHAT IT HAS TO DO ──────────────────────
// Brian, 20 November: "some of the languages are coolasfuck but don't know the name in English
// might be a way to help educate bro... and the tongue picker needs to be phenomenal, don't
// want to look not like us."
//
// Three things were wrong with this list, and none of them was the number of tongues on it.
//
// One: it printed each tongue's own name and nothing else, so a reader met "Gaelg" or "Diné
// bizaad" or "Nāhuatl" with no way to learn which tongue that is. Now every row carries the
// English name under the tongue's own name, in small caps — the teaching, printed quietly
// beneath the name the tongue has for itself, never instead of it.
//
// Two: a hundred and twenty tongues sat in one flat scroll in the order somebody happened to
// add them, so nothing could be found by eye. They now stand in the places they are spoken,
// under headings that stay at the top of the list as you scroll, because a heading you cannot
// see is a heading that has already scrolled away. Search flattens the list again: once a
// reader has typed, the group headings are noise between them and the tongue they want.
//
// Three: the rows were a single cramped line of mono with a tick at the end. They are now the
// height a finger actually is, with the tongue's script given room to be itself at the size it
// needs — which is the whole reason these are not flags. A flag would have been easier and
// would have been wrong: a tongue is not a country, and half of them do not have one.
const GROUP_FALLBACK = 'Every other tongue';

// ── THE ORDER IS A PROMISE ABOUT WHERE A TONGUE WILL BE ─────────────────────────
// Brian, 20 November: "are languages in alphabetical order bro? how best to decide on
// position? first tight reasons zero bullshit."
//
// They were not. Inside each place they stood in the order they happened to be typed, which is
// not a reason, it is archaeology — so a tongue sat somewhere different every time the list
// grew, and a reader who had found Cymraeg once could not find it again by looking. A list of
// 189 that cannot be scanned is a list you have to search, and a reader who has to search for
// their own tongue has been told something about their place in the room.
//
// The rule now, and the reason for each part of it:
//
//   • A tongue stands where it is spoken. A place is a fact about a tongue, not a rank of it,
//     so the groups are geography, and the group order is home first and then outwards —
//     the tongue of the islands this record is written on, then the rest of the world. That is
//     a courtesy of place, not a claim that Wales outranks India, and the heading says so.
//
//   • Inside a place, the tongues are alphabetical by their ENGLISH name, because that is the
//     one string all 189 of them share in one script. Sorting by the native names instead would
//     put العربية beside 中文 beside Cymraeg in an order no reader can predict, because those
//     scripts do not share an alphabet and there is no neutral way to interleave them. The
//     English name is printed on every row, so the order is visible rather than assumed — and it
//     is printed second, under the tongue's own name, so nobody mistakes the order for
//     precedence. The tongue's own name is still the name; the alphabet is only how you find it.
//
//   • Nothing is ordered by how many people speak it. A list that puts the biggest tongues at
//     the top is a league table, and this record does not rank people. Oromo is not below Arabic
//     here, and Manx is not below English.
const byEnglish = new Intl.Collator('en', { sensitivity: 'base', numeric: true });
const inOrder = (items) => [...items].sort((a, b) =>
  byEnglish.compare(TONGUE_EN[a.code] || a.label, TONGUE_EN[b.code] || b.label));

export default function TonguePickerList({ theme, query, found, places = [], lang, detected, chosen, nameFor, onChoose }) {
  const { divide, dim, rowIdle, rowOn, accent } = theme;
  const searching = Boolean(query.trim());

  // ── A PLACE IS ANSWERED AS A PLACE ─────────────────────────────────────────────
  // Brian, 3 December: he typed "Chile" and the list said nothing back. A reader who arrives
  // with the name of a country is not confused — a country is what they know. So when what was
  // typed is a place, the tongues spoken there are shown first, under the place's own name, and
  // the reader chooses. Nothing claims the country is one tongue: this is the same correction
  // the list already makes for Nigeria, Russia and Spain, said in the order the reader arrived.
  // A tongue the search already found is not printed again underneath a place, and a place
  // that adds nothing new is not printed at all: typing "Welsh" answers with Welsh, and
  // typing "Chile" answers with the tongues of Chile, which the search could not have found.
  const taken = new Set(found.map((language) => language.code));
  const placeSections = (searching ? places : [])
    .map(({ place, languages }) => {
      const items = languages.filter((language) => !taken.has(language.code));
      items.forEach((language) => taken.add(language.code));
      return { key: `place-${place}`, title: `Where ${place} is — the tongues spoken there`, items };
    })
    .filter((section) => section.items.length);

  // The tongues in their places, in the groups' own order. Anything the groups do not know
  // still renders — a reader never loses a tongue because somebody forgot to file it.
  const byCode = new Map(found.map((language) => [language.code, language]));
  const placed = new Set();
  const sections = [];
  if (!searching) {
    TONGUE_GROUPS.forEach((group) => {
      const items = group.codes.map((code) => byCode.get(code)).filter(Boolean);
      if (!items.length) return;
      items.forEach((item) => placed.add(item.code));
      sections.push({ key: group.key, title: group.title, items: inOrder(items) });
    });
    const rest = found.filter((language) => !placed.has(language.code));
    if (rest.length) sections.push({ key: 'rest', title: GROUP_FALLBACK, items: inOrder(rest) });
  } else {
    // A search answers in one alphabet, whatever places the hits come from: the reader has
    // already said what they are looking for, and the headings would only stand between them
    // and it. The place sections above hold only tongues the search itself did not find.
    sections.push(...placeSections);
    if (found.length) sections.push({ key: 'found', title: '', items: inOrder(found) });
  }

  const row = (language) => {
    const english = englishBeside(language);
    const on = chosen === language.code;
    return (
      <button key={language.code} type="button" role="option" aria-selected={on} onClick={() => onChoose(language.code)}
        className={`w-full flex items-start gap-2.5 px-3 py-2.5 min-h-[46px] text-left border-b ${divide} ${on ? rowOn : rowIdle}`}>
        {/* ── NO MARKS IN THE LIST ─────────────────────────────────────────────────
            Brian, 7 December: "a lot of symbols in language bro". He is right, and it was
            the glyph beside every row: a hundred and twenty little cut marks down the page
            turned a list you scan into a list you wade through, and the thing a reader is
            actually looking for — the name — had to be found past them. The marks are still
            the record's, and still on the doors; they are simply not repeated a hundred and
            twenty times in a row. The name comes first now, and the list reads at a glance. */}
        <span className="flex-1 min-w-0">
          <span data-no-translate className="block text-[14px] sm:text-[13px] leading-snug break-words">{language.label}</span>
          {english && (
            <span data-no-translate className={`block mt-0.5 text-[10px] sm:text-[9px] font-mono uppercase tracking-[0.16em] leading-tight ${on ? 'opacity-70' : dim}`}>{english}</span>
          )}
          {/* ── SAID BEFORE THE CHOICE, NOT AFTER IT ──────────────────────────────
              Brian, 3 December: "we have no Babylonian symbols or words because everything
              English haha". He is right, and the list was the reason it felt like a fault:
              a reader chose cuneiform and only found out at the foot of the record that
              nothing is invented in a script no one speaks. The rule has not changed — the
              record will not put invented signs in a dead script — but the row now carries
              the fact, so choosing Babylonian is an informed choice rather than a surprise.
              The mark beside the name is the record's own cut, so a script with no living
              speaker still has its own hand on the page. */}
          {isAncientScript(language.code) && (
            <span className={`block mt-0.5 text-[10px] sm:text-[9px] font-mono uppercase tracking-[0.16em] leading-tight ${on ? 'opacity-70' : dim}`}>
              no living speaker · English stands
            </span>
          )}
        </span>
        {on && <Check className="w-3.5 h-3.5 flex-shrink-0 mt-1" style={{ color: accent }} />}
      </button>
    );
  };

  return (
    <div role="listbox" aria-label="Languages" className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
      {!searching && (
        <button type="button" role="option" aria-selected={lang === 'auto'} onClick={() => onChoose('auto')}
          className={`w-full flex items-start gap-2.5 px-3 py-2.5 min-h-[46px] text-left border-b ${divide} ${lang === 'auto' ? rowOn : rowIdle}`}>
          <span className="flex-1 min-w-0">
            <span data-no-translate className="block text-[14px] sm:text-[13px] leading-snug">Auto — {nameFor(detected)}</span>
            <span className={`block mt-0.5 text-[10px] sm:text-[9px] font-mono uppercase tracking-[0.16em] leading-tight ${lang === 'auto' ? 'opacity-70' : dim}`}>
              <span>device</span>
            </span>
          </span>
          {lang === 'auto' && <Check className="w-3.5 h-3.5 flex-shrink-0 mt-1" style={{ color: accent }} />}
        </button>
      )}
      {sections.map((section) => (
        <section key={section.key}>
          {section.title && (
            <h3 className={`sticky top-0 z-10 px-3 py-1.5 text-[9px] font-mono uppercase tracking-[0.2em] border-b ${divide} ${dim}`}
              style={{ background: '#141210' }}>
              {section.title}
            </h3>
          )}
          <div className="sm:grid sm:grid-cols-2">{section.items.map(row)}</div>
        </section>
      ))}
      {found.length === 0 && placeSections.length === 0 && (
        <p className={`px-3 py-6 text-center text-[11px] font-mono leading-relaxed ${dim}`}>
          No language on the list by that name, and no place by it either. Type the tongue below
          and the record will speak it.
        </p>
      )}
    </div>
  );
}