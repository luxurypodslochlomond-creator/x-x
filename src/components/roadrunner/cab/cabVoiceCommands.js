// One final utterance, one explicit action; never match "loaded" inside "unloaded".
const commands = [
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
const phrases = commands.flatMap(([key, words]) => words.map((phrase) => ({ key, phrase })))
  .sort((a, b) => b.phrase.length - a.phrase.length);
export const heardCommand = (text = '') => {
  const said = ` ${String(text).toLowerCase().replace(/[^a-z\s']/g, ' ').replace(/\s+/g, ' ').trim()} `;
  if (/\b(not|never|don't|dont|haven't|havent|hasn't|hasnt|isn't|isnt|wasn't|wasnt|unloaded)\b/.test(said)) return '';
  return phrases.find(({ phrase }) => said.includes(` ${phrase} `))?.key || '';
};