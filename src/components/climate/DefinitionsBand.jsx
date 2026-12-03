import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DEFINITIONS } from '@/components/climate/climateDefinitions';
import { RECORD_KINDS } from '@/components/climate/recordKindWords';
import RecordSectionHeading from '@/components/climate/RecordSectionHeading';
import KindMark from '@/components/climate/game/KindMark';
import SubjectMark from '@/components/climate/SubjectMark';
import '@/components/climate/band-thread.css';

// ── EVERY TERM THAT HAS A DRAWING WEARS IT ──────────────────────────────────────
// Brian, 3 December: "definitions why not feel like us and connected coolasfuck?" The
// register was honest and it was still a wall: twelve rows of the same weight and the
// same small sliver of colour, so the eye had nothing to land on between one term and
// the next. Every one of these words is a subject the record already draws — a reader
// met the same mark on the subject rail, on the entries about it, and now here. The two
// terms the record has no drawing for keep the plain sliver rather than borrowing one,
// because a wrong mark is worse than no mark.
const SUBJECT_MARKS = {
  Geodesign: 'urban_geodesign',
  Rewilding: 'rewilding',
  Heat: 'heat',
  'Blue Carbon': 'oceans',
  Biodiversity: 'biodiversity',
  Desertification: 'desertification',
  'Food Security': 'food_security',
};

// ── DEFINITIONS ──
// Every term stands on its own card, and every card ends with the body that defined it —
// and the way to that body. A definition nobody can trace is just an opinion.
//
// ── AND THE THREE THAT WERE NEVER DEFINED AT ALL ──────────────────────────────
// Brian, 26 November: "what [difference] between action and solution — look [the] same
// to me in places." They looked the same because nothing on the record had ever said
// what separated them: this band quoted Geodesign and Blue Carbon while leaving its own
// three working words unexplained. They come first now, and the band says plainly that
// they are the record's own rather than somebody's, because that is the one promise
// this section makes and it should not be broken quietly.
//
// ── AND WHY IT FELT LIKE A GLOSSARY FROM SOMEBODY ELSE'S WEBSITE ──────────────
// Brian, 3 December: "definitions why not feel like us and connected coolasfuck?" He was
// looking at twelve identical boxes with a coloured strip along the top of each — the
// shape every product page uses for a feature grid, and the one shape this record never
// uses anywhere else. A definition is not a feature. It is a line in a book that somebody
// else wrote, and the record's job is to carry it without pretending to own it.
//
// So the boxes are gone and it is set as a register: the term in the margin, the words
// that were defined beside it, the body that defined them under that, and a hairline
// between one line and the next. The three words the record uses for everything on it
// come first, and they carry the marks the whole record already uses for them, so the
// reader meets the same three drawings here that stamp every entry on the wire.
export default function DefinitionsBand({ heading, onAdd }) {
  return (
    <section className="record-definitions px-4 lg:px-10 pt-9 pb-7 lg:pt-12 lg:pb-11">
      <RecordSectionHeading title={heading} count={DEFINITIONS.length + RECORD_KINDS.length} tone="text-[#1e3a2b]" />

      <p className="mb-3 max-w-[52ch] text-[11px] font-mono leading-relaxed text-[#5a5246]">
        The three words the record uses for everything on it. These are its own — not quoted from anybody, because
        nobody else uses them this way.
      </p>

      <div className="grid gap-x-8 md:grid-cols-3">
        {RECORD_KINDS.map((k) => (
          <div key={k.word} className={`border-t-2 pt-3 pb-5 ${k.rule}`}>
            <div className="flex items-baseline gap-2">
              <KindMark
                kind={k.word === 'Crisis' ? 'problem' : k.word === 'Solution' ? 'fix' : 'action'}
                className={`h-6 w-6 shrink-0 self-center ${k.tone}`}
              />
              <h3 className={`font-display text-lg font-bold uppercase leading-tight ${k.tone}`}>{k.word}</h3>
            </div>
            <p className="mt-2 font-body text-[14.5px] leading-relaxed text-record-ink">{k.text}</p>
          </div>
        ))}
      </div>

      {/* ── A SPREAD, NOT A SCROLL ──────────────────────────────────────────────
          Twelve rows in one column is a scroll whatever is printed in them. Two
          columns on a desk make it what it is — an index of the record's working
          words, read across rather than down. On a phone it stays one column. */}
      {/* ── THE REGISTER IS ON ONE THREAD ───────────────────────────────────────────
          Brian, 3 December, third time of asking: "definitions still not connected like
          mycelium bro?" Each line of the register now reaches sideways into the gap and
          meets its neighbour, so the twelve terms and the seven drawings that head them
          hang off one unbroken filament instead of standing in twelve separate cells.
          Same words, same marks, same three doors on every line; the rules simply stop
          stopping. The register closes with its own rule at the foot. */}
      <dl className="band-thread grid gap-x-10 border-t border-b border-record-ink/20 md:grid-cols-2">
        {DEFINITIONS.map(d => (
          <div
            key={d.term}
            className="border-t border-record-ink/20 py-4"
          >
            <dt className="flex items-center gap-2.5">
              {SUBJECT_MARKS[d.term] ? (
                <span aria-hidden="true" className="shrink-0"><SubjectMark subject={SUBJECT_MARKS[d.term]} size={26} /></span>
              ) : (
                <span aria-hidden="true" className={`inline-block h-3 w-[3px] shrink-0 ${d.tone === 'green' ? 'bg-record-botanical' : 'bg-record-red'}`} />
              )}
              <span className="font-display text-[17px] font-bold uppercase leading-tight text-record-ink">{d.term}</span>
            </dt>
            <dd className="mt-1.5">
              <p className="max-w-[52ch] font-body text-[14.5px] leading-relaxed text-record-ink/90">{d.text}</p>
              {/* ── THE WORD GOES BACK INTO THE RECORD, NOT ONLY OUT OF IT ────────
                  This is the whole of Brian's complaint, answered where it was true. Nine of
                  these ten words are not the record's: they belong to the IPCC, the UN, NOAA,
                  Soulé and Noss, and no styling will make a borrowed word feel like home.
                  What was actually missing was the other direction — a way in. A definition
                  that only points outward is an appendix to somebody else's website; one that
                  also opens the entries the record holds on the word is an index, and an index
                  is the one form that belongs to the book it sits in. */}
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <a
                  href={d.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-record-muted underline decoration-dotted underline-offset-4 transition-colors hover:text-record-red"
                >
                  Source: {d.source}
                  <ArrowUpRight className="mt-[1px] h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="sr-only"> (opens a new tab)</span>
                </a>
                <Link
                  to={`/ClimateSearch?q=${encodeURIComponent(d.term)}`}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-record-mark underline decoration-dotted underline-offset-4 hover:underline"
                >
                  Search the record for this word →
                </Link>
                {/* ── AND THE THIRD WAY, WHICH WAS MISSING ─────────────────────────
                    Brian, 3 December: "definitions feel not alive bro, don't go anywhere."
                    He was right and it was measurable: asked what the record holds on
                    Rewilding and on Biodiversity, the search answers with nothing at all.
                    So those two words ended in a page that said the record had nothing,
                    and there was no way from there to do anything about it — a register of
                    borrowed words that a reader can only look at, never add to.
                    Every term now has a door that acts: it opens the record's own form
                    with the word already in it. A definition nobody has an entry for yet is
                    the best place on the page to ask for one. */}
                {onAdd && (
                  <button
                    type="button"
                    onClick={() => onAdd(d.term)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-record-ink underline decoration-dotted underline-offset-4 hover:text-record-red"
                  >
                    Add the first entry on this word →
                  </button>
                )}
              </div>
            </dd>
          </div>
        ))}
      </dl>

      {/* The sentence that explains the register belongs under it, as a credit —
          the same place this record puts every other note about where a thing
          came from. Above the words it was a caption standing in front of them. */}
      <p className="mt-3 max-w-[78ch] text-[11px] font-mono leading-relaxed text-[#5a5246]">
        Terms in the words of the body that defined them. Each one goes three ways — out to that body,
        in to what the record already holds on it, and open for the first entry on the word itself.
      </p>
    </section>
  );
}