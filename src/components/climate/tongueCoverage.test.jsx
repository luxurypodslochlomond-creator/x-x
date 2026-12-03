import { describe, it, expect } from 'vitest';
import { LANGS } from '@/components/climate/useClimateLanguage';
import { TONGUE_EN, tongueMatches, languageFromTyped } from '@/components/climate/tongueNames';
import { TONGUE_GROUPS } from '@/components/climate/tongueGroups';
import { PLACES, findPlaces } from '@/components/climate/tonguePlaces';
import { SCRIPT_MARKS } from '@/components/climate/tongueScriptMarks';
import { scriptOf } from '@/components/climate/tongueScripts';
import TongueMark, { MarkEveryTongue } from '@/components/climate/tongueMarks';

// ── HOW WE KNOW WHAT IS MISSING ─────────────────────────────────────────────────
// Brian, 3 December: "if we don't do this there must be other missing bro... how can we
// know what's missing bro?" He was asking for the check, not another promise. tongueGroups
// has claimed in a comment since 26 November that a test guards every tongue having a home,
// and that test did not exist — so the claim itself was the thing to fix first.
//
// This is that check, and it is the plain kind: it fails when a tongue is added without an
// English name, without a place to stand, or without answering to the word a reader types.
// It also proves the two faults he found by hand cannot come back: a place name that finds
// nothing, and a tongue the list advertises in its own placeholder but does not carry.

const codes = LANGS.map((language) => language.code);
const grouped = TONGUE_GROUPS.flatMap((group) => group.codes);

describe('every tongue on the record', () => {
  it('carries an English name, so a reader who does not know the native name can find it', () => {
    const missing = codes.filter((code) => !TONGUE_EN[code]);
    expect(missing).toEqual([]);
  });

  it('stands in exactly one place, so nothing is silently dropped from the panel', () => {
    const duplicates = grouped.filter((code, i) => grouped.indexOf(code) !== i);
    expect(duplicates).toEqual([]);
    const homeless = codes.filter((code) => !grouped.includes(code));
    expect(homeless).toEqual([]);
  });

  it('is findable by the English word for it', () => {
    const unreachable = LANGS.filter((language) => !tongueMatches(language, TONGUE_EN[language.code]));
    expect(unreachable.map((l) => l.code)).toEqual([]);
  });

  it('carries a mark — its own, or the mark of the system it is written in', () => {
    // Brian, 3 December: the marks land with him, and only five tongues had one. Every tongue
    // now resolves to a drawn mark, so no row in the panel is ever a bare word with a gap
    // beside it. A tongue whose script is its own keeps the deeper mark it already had.
    const blank = LANGS.filter((language) => !SCRIPT_MARKS[scriptOf(language.code)]);
    expect(blank.map((l) => l.code)).toEqual([]);
    // Codes with a capital in them are still asked for in lower case, so Traditional Chinese
    // wears the mark of the Han hand rather than falling back to Latin.
    expect(scriptOf('zh-TW')).toBe('han');
    expect(scriptOf('ar')).toBe('arabic');
    expect(scriptOf('iu')).toBe('syllabics');
  });

  it('draws a mark for the whole list, and one for any tongue asked for', () => {
    expect(typeof MarkEveryTongue).toBe('function');
    expect(typeof TongueMark).toBe('function');
  });

  it('resolves the examples the free-typing box promises on its own placeholder', () => {
    // The placeholder says "e.g. Kiswahili, Basque, Bislama". Bislama was not on the list,
    // so the box advertised a tongue the record did not have.
    ['Kiswahili', 'Basque', 'Bislama'].forEach((typed) => {
      expect(languageFromTyped(typed, LANGS), typed).toBeTruthy();
    });
  });
});

describe('every place a reader may type', () => {
  it('answers with tongues that are actually on the list', () => {
    const broken = PLACES.flatMap((place) =>
      place.codes.filter((code) => !codes.includes(code)).map((code) => `${place.place} → ${code}`)
    );
    expect(broken).toEqual([]);
  });

  it('answers to a country and to its people — Chile, Chilean, Babylon, Babylonian', () => {
    expect(findPlaces('Chile').length).toBeGreaterThan(0);
    expect(findPlaces('chilean').length).toBeGreaterThan(0);
    expect(findPlaces('Babylon').length).toBeGreaterThan(0);
    expect(findPlaces('Babylonian')[0].codes).toContain('bab');
  });

  it('stays quiet on two letters, so it cannot answer for half the world', () => {
    expect(findPlaces('in')).toEqual([]);
  });
});