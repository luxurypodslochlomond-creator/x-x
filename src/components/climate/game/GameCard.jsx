import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import SubjectMark from '@/components/climate/SubjectMark';
import SpeakCard from '@/components/climate/game/SpeakCard';

// ── THE THREE DOORS ─────────────────────────────────────────────────────────────
// The record has exactly three kinds of entry, and a child who learns them has learned how
// the record is built. So the card asks one question with three answers, and the colours are
// the record's own: a problem wears the record's warning red, a fix wears the solution green,
// and an action wears the ocean. Nothing is invented for the game.
const DOORS = [
  { kind: 'problem', label: 'A problem', hint: 'Something going wrong', ink: 'text-record-mark', rule: 'border-record-mark' },
  { kind: 'fix', label: 'A fix', hint: 'Something working', ink: 'text-record-botanical', rule: 'border-record-botanical' },
  { kind: 'action', label: 'Something you can do', hint: 'People, joinable', ink: 'text-record-action', rule: 'border-record-action' },
];

const NAME = { problem: 'a problem', fix: 'a fix', action: 'something you can do' };

export default function GameCard({ card, answered, onAnswer, onNext, isLast }) {
  const speechRef = useRef(null);
  const chosen = answered?.kind || null;
  const right = answered?.correct === true;

  return (
    <div className="border border-record-ink/25 bg-record-paper">
      <div className="flex items-start gap-4 border-b border-record-ink/20 p-4">
        <span aria-hidden="true" className="mt-0.5 block h-11 w-11 shrink-0 text-record-ink">
          <SubjectMark subject={card.category || 'all'} size={44} />
        </span>
        <div ref={speechRef} className="min-w-0 flex-1">
          <h2 data-card-speech={card.title} className="font-body text-[19px] font-bold leading-tight text-record-ink">{card.title}</h2>
          <p data-card-speech="Is that a problem, a fix, or something you can do?" className="sr-only">Is that a problem, a fix, or something you can do?</p>
          <SpeakCard contentRef={speechRef} />
        </div>
      </div>

      {!answered && (
        <div className="grid gap-2 p-4 sm:grid-cols-3">
          {DOORS.map((door) => (
            <button
              key={door.kind}
              type="button"
              onClick={() => onAnswer(door.kind)}
              className={`flex min-h-[76px] flex-col items-start justify-center gap-1 border-l-2 ${door.rule} bg-record-bone/60 px-3 py-2 text-left transition-colors hover:bg-record-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-record-mark`}
            >
              <span className={`font-body text-[15px] font-bold leading-tight ${door.ink}`}>{door.label}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-record-muted">{door.hint}</span>
            </button>
          ))}
        </div>
      )}

      {answered && (
        <div className="p-4">
          <p className="font-body text-[17px] font-bold leading-snug text-record-ink">
            {right ? 'Right.' : 'Not quite.'}{' '}
            <span className="font-normal">That one is {NAME[card.kind]}.</span>
          </p>

          {card.drawing && (
            <img
              src={card.drawing.image_url}
              alt={card.drawing.artist_name ? `Drawing by ${card.drawing.artist_name}` : 'Drawing from the wall'}
              loading="lazy"
              className="mt-3 w-full border border-record-ink/20 bg-record-bone object-cover"
              style={{ maxHeight: 220 }}
            />
          )}
          {card.drawing?.artist_name && (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-record-muted">
              Drawn by {card.drawing.artist_name}
            </p>
          )}

          <dl className="mt-3 space-y-1 border-t border-record-ink/20 pt-2 font-mono text-[11px] leading-relaxed text-record-muted">
            {card.country && <div><dt className="inline uppercase tracking-[0.14em]">Where · </dt><dd className="inline text-record-ink">{card.country}</dd></div>}
            {card.source && <div><dt className="inline uppercase tracking-[0.14em]">Source · </dt><dd className="inline text-record-ink">{card.source}</dd></div>}
          </dl>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              to={`/ClimateDetail/${card.type}/${card.id}`}
              className="inline-flex min-h-11 items-center gap-2 font-body text-[13px] font-bold text-record-mark underline-offset-4 hover:underline"
            >
              Read it on the record
              <svg width="7" height="8" viewBox="0 0 7 8" aria-hidden="true"><path d="M0 0l7 4-7 4Z" fill="currentColor" /></svg>
            </Link>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-11 items-center border border-record-ink px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-record-ink hover:bg-record-signal/40"
            >
              {isLast ? 'See how you did' : 'Next card'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}