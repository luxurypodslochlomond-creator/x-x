import React from 'react';
import { Check, ExternalLink, Hand } from 'lucide-react';
import KeeperEntryText from '@/components/climate/keeper/KeeperEntryText';

// One entry, as a keeper meets it: what is claimed, where it came from, and the two answers
// that exist. Nothing else on the card, because her whole job in this room is yes or not yet.
// A custodian's queue names the same three kinds a reader meets, in the same three inks:
// a Solution is the record's botanical green, a Crisis its red, an Action its ocean. The
// old map gave Action the retired orange and Groups the Solution green, so the room where
// entries are judged was the one room that disagreed with the record about colour.
const TONE = {
  Solution: 'bg-record-botanical text-record-paper',
  Crisis: 'bg-record-red text-record-paper',
  Action: 'bg-record-action text-record-paper',
  Wire: 'bg-record-ink text-record-paper',
  Groups: 'bg-record-ink text-record-paper',
  Music: 'bg-record-muted text-record-paper',
  Comment: 'bg-record-bone text-record-ink border border-record-ink',
  Drawing: 'bg-record-ink text-record-paper',
};

// The three answers a checker can give, in the keeper's words — the same three that were
// offered to them, so a note reads as something a person said rather than a code.
const VERDICT = {
  holds: 'the source says it',
  does_not_hold: 'it does not',
  cannot_tell: 'could not tell',
};

const whenLine = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function DecisionCard({ item, onDecide, busy, first = false, compact = false }) {
  const Notes = compact ? 'details' : 'div';
  return (
    <article className="room-review border border-[#141210]/25 bg-[#f7f1e5] mb-2.5">
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-[#141210]/20">
        <span
          className={`room-review-type text-[9px] font-black font-mono uppercase tracking-[0.14em] px-1.5 py-0.5 ${
            TONE[item.label] || 'bg-[#efe7d6] text-[#141210]'
          }`}
        >
          {item.label}
        </span>
        {/* When it arrived. Her queue runs oldest first and this card is one entry at a time,
            so without a date she cannot tell a thing sent this morning from a thing that has
            been sitting since the summer — and "how long has this waited" is the only question
            a fair record has to be able to answer about its own backlog. */}
        {item.when ? (
          <span className="ml-auto text-[10px] font-mono uppercase tracking-[0.12em] text-[#5a5246]">
            sent {whenLine(item.when)}
          </span>
        ) : null}
        {/* Arrived since she last looked, so she knows this is the new thing in the room
            and not one she has already walked past. Only ever shown for a moment. */}
        {item.fresh ? (
          <span className="ml-auto text-[9px] font-black font-mono uppercase tracking-[0.14em] px-1.5 py-0.5 bg-[#1e3a2b] text-[#f4efe4]">
            just arrived
          </span>
        ) : null}
      </div>

      <div className="px-3 py-2.5">
        <h3 className="room-review-title text-[15px] font-semibold leading-snug text-[#141210]" style={{ fontFamily: 'var(--font-reading)' }}>{item.title}</h3>
        {/* ── A DRAWING IS DECIDED BY LOOKING AT IT ────────────────────────────────
            Every other kind in this room is a claim in words, so a title and a source are
            enough to decide on. A drawing is not: a custodian shown a name and one line
            would be saying yes to a picture she has never seen. So when the entry carries a
            picture, the picture is on the card — and for every other kind nothing changes,
            because nothing else has one. */}
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.title ? `The drawing: ${item.title}` : 'The drawing'}
            loading="lazy"
            className="mt-2 block w-full border border-[#141210]/25 bg-white"
          />
        ) : null}

        {compact ? <KeeperEntryText text={item.body} /> : item.body ? (
          <p className="text-[14px] leading-[1.5] text-[#3a342c] mt-1" style={{ fontFamily: 'var(--font-reading)' }}>{item.body}</p>
        ) : null}

        {item.source_url ? (
          <a
            href={item.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="room-source-link inline-flex items-center gap-1.5 mt-2.5 text-[11px] font-black font-mono text-[#1e3a2b] underline decoration-2 underline-offset-2"
          >
            <ExternalLink className="w-3.5 h-3.5" /> {compact ? 'Source' : 'Open the source'}
            {item.source_name ? <span className="font-normal text-[#5a5246]">· {item.source_name}</span> : null}
          </a>
        ) : (
          <p className="mt-2.5 text-[11px] font-mono text-[#b3261e]">
            {item.contact ? `Contact line given: ${item.contact}` : 'No link to an origin on this one.'}
          </p>
        )}

        {item.contact && item.source_url ? (
          <p className="mt-1.5 text-[11px] font-mono text-[#5a5246]">Contact line: {item.contact}</p>
        ) : null}

        {(item.ai || item.notes?.length > 0) && (
          <Notes className={compact ? 'room-details' : ''}>
            {compact && <summary>Notes and checks{item.notes?.length ? ` · ${item.notes.length}` : ''}</summary>}
            {item.ai && (
              <p className="mt-2.5 text-[11px] leading-snug text-[#6b5f4f] border-t border-[#141210]/12 pt-2" style={{ fontFamily: 'var(--font-reading)' }}>
                A note, not a decision: {item.ai}
              </p>
            )}
            {item.notes?.length > 0 && (
              <div className="mt-2.5 border-t border-[#141210]/12 pt-2">
                <p className="text-[10px] font-mono font-black uppercase tracking-[0.14em] text-[#5a5246] mb-1">What checking found</p>
                {item.notes.map((c, i) => (
                  <p key={i} className="text-[12px] leading-[1.5] text-[#3a342c] mt-0.5" style={{ fontFamily: 'var(--font-reading)' }}>
                    <span className="font-semibold text-[#141210]">{VERDICT[c.verdict] || c.verdict}</span>
                    {c.name ? ` · ${c.name}` : ''}{c.note ? ` — ${c.note}` : ''}
                  </p>
                ))}
              </div>
            )}
          </Notes>
        )}

        {/* Her own earlier answer, carried back with the entry so it does not read as new.
            Nothing is lost by holding, and nothing is hidden by it either. */}
        {item.held_when ? (
          <p className="mt-2 text-[11px] font-mono text-[#6b5f4f] leading-snug">
            You held this on {whenLine(item.held_when)}. It is still here, untouched.
          </p>
        ) : null}

        {/* What each of the two answers actually does, said beside the buttons rather than in a
            footnote under the whole queue — on a phone that footnote was never read, so a keeper
            was pressing the one irreversible answer without knowing what it did.

            Said once, on the first card. It used to be printed on all of them, which meant a
            keeper with twenty-two waiting read the same two sentences twenty-two times and had
            to scroll past them every single time to reach the buttons. The words still stand
            where the first answer is given; after that the card is the entry and the two buttons. */}
        {first && (
          <p className="room-meta mt-2.5 text-[12px] leading-[1.5] text-[#5a5246]" style={{ fontFamily: 'var(--font-reading)' }}>
            {compact ? 'Publish: public. Not yet: held.' : <>
              <span className="font-black text-[#1e3a2b]">On the record</span> — it goes public, and it is sealed.{' '}
              <span className="font-black text-[#141210]">Not yet</span> — it waits. Nothing is lost.
            </>}
          </p>
        )}
      </div>

      <div className="room-review-actions grid grid-cols-2 border-t border-[#141210]/25">
        <button
          onClick={() => onDecide(item, 'hold')}
          disabled={busy}
          className="flex items-center justify-center gap-1.5 min-h-[50px] px-2 py-3 text-[14px] font-semibold text-[#141210] border-r border-[#141210]/25 active:bg-[#141210]/10 disabled:opacity-40 transition-colors"
          style={{ fontFamily: 'var(--font-reading)' }}
        >
          <Hand className="w-4 h-4" /> Not yet
        </button>
        <button
          onClick={() => onDecide(item, 'publish')}
          disabled={busy}
          className="flex items-center justify-center gap-1.5 min-h-[50px] px-2 py-3 text-[14px] font-semibold bg-[#1e3a2b] text-[#f4efe4] active:bg-[#141210] disabled:opacity-40 transition-colors"
          style={{ fontFamily: 'var(--font-reading)' }}
        >
          <Check className="w-4 h-4" /> {compact ? 'Publish' : 'On the record'}
        </button>
      </div>
    </article>
  );
}