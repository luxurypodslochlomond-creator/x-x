import React from 'react';
import { Link } from 'react-router-dom';
import useRecordEntryMedia from '@/components/climate/useRecordEntryMedia';
import RecordDrawnPlate from '@/components/climate/RecordDrawnPlate';
import RecordEntryKind from '@/components/climate/RecordEntryKind';
import recordKindOf from '@/components/climate/recordKinds';
import { verificationOf } from '@/components/climate/verification';

// ── A LEDGER WITH A LEAD ────────────────────────────────────────────────────────
// The first version of this was wrong, and the fault was mine, not the idea's.
//
// A ledger of equal lines gave every entry the same weight — which is the exact fault the
// card grid had, just dressed in rules instead of boxes. And it stretched a 13px sentence
// across eighteen hundred pixels with a postage stamp at the far end, so the desk met a
// spreadsheet. That is what "feels fucked up" was.
//
// A record book does not do that. The first entry of a room takes the page: its picture
// beside its words, its title set at the size a title is set. Everything after it is filed
// beneath as lines. So the shape here is one lead and then the filing, and the sheet is
// measured — the words never run wider than a person can read, and the picture sits in the
// outer margin the way a plate sits in a printed catalogue.
//
// What each line says is the evidence the entry actually carries, not decoration:
//
//   · a line with no source says so in red, and its rule is broken
//   · a line two independent origins agree on is marked as such
//   · a line nobody has signed says it is unsigned
//
// That is what makes it visually intelligent rather than styled: the weight of a line is a
// consequence of the facts, so it cannot be faked and no reader needs a key to read it.
//
// ── ZERO LOSS ──────────────────────────────────────────────────────────────────
// Nothing an entry carried has gone: the number, the kind and subject marks, the title, the
// summary, the source, the country, the picture and who signed it are all still on the line.
function LedgerPicture({ item, lead }) {
  // The ledger's own picture follows the same rule as every other card on the record: the
  // entry's photograph, or a drawing made about it, or the plate drawn from what it knows.
  const image = useRecordEntryMedia(item);
  return (
    <span className="hidden lg:block" aria-hidden="true">
      {image.src ? (
        <span className="block overflow-hidden border border-record-ink/20" style={{ aspectRatio: lead ? '16 / 10' : '4 / 3' }}>
          <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover" />
        </span>
      ) : (
        <RecordDrawnPlate entry={item} ratio={lead ? '16 / 10' : '4 / 3'} />
      )}
    </span>
  );
}

function EvidenceLine({ item }) {
  const sourced = Boolean(String(item.source_name || item.source_url || '').trim());
  const signed = Boolean(String(item.editor || '').trim());
  return (
    <span className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em]">
      {sourced ? (
        <span className="text-record-ink/70">{item.source_name || 'Source linked'}</span>
      ) : (
        <span className="font-black text-record-red">No source recorded</span>
      )}
      {item.country && <span className="text-record-muted">· {item.country}</span>}
      {signed ? (
        <span className="text-record-muted">· Signed, {item.editor}</span>
      ) : (
        <span className="text-record-muted">· Unsigned</span>
      )}
    </span>
  );
}

export default function RecordLedger({ items = [] }) {
  return (
    <ol className="mt-1 w-full max-w-[1180px]">
      {items.map((item, i) => {
        const sourced = Boolean(String(item.source_name || item.source_url || '').trim());
        const known = verificationOf(item);
        const lead = i === 0;
        const rule = sourced ? 'border-record-ink/15' : 'border-record-red/40';

        return (
          <li key={item.id}>
            <Link
              to={`/ClimateDetail/${item.entry_type}/${item.id}`}
              data-record-kind={recordKindOf(item.entry_type)}
              className={`group grid items-start gap-x-5 border-t transition-colors hover:border-record-mark ${rule} ${
                lead
                  ? 'grid-cols-[2.6rem_minmax(0,1fr)] py-6 lg:grid-cols-[2.6rem_minmax(0,1fr)_minmax(0,44%)]'
                  : 'grid-cols-[2.6rem_minmax(0,1fr)] py-4 lg:grid-cols-[2.6rem_minmax(0,1fr)_260px]'
              }`}
            >
              <span className={`pt-0.5 font-mono tabular-nums text-record-muted ${lead ? 'text-[13px]' : 'text-[11px]'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>

              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <RecordEntryKind item={item} />
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-record-muted">{known.label}</span>
                </span>

                <h3
                  className={`mt-2 font-display font-bold leading-tight text-record-ink transition-colors group-hover:text-record-mark ${
                    lead ? 'text-[clamp(1.6rem,2.1vw,2.2rem)]' : 'text-[1.2rem]'
                  }`}
                >
                  {item.title}
                </h3>

                {item.summary && (
                  <p className={`mt-1.5 leading-relaxed text-record-ink/80 ${lead ? 'text-[15px]' : 'text-[13.5px]'}`}>
                    {item.summary}
                  </p>
                )}

                <EvidenceLine item={item} />
              </span>

              <LedgerPicture item={item} lead={lead} />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}