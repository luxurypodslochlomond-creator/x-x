import React from 'react';
import { act, cleanup, fireEvent, render, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useCardSpeech, { readCardSpeech, selectCardVoice } from '@/components/climate/game/useCardSpeech';
import GameCard from '@/components/climate/game/GameCard';
import { scanWords, restoreEnglish } from '@/components/shared/translation/translationDom';

const state = vi.hoisted(() => ({ chosen: 'en', translating: false, dictionaries: {} }));
vi.mock('@/components/shared/SiteLanguage', () => ({ useSiteLanguage: () => state }));
vi.mock('@/components/shared/translation/translationCache', () => ({ getDictionary: (lang) => state.dictionaries[lang] || {} }));
vi.mock('@/components/shared/translationMemory', () => ({ producedWords: () => new Set() }));
vi.mock('@/components/climate/SubjectMark', () => ({ default: () => null }));
vi.mock('react-router-dom', () => ({ Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a> }));

const english = { lang: 'en-GB', name: 'English', default: true };
const french = { lang: 'fr-FR', name: 'French' };
const spanish = { lang: 'es-ES', name: 'Spanish' };
const question = 'Is that a problem, a fix, or something you can do?';
const frenchDictionary = { 'A warming sea': 'Une mer qui se réchauffe', [question]: 'Est-ce un problème, une solution ou quelque chose que tu peux faire ?' };
let synth;

beforeEach(() => {
  state.chosen = 'en';
  state.translating = false;
  state.dictionaries = { fr: frenchDictionary };
  synth = Object.assign(new EventTarget(), { getVoices: vi.fn(() => [english, french, spanish]), speak: vi.fn(), cancel: vi.fn() });
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: synth });
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
});

afterEach(() => {
  cleanup();
  restoreEnglish();
  document.body.innerHTML = '';
  vi.useRealTimers();
});

const doorQuestion = 'Which door does this belong to?';
const doorDictionary = { 'A warming sea': 'Une mer qui se réchauffe', [doorQuestion]: 'Quelle porte ?' };

function Harness({ card }) {
  const [answered, setAnswered] = React.useState(null);
  return (
    <GameCard
      card={card}
      answered={answered}
      onAnswer={(kind) => setAnswered({ cardId: card.id, kind, correct: kind === card.kind })}
      onNext={() => {}}
    />
  );
}

function content() {
  const root = document.createElement('div');
  root.innerHTML = `<h2 data-card-speech="A warming sea">A warming sea</h2><p data-card-speech="${question}">${question}</p><button>Hear it</button>`;
  document.body.appendChild(root);
  return { current: root };
}

function latestSpeech() { return synth.speak.mock.calls.at(-1)?.[0]; }

describe('the card’s displayed words and selected voice', () => {
  it('reads the translated GameCard, not its original React prop', () => {
    state.chosen = 'fr';
    state.dictionaries = { fr: doorDictionary };
    const { getByRole, getAllByRole } = render(
      <Harness card={{ id: 'entry', title: 'A warming sea', kind: 'fix', type: 'solution', category: 'oceans' }} />,
    );
    fireEvent.click(getAllByRole('button', { name: /^Fix/ })[0]);
    act(() => { scanWords(doorDictionary); });
    fireEvent.click(getByRole('button', { name: 'Hear it' }));
    expect(latestSpeech().text).toBe(`${doorDictionary[doorQuestion]}\n${doorDictionary['A warming sea']}`);
    expect(latestSpeech().text).not.toContain('A warming sea');
    expect(latestSpeech().voice).toBe(french);
    expect(latestSpeech().lang).toBe('fr-FR');
    expect(getByRole('heading', { level: 3 }).textContent).toBe(doorDictionary['A warming sea']);
  });

  it('stops the old voice on language change and reads the next language', () => {
    const ref = content();
    const { result, rerender } = renderHook(() => useCardSpeech(ref));
    act(() => result.current.speak());
    const oldSpeech = latestSpeech();
    state.chosen = 'fr';
    rerender();
    expect(result.current.speaking).toBe(false);
    expect(synth.cancel).toHaveBeenCalledTimes(2);
    act(() => { scanWords(frenchDictionary); });
    act(() => result.current.speak());
    expect(latestSpeech().voice).toBe(french);
    expect(oldSpeech.onend).toBeNull();
    expect(latestSpeech().text).toContain('Une mer');
  });

  it('does not read stale words even before the translator marks itself busy', () => {
    state.chosen = 'fr';
    const { result } = renderHook(() => useCardSpeech(content()));
    act(() => result.current.speak());
    expect(synth.speak).not.toHaveBeenCalled();
    expect(result.current.problem).toContain('translation');
  });

  it('waits for the spoken question as well as the headline to be translated', () => {
    state.chosen = 'fr';
    const ref = content();
    scanWords({ 'A warming sea': frenchDictionary['A warming sea'] });
    expect(readCardSpeech(ref.current, 'fr', frenchDictionary).ready).toBe(false);
  });

  it('keeps Stop usable when translating the playback button itself', () => {
    const ref = content();
    const { result, rerender } = renderHook(() => useCardSpeech(ref));
    act(() => result.current.speak());
    state.translating = true;
    rerender();
    expect(result.current.speaking).toBe(true);
    expect(result.current.disabled).toBe(false);
    act(() => result.current.stop());
    expect(result.current.speaking).toBe(false);
  });

  it('does not substitute an English voice when the selected language is unavailable', () => {
    state.chosen = 'fr';
    synth.getVoices.mockReturnValue([english]);
    const ref = content();
    scanWords(frenchDictionary);
    const { result } = renderHook(() => useCardSpeech(ref));
    act(() => result.current.speak());
    expect(synth.speak).not.toHaveBeenCalled();
    expect(result.current.problem).toContain('no voice');
  });

  it('receives voices loaded after the page opens', () => {
    vi.useFakeTimers();
    synth.getVoices.mockReturnValue([]);
    const { result } = renderHook(() => useCardSpeech(content()));
    expect(result.current.disabled).toBe(true);
    synth.getVoices.mockReturnValue([english]);
    act(() => synth.dispatchEvent(new Event('voiceschanged')));
    expect(result.current.disabled).toBe(false);
    act(() => result.current.speak());
    expect(latestSpeech().voice).toBe(english);
  });

  it('returns to the actual English words and stops when leaving the card', () => {
    state.chosen = 'fr';
    const ref = content();
    scanWords(frenchDictionary);
    const { result, rerender, unmount } = renderHook(() => useCardSpeech(ref));
    act(() => result.current.speak());
    state.chosen = 'en';
    rerender();
    act(() => { restoreEnglish(); });
    act(() => result.current.speak());
    expect(latestSpeech().text).toBe(`A warming sea\n${question}`);
    expect(latestSpeech().voice).toBe(english);
    const speech = latestSpeech();
    unmount();
    expect(speech.onend).toBeNull();
    expect(speech.onerror).toBeNull();
  });
});

describe('voice matching', () => {
  it('prefers the exact requested regional voice over the default', () => {
    const colombian = { lang: 'es-CO', name: 'Spanish Colombia' };
    expect(selectCardVoice([english, spanish, colombian], 'es-CO')).toBe(colombian);
  });

  it('understands browser language aliases without matching unrelated languages', () => {
    const hebrew = { lang: 'iw-IL', name: 'Hebrew' };
    expect(selectCardVoice([english, hebrew], 'he')).toBe(hebrew);
    expect(selectCardVoice([english], 'bin')).toBeNull();
  });
});