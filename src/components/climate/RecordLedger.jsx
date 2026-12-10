import React from 'react';
import { Link } from 'react-router-dom';
import useRecordImage from '@/components/climate/useRecordImage';
import RecordDrawnPlate from '@/components/climate/RecordDrawnPlate';
import RecordEntryKind from '@/components/climate/RecordEntryKind';
import recordKindOf from '@/components/climate/recordKinds';
import { verificationOf } from '@/components/climate/verification';

// ── A LEDGER, NOT A GRID OF CARDS ───────────────────────────────────────────────
// Brian, 10 December: "how do we stop being boring and become coolasfuck and visually
// intelligent… not just elite bro or custodians… and zero loss."
//
// A grid of bordered cards with a picture on top is a magazine, whatever is printed in it.
// Every entry is handed the same frame and the same weight, so nothing on the page can say
// how well anything is known — and how well something is known is the only thing this record
// has that no other site has. So the desk reads as a record book instead: one entry to a
// line, ruled across the sheet, numbered down the margin, the way a ledger is.
//
// What differs from line to line is not decoration. It is the evidence the entry actually
// carries:
//
//   · a line whose source is missing says so in red, and its rule is broken
//   · a line two independent origins agree on is marked as such
//   · a line nobody has signed says it is unsigned
//
// That is what makes the page visually intelligent rather than styled: the layout is a
// consequence of the facts, so it cannot be faked, and no reader needs a key to read it.
//
// ── ZERO LOSS ──────────────────────────────────────────────────────────────────
// Nothing an entry carried has gone. The number, the kind and subject marks, the title, the
// summary, the source, the country and the picture are all still here — the picture is a
// thumb at the edge of the line instead of the head of a card, because a photograph is what
// the entry has, not what the entry is. Everything added is a fact the record already held.
function LedgerThumb({ item }) {
  const image = useRecordImage(item, { entryOnly: true });
  return (
    <span className="hidden w-[104px] shrink-0 sm:block" aria-hidden="true">
      {image.src ? (
        <span className="block overflow-hidden border border-record-ink/20" style={{ aspectRatio: '4 / 3' }}>
          <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover" />
        </span>
      ) : (
        <RecordDrawnPlate entry={item} ratio="4 / 3" />
      )}
    </span>
  );
}

export default function RecordLedger({ items = [] }) {
  return (
    <ol className="mt-1">
      {items.map((item, i) => {
        const sourced = Boolean(String(item.source_name || item.source_url || '').trim());
        const signed = Boolean(String(item.editor || '').trim());
        const known = verificationOf(item);
        const lead = i === 0;

        return (
          <li key={item.id}>
            <Link
              to={`/ClimateDetail/${item.entry_type}/${item.id}`}
              data-record-kind={recordKindOf(item.entry_type)}
              className={`group grid grid-cols-[2.4rem_minmax(0,1fr)_auto] items-start gap-x-4 border-t py-4 transition-colors sm:gap-x-6 ${
                sourced ? 'border-record-ink/15' : 'border-record-red/40'
              } hover:border-record-mark`}
            >
              <span className="pt-1 font-mono text-[11px] tabular-nums text-record-muted">
                {String(i + 1).padStart(2, '0')}
              </span>

              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <RecordEntryKind item={item} />
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-record-muted">
                    {known.label}
                  </span>
                  {!signed && (
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-record-muted">
                      Unsigned
                    </span>
                  )}
                </span>

                <h3
                  className={`mt-2 font-display font-bold leading-tight text-record-ink transition-colors group-hover:text-record-mark ${
                    lead ? 'text-[clamp(1.5rem,2.2vw,2.1rem)]' : 'text-[1.2rem]'
                  }`}
                >
                  {item.title}
                </h3>

                {item.summary && (
                  <p className={`mt-1.5 leading-relaxed text-record-ink/80 ${lead ? 'text-[14.5px]' : 'text-[13.5px]'}`}>
                    {item.summary}
                  </p>
                )}

                <span className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em]">
                  {sourced ? (
                    <span className="text-record-ink/70">{item.source_name || 'Source linked'}</span>
                  ) : (
                    <span className="font-black text-record-red">No source recorded</span>
                  )}
                  {item.country && <span className="text-record-muted">· {item.country}</span>}
                  {signed && <span className="text-record-muted">· Signed, {item.editor}</span>}
                </span>
              </span>

              <LedgerThumb item={item} />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}