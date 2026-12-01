import React from 'react';
import { Link } from 'react-router-dom';
import useGameDeck from '@/components/climate/game/useGameDeck';
import GameCard from '@/components/climate/game/GameCard';

// ── A TEACHING GAME MADE OF THE RECORD ITSELF ──────────────────────────────────
// Built the evening Janine said to move the children's education forward and tie climate in
// through teaching games. It is not a curriculum and it is not a quiz about climate in the
// abstract: every card is a real entry on the record, and the only thing it teaches is the
// record's own grammar — a problem, a fix, or something you can do.
//
// No login, no model, no score kept anywhere. A child plays it, learns to read the record,
// and every answer opens the entry and its source. Nothing to moderate, nothing stored.
export default function ClimateGame() {
  const { deck, loading, index, answers, answer, next, reload, card, done } = useGameDeck();
  const score = answers.filter((a) => a.correct).length;
  const answered = card ? answers.find((a) => a.cardId === card.id) : null;

  return (
    <div className="mx-auto w-full max-w-[680px] px-4 py-8 font-body text-record-ink">
      {/* ── THE NAME IS THE CHILD'S QUESTION, NOT OUR CATEGORY ──────────────────
          "A game from the record" is us describing ourselves, and "Three doors" describes the
          furniture. A child does not arrive wanting either. A child arrives holding one thing
          and needing to know what kind of thing it is, and the only sentence that has ever
          passed a child's lips in that moment is the question. So the page asks it, in the
          child's own words, and the eyebrow says where it comes from. */}
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-record-mark">Three doors, from the record</p>
      <h1 className="mt-1 text-[32px] font-bold leading-[1.05] tracking-tight">Which door?</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-record-ink/80">
        Everything on this record is one of three things: a problem, a fix, or something you can do.
        Read the card, then choose its door.
      </p>

      {loading && (
        <p className="mt-8 border border-record-ink/20 bg-record-bone p-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-record-muted">
          Laying the cards out…
        </p>
      )}

      {!loading && card && (
        <>
          <div className="mt-6 flex items-center justify-between border-b border-record-ink/20 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-record-muted">
            <span>Card {index + 1} of {deck.length}</span>
            <span>{score} right so far</span>
          </div>
          <div className="mt-3">
            <GameCard
              key={card.id}
              card={card}
              answered={answered}
              onAnswer={answer}
              onNext={next}
              isLast={index + 1 >= deck.length}
            />
          </div>
        </>
      )}

      {done && (
        <div className="mt-6 border border-record-ink bg-record-signal/40 p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-record-ink/70">Your round</p>
          <p className="mt-1 text-[26px] font-bold leading-tight">
            {score} of {deck.length}.
          </p>
          <p className="mt-1 text-[15px] leading-relaxed text-record-ink/80">
            {score === deck.length
              ? 'Every door. You read this record the way it was written.'
              : score >= Math.ceil(deck.length * 0.6)
                ? 'Good reading. The record is laid out the same way all the way through.'
                : 'Every card you got wrong is an entry somebody took trouble over. Go and read one.'}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={reload}
              className="inline-flex min-h-11 items-center border border-record-ink bg-record-ink px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-record-paper hover:bg-record-mark"
            >
              Play again
            </button>
            <Link
              to="/TogetherChangeClimate"
              className="inline-flex min-h-11 items-center border border-record-ink px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-record-ink hover:bg-record-signal/40"
            >
              See the whole record
            </Link>
          </div>
        </div>
      )}

      {!loading && !card && !done && (
        <p className="mt-8 border border-record-ink/20 bg-record-bone p-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-record-muted">
          The record has no cards to deal yet.
        </p>
      )}

      {!loading && done && (
        <div className="mt-6 border-t border-record-ink/20 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-record-muted">
            You read {deck.length} of the record's entries. The rest are behind the doors.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-record-ink/80">
            You have just read the record's grammar. Five things on it are small enough to do today.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/TogetherChangeClimate#small-gestures" className="font-body text-[13px] font-bold text-record-mark underline-offset-4 hover:underline">
              Pick one and do it →
            </Link>
            <Link to="/ClimateCartoons" className="font-body text-[13px] font-bold text-record-mark underline-offset-4 hover:underline">
              See the drawings on the wall →
            </Link>
            <Link to="/Learn51" className="font-body text-[13px] font-bold text-record-ink underline-offset-4 hover:underline">
              Back to Learn51 →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}