import { useCallback, useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

// ── THE DECK IS THE RECORD ──────────────────────────────────────────────────────
// Janine, 1 December: "You could move forward with the childrens education while still
// with platform and tie in climate with teaching games." This is that game, and it has no
// invented content in it: every card is a real entry already on the record, every answer
// opens the entry it came from, and every source is the source the record already cites.
//
// Nothing here calls a model and nothing is generated, so the game costs nothing to run
// and cannot make a claim the record has not already made. A child who plays it is reading
// the record — problem, fix, or something you can do — which is the record's own grammar.
const ROUND = 8;

const shuffle = (list) => {
  const cards = [...list];
  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
};

// The record keeps crises and solutions in one table, told apart by entry_type.
const kindOf = (entry) => {
  if (entry.entry_type === 'climate_crisis') return 'problem';
  if (entry.entry_type === 'solution') return 'fix';
  return 'action';
};

export default function useGameDeck() {
  const [deck, setDeck] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const load = useCallback(async () => {
    setLoading(true);
    const [solutions, actions, cartoons] = await Promise.all([
      base44.entities.ClimateSolution.filter({ status: 'published' }, { limit: 60 }),
      base44.entities.ClimateAction.filter({ status: 'published' }, { limit: 40 }),
      base44.entities.ClimateCartoon.filter({ status: 'published' }, { limit: 60 }),
    ]);
    // A drawing on the wall that answers an entry is shown on that entry's card, so the
    // reveal lands on somebody's real artwork rather than on a decoration.
    const drawingFor = {};
    for (const cartoon of cartoons.items) {
      if (cartoon.crisis_id && cartoon.image_url) {
        drawingFor[cartoon.crisis_id] = { image_url: cartoon.image_url, artist_name: cartoon.artist_name };
      }
    }
    const cards = [...solutions.items, ...actions.items].map((entry) => ({
      id: entry.id,
      title: entry.title,
      country: entry.country,
      source: entry.source_name,
      sourceUrl: entry.source_url,
      category: entry.category,
      type: entry.entry_type,
      kind: kindOf(entry),
      drawing: drawingFor[entry.id] || null,
    }));
    setDeck(shuffle(cards).slice(0, ROUND));
    setIndex(0);
    setAnswers([]);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const answer = (kind) => {
    const card = deck[index];
    if (!card || answers.some((a) => a.cardId === card.id)) return;
    setAnswers((previous) => [...previous, { cardId: card.id, kind, correct: kind === card.kind }]);
  };

  return {
    deck,
    loading,
    index,
    answers,
    answer,
    next: () => setIndex((i) => i + 1),
    reload: load,
    card: deck[index] || null,
    done: !loading && deck.length > 0 && index >= deck.length,
  };
}