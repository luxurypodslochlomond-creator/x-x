import React from 'react';
import { Link } from 'react-router-dom';

// ── ONE ENTRY, WHOLE ─────────────────────────────────────────────────────────
// The record asks a stranger to believe something quite large: that every line on it
// says who said so, how well it is known, and who signed it on. That is easy to claim
// in a paragraph and impossible to see in a paragraph — so this band stops claiming it
// and shows it, on one entry, in one screen, before the reader has to take anything
// on trust.
//
// It costs nothing: the entries are already in memory by the time this draws, so there
// is no second request and no spinner. It picks the first entry that can actually be
// checked — an entry with no link to its origin proves nothing, and proving something
// is the only reason this band exists.
const KIND_WORD = { solution: 'Solution', climate_crisis: 'Crisis' };

const STANDING = {
  single_source: 'One origin says so',
  corroborated: 'Two independent origins agree',
  official_record: 'The body itself put this on the record',
};

export default function RecordOneEntry({ items = [] }) {
  const entry = items.find((e) => e?.source_url && e?.status === 'published');
  if (!entry) return null;

  const standing = STANDING[entry.verification] || STANDING.single_source;
  const signed = entry.editor
    ? `by ${entry.editor}`
    : 'unsigned — and the record says so rather than showing nothing';

  return (
    <section className="record-one-entry border-y-2 border-record-ink bg-record-paper px-4 py-7 lg:px-10 lg:py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="font-mono text-[10px] font-black uppercase tracking-[0.24em] text-record-red">
          One entry, whole
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-record-muted">
          {KIND_WORD[entry.entry_type] || 'Entry'}
        </span>
      </div>

      <h2 className="mt-3 max-w-[24ch] font-display text-[26px] font-bold uppercase leading-[1.05] text-record-ink lg:text-[40px]">
        {entry.title}
      </h2>

      {entry.summary && (
        <p className="mt-3 max-w-[46ch] font-body text-[15px] leading-[1.6] text-record-ink/85">
          {entry.summary}
        </p>
      )}

      <dl className="mt-5 space-y-1.5 border-t border-record-ink/25 pt-3 font-mono text-[11px] leading-relaxed">
        <div className="flex flex-wrap gap-x-2">
          <dt className="shrink-0 uppercase tracking-[0.16em] text-record-muted">Says so</dt>
          <dd className="text-record-ink">
            {entry.source_name || 'the origin is named on the entry'}
            <a
              href={entry.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1.5 font-black text-record-red underline decoration-record-red/40 underline-offset-2 hover:decoration-record-red"
            >
              open the source ↗
            </a>
          </dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt className="shrink-0 uppercase tracking-[0.16em] text-record-muted">How well known</dt>
          <dd className="text-record-ink">{standing}</dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt className="shrink-0 uppercase tracking-[0.16em] text-record-muted">Signed</dt>
          <dd className="text-record-ink">{signed}</dd>
        </div>
      </dl>

      <Link
        to={`/ClimateDetail/${entry.entry_type}/${entry.id}`}
        className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 border-2 border-record-ink bg-record-ink px-4 py-2 font-mono text-[10px] font-black uppercase tracking-[0.18em] text-record-paper transition-colors hover:bg-record-paper hover:text-record-ink"
      >
        Open this entry →
      </Link>

      <p className="mt-4 max-w-[52ch] font-body text-[12.5px] leading-[1.6] text-record-muted">
        That is the whole promise, on one entry: what happened, who says so, and how well it is
        known. Every entry on this page carries the same three lines.
      </p>
    </section>
  );
}