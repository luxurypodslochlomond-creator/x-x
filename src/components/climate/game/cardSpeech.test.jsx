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
const speech = vi.hoisted(() => ({ made: vi.fn(async () => ({ url: 'https://example.test/voice.mp3' })) }));
vi.mock('@/api/base44Client', () => ({ base44: { integrations: { Core: { GenerateSpeech: speech.made } } } }));
vi.mock('react-router-dom', () => ({ Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a> }));

const english = { lang: 'en-GB', name: 'English', default: true };
const french = { lang: 'fr-FR', name: 'French' };
const spanish = { lang: 'es-ES', name: 'Spanish' };
const question = 'Is that a problem, a fix, or something you can do?';
const frenchDictionary = { 'A warming sea': 'Une mer qui se réchauffe', [question]: 'Est-ce un problème, une solution ou quelque chose que tu peux faire ?' };
let synth;
let played;

beforeEach(() => {
  state.chosen = 'en';
  state.translating = false;
  state.dictionaries = { fr: frenchDictionary };
  speech.made.mockClear();
  synth = Object.assign(new EventTarget(), { getVoices: vi.fn(() => [english, french, spanish]), speak: vi.fn(), cancel: vi.fn() });
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: synth });
  window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  played = null;
  window.Audio = class {
    constructor(src) { this.src = src; played = this; }
    play() { return Promise.resolve(); }
    pause() {}
  };
});

// A pair of spoken nodes, already translated, so the record's voice can be exercised
// without the whole page around it.
function spokenPair(questionText, titleText, translations) {
  const root = document.createElement('div');
  root.innerHTML = `<h2 data-card-speech="${titleText}">${titleText}</h2><p data-card-speech="${questionText}">${questionText}</p>`;
  document.body.appendChild(root);
  state.dictionaries.fr = translations;
  scanWords(translations);
  return { current: root };
}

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
  it('reads the translated GameCard, not its original React prop', async () => {
    state.chosen = 'fr';
    state.dictionaries = { fr: doorDictionary };
    const { getByRole, getAllByRole } = render(
      <Harness card={{ id: 'entry', title: 'A warming sea', kind: 'fix', type: 'solution', category: 'oceans' }} />,
    );
    fireEvent.click(getAllByRole('button', { name: /^Fix/ })[0]);
    act(() => { scanWords(doorDictionary); });
    await act(async () => { fireEvent.click(getByRole('button', { name: 'Hear it' })); });
    expect(latestSpeech().text).toBe(`${doorDictionary[doorQuestion]}\n${doorDictionary['A warming sea']}`);
    expect(latestSpeech().text).not.toContain('A warming sea');
    expect(latestSpeech().voice).toBe(french);
    expect(latestSpeech().lang).toBe('fr-FR');
    expect(getByRole('heading', { level: 3 }).textContent).toBe(doorDictionary['A warming sea']);
  });

  it('stops the old voice on language change and reads the next language', async () => {
    const ref = content();
    const { result, rerender } = renderHook(() => useCardSpeech(ref));
    await act(async () => { await result.current.speak(); });
    const oldSpeech = latestSpeech();
    state.chosen = 'fr';
    rerender();
    expect(result.current.speaking).toBe(false);
    expect(synth.cancel).toHaveBeenCalledTimes(2);
    act(() => { scanWords(frenchDictionary); });
    await act(async () => { await result.current.speak(); });
    expect(latestSpeech().voice).toBe(french);
    expect(oldSpeech.onend).toBeNull();
    expect(latestSpeech().text).toContain('Une mer');
  });

  it('does not read stale words even before the translator marks itself busy', async () => {
    state.chosen = 'fr';
    const { result } = renderHook(() => useCardSpeech(content()));
    await act(async () => { await result.current.speak(); });
    expect(synth.speak).not.toHaveBeenCalled();
    expect(result.current.problem).toContain('turning over');
  });

  it('waits for the spoken question as well as the headline to be translated', () => {
    state.chosen = 'fr';
    const ref = content();
    scanWords({ 'A warming sea': frenchDictionary['A warming sea'] });
    expect(readCardSpeech(ref.current, 'fr', frenchDictionary).ready).toBe(false);
  });

  it('keeps Stop usable when translating the playback button itself', async () => {
    const ref = content();
    const { result, rerender } = renderHook(() => useCardSpeech(ref));
    await act(async () => { await result.current.speak(); });
    state.translating = true;
    rerender();
    expect(result.current.speaking).toBe(true);
    expect(result.current.disabled).toBe(false);
    act(() => result.current.stop());
    expect(result.current.speaking).toBe(false);
  });

  it('speaks with the record’s own voice when the device has none for the tongue', async () => {
    state.chosen = 'fr';
    synth.getVoices.mockReturnValue([english]);
    const ref = spokenPair('Who drew this?', 'Mangroves', { 'Who drew this?': 'Qui a dessiné cela ?', Mangroves: 'Les palétuviers' });
    const { result } = renderHook(() => useCardSpeech(ref));
    await act(async () => { await result.current.speak(); });
    expect(synth.speak).not.toHaveBeenCalled();
    expect(speech.made).toHaveBeenCalledWith({
      text: 'Les palétuviers\nQui a dessiné cela ?',
      language_code: 'fr',
    });
    expect(played.src).toBe('https://example.test/voice.mp3');
  });

  it('keeps the record’s voice for the same sentence instead of buying it twice', async () => {
    state.chosen = 'fr';
    synth.getVoices.mockReturnValue([english]);
    const ref = spokenPair('What is this?', 'A reef', { 'What is this?': 'Qu’est-ce que c’est ?', 'A reef': 'Un récif' });
    const { result } = renderHook(() => useCardSpeech(ref));
    await act(async () => { await result.current.speak(); });
    await act(async () => { await result.current.speak(); });
    const bought = speech.made.mock.calls.filter(([arg]) => arg.text === 'Un récif\nQu’est-ce que c’est ?');
    expect(bought).toHaveLength(1);
  });

  it('receives voices loaded after the page opens', async () => {
    vi.useFakeTimers();
    synth.getVoices.mockReturnValue([]);
    const { result } = renderHook(() => useCardSpeech(content()));
    expect(result.current.disabled).toBe(true);
    synth.getVoices.mockReturnValue([english]);
    act(() => synth.dispatchEvent(new Event('voiceschanged')));
    expect(result.current.disabled).toBe(false);
    await act(async () => { await result.current.speak(); });
    expect(latestSpeech().voice).toBe(english);
  });

  it('returns to the actual English words and stops when leaving the card', async () => {
    state.chosen = 'fr';
    const ref = content();
    scanWords(frenchDictionary);
    const { result, rerender, unmount } = renderHook(() => useCardSpeech(ref));
    await act(async () => { await result.current.speak(); });
    state.chosen = 'en';
    rerender();
    act(() => { restoreEnglish(); });
    await act(async () => { await result.current.speak(); });
    expect(latestSpeech().text).toBe(`A warming sea\n${question}`);
    expect(latestSpeech().voice).toBe(english);
    const last = latestSpeech();
    unmount();
    expect(last.onend).toBeNull();
    expect(last.onerror).toBeNull();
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