import { describe, expect, it } from 'vitest';
import { isRecordPath, resolveRecordPath, usesRecordLayout } from '@/lib/recordRoutes';

describe('record navigation metadata', () => {
  it.each([
    ['/wire', '/ClimateWire'], ['/TheWire/Method', '/ClimateMethod'],
    ['/record', '/TogetherChangeClimate'], ['/record/privacy', '/ClimatePrivacy'],
    ['/x=x', '/XEqualsX'], ['/wall/', '/ClimateCartoons'],
    ['/check', '/ClimateForReview'], ['/witness', '/ClimateFellows'],
    ['/CustodianRoom?tab=check', '/ClimateKeeperRoom'],
    ['/wire/a-real-headline', '/ClimateWireShort/a-real-headline'],
    ['/e/a-real-entry', '/ClimateEntryShort/a-real-entry'],
    ['/w/a-real-drawing', '/ClimateCartoonShort/a-real-drawing'],
    ['/hand/a-real-hand', '/ClimateCartoonHand/a-real-hand'],
    ['/help/a-real-hand/a-real-work', '/ClimateHelpShort/a-real-hand/a-real-work'],
  ])('resolves %s without changing the address', (path, expected) => {
    expect(resolveRecordPath(path)).toBe(expected);
    expect(isRecordPath(path)).toBe(true);
  });

  it.each(['/wire', '/e/some-entry', '/CustodianRoom', '/ClimateWire', '/Studio/Zapp', '/work', '/record/terms'])('preloads the shared frame for %s', (path) => {
    expect(usesRecordLayout(path)).toBe(true);
  });

  it.each(['/w/some-drawing', '/hands', '/hand/some-hand', '/help/some-hand', '/francis', '/ClimateCartoons/Sheet/123', '/ClimateCartoons/Exhibition'])('keeps standalone %s outside the shared frame', (path) => {
    expect(isRecordPath(path)).toBe(true);
    expect(usesRecordLayout(path)).toBe(false);
  });

  it.each(['/', '/Welcome', '/Sorted', '/CB51', '/Map', '/PrivacyPolicy', '/Terms', '/wiring', '/helpful'])('leaves unrelated %s alone', (path) => {
    expect(isRecordPath(path)).toBe(false);
    expect(usesRecordLayout(path)).toBe(false);
    expect(resolveRecordPath(path)).toBe(path);
  });
});