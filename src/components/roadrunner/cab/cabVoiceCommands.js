// ── WHAT THE CAB CAN HEAR ────────────────────────────────────────────────────
// This file used to be nine things to do: loaded, tipped, on the bay, moving. Which is why it
// felt like a card of phrases rather than an instrument — a man could only ever tell it
// something, never ask it anything, and the asking is the part that makes a machine feel like
// it knows the score.
//
// So the questions come first now. Each one is answered out of the book by cabScore.js: the
// dates on this motor, the three ticks, the ticket, the references, the clock. Nothing is
// invented, nothing is guessed, and no advice is given about the law or the money.
//
// The phrases are apostrophe-free because the words are flattened before they are matched —
// "what's the score" and "whats the score" are the same sentence in a cab.
const commands = [
  // questions: answered, never obeyed
  ['score', ['whats the score', 'what is the score', 'know the score', 'how am i doing', 'where am i at', 'state of play', 'whats the state of play']],
  ['next', ['whats next', 'what is next', 'what now', 'what do i do next', 'where do i start', 'whats first']],
  ['blocking', ['whats blocking', 'what is blocking', 'whats stopping me', 'anything blocking', 'whats in the way', 'anything wrong', 'whats holding me up']],
  ['due', ['whats due', 'what is due', 'when is the test', 'whats on the wagon', 'what runs out next', 'any dates due', 'when is it due']],
  ['refs', ['the border pack', 'what references', 'which references', 'border references', 'the references', 'whats on the border pack']],
  ['money', ['whats owed', 'what is owed', 'what am i owed', 'has it been paid', 'where is the money', 'is it invoiced']],
  ['howlong', ['how long have i been here', 'how long', 'how long on the bay', 'how long waiting', 'how long stood']],
  ['help', ['what can i say', 'what do i say', 'help me', 'help']],
  // and the things he does with his hands
  ['off', ['off the bay', 'stop the clock', 'i am moving', 'moving', 'on the road again', 'wheels are turning']],
  ['clock', ['on the bay', 'on a bay', 'at the bay', 'waiting', 'on hold', 'in a queue']],
  ['border', ['held at the border', 'held at a border', 'at the border', 'at the fence', 'held on the border']],
  ['customs', ['pulled for customs', 'pulled in for customs', 'at customs', 'in the customs shed', 'customs hold']],
  ['cleared', ['border cleared', 'through the border', 'through customs', 'cleared customs', 'i am cleared']],
  ['loaded', ['loaded', 'on the load', 'picked up', 'collected']],
  ['tipped', ['tipped', 'delivered', 'dropped', 'i am empty', 'empty']],
  ['paper', ['paper', 'snap', 'photograph', 'photo', 'signature', 'pod']],
  ['note', ['note', 'say a note', 'make a note']],
];

// Longest phrase wins, so "the border pack" is a question and "at the border" is an action.
const phrases = commands
  .flatMap(([key, words]) => words.map((phrase) => ({ key, phrase })))
  .sort((a, b) => b.phrase.length - a.phrase.length);

// One final utterance, one explicit action; never match "loaded" inside "unloaded".
export const heardCommand = (text = '') => {
  const said = ` ${String(text).toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim()} `;
  if (/\b(not|never|dont|havent|hasnt|isnt|wasnt|unloaded)\b/.test(said)) return '';
  return phrases.find(({ phrase }) => said.includes(` ${phrase} `))?.key || '';
};