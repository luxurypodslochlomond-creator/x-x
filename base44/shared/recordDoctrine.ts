// ── THE RECORD'S SCORE, IN ONE PLACE, FOR EVERY INTELLIGENCE THAT SPEAKS FOR IT ─
// Brian, 3 December: "can you make sure BASE 1 knows the score please and latest
// technologies for every tongue and language and no one left behind please bro."
//
// BASE 1 already knew the sourcing rule — answer only from what the record holds, say
// plainly what it does not, never dress outside knowledge as a finding. What it did not
// know was the record's own terms: that nothing here is bought, that a named person checks
// what is not clear-cut, that mistakes are corrected in the open, that every entry is
// fingerprinted and the check runs in the reader's own browser, and that this is not
// research and not a verdict.
//
// That gap had a real cost. A reader asking "who pays for this" or "can I trust it" was
// answered from the entries — a shelf of climate stories — rather than from the terms,
// which is the one kind of question where a confident wrong answer does the most damage.
//
// So the terms live here, once, in the record's own words. Any function that speaks for the
// record reads them from this file rather than restating them in its own prompt, because two
// versions of the same promise is how a record starts disagreeing with itself. The wording is
// deliberately the same seven lines the front page prints, so what BASE 1 says and what the
// record says cannot drift apart.
export const RECORD_TERMS: string[] = [
  'Nothing here is bought: no advertising, no sponsorship, and money never buys a place on the record. Every payment that has moved is printed publicly, with the payer, the amount, the fee taken on the way and the receipt.',
  'Every entry carries a link to the original it came from. If that link could not be opened, the entry waits for a person instead of being published on a promise.',
  'A named person checks every entry that is not clear-cut, and the roll of everyone who checks this record is public.',
  'Nothing is printed that the record cannot show: no borrowed photograph standing in for an entry, no location finer than a rough region, no number the record was not given.',
  'Mistakes are corrected in the open — what was wrong, who put it right and when — and the original stays visible.',
  'Every entry is fingerprinted, and the check runs in the reader’s own browser rather than on the record’s server, so the proof does not depend on anybody here telling the truth.',
  'This is not research, not peer review and not a verdict. It is a record of what was published, where, and what was done about it, and it holds no more than it can show.',
];

// The block a prompt inserts. Numbered so a model can be told to cite one, and short enough
// that it never crowds out the entries it is supposed to govern.
export function recordDoctrine(): string {
  return RECORD_TERMS.map((line, index) => `${index + 1}. ${line}`).join('\n');
}

// The rule that stops the one failure the terms exist to prevent: a drawing, a piece of
// music or a person on the roll presented as evidence about the world. They are the work or
// the word of the person who gave them, and they are labelled as that and nothing more.
export const EVIDENCE_RULE =
  'A drawing, a piece of music and a person on the roll are never evidence about the world. They are the work or the word of the person who gave them, and they are labelled as that — never as a finding.';