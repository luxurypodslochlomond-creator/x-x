import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DEFINITIONS } from '@/components/climate/climateDefinitions';
import { RECORD_KINDS } from '@/components/climate/recordKindWords';
import RecordSectionHeading from '@/components/climate/RecordSectionHeading';
import KindMark from '@/components/climate/game/KindMark';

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
export default function DefinitionsBand({ heading }) {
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

      <p className="mt-2 mb-3 max-w-[52ch] text-[11px] font-mono leading-relaxed text-[#5a5246]">
        Below: terms in the words of the body that defined them. Each one goes two ways now — out to
        that body, and in to what the record already holds on it.
      </p>

      <dl className="border-b border-record-ink/20">
        {DEFINITIONS.map(d => (
          <div
            key={d.term}
            className="border-t border-record-ink/20 py-4 md:grid md:grid-cols-[minmax(9rem,15rem)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="flex items-baseline gap-2">
              <span aria-hidden="true" className={`inline-block h-3 w-[3px] shrink-0 self-center ${d.tone === 'green' ? 'bg-record-botanical' : 'bg-record-red'}`} />
              <span className="font-display text-[17px] font-bold uppercase leading-tight text-record-ink">{d.term}</span>
            </dt>
            <dd className="mt-1.5 md:mt-0">
              <p className="max-w-[62ch] font-body text-[14.5px] leading-relaxed text-record-ink/90">{d.text}</p>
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
                  Find it on the record →
                </Link>
              </div>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}