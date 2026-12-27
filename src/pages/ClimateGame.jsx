import React from 'react';
import { Link } from 'react-router-dom';
import useGameDeck from '@/components/climate/game/useGameDeck';
import GameCard from '@/components/climate/game/GameCard';

// ── A DOOR IS NOT A TEST ────────────────────────────────────────────────────────
// Janine asked for the children's education to move forward, tied to the record. The first
// answer here was a quiz — and a quiz is what a school does to a child, not what a record
// offers one. Brian's daughter would not have used it, and he was right.
//
// So there is no score on this page, and nothing is marked. There is a drawing somebody
// made, three doors, and the fact of what the thing behind the drawing is. A four-year-old
// opens a door and looks at the picture. A twelve-year-old opens the same door and reads
// the source. Same screen, same door, no ceiling and no floor.
const DOORS = 8;

export default function ClimateGame() {
  const { deck, loading, index, answers, answer, next, reload, card, done } = useGameDeck();
  const opened = card ? answers.find((a) => a.cardId === card.id) : null;

  return (
    <div className="mx-auto w-full max-w-[720px] px-4 pb-20 pt-6 font-body text-record-ink">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-record-mark">Three doors, from the record</p>
      <h1 className="mt-1 text-[40px] font-bold leading-[0.92] tracking-tight sm:text-[56px]">Which door?</h1>
      <p className="mt-3 max-w-[44ch] text-[16px] leading-relaxed text-record-ink/80">
        Somebody drew a picture. Behind one of these doors is what it is. Open one and see.
      </p>
      {/* ── THE DOOR FOR THE ADULT IN THE ROOM ──────────────────────────────────────
          A finished game with no way in for a teacher is a room with the light off. This
          line is the only thing the playroom was missing: one link, written for the person
          who can put thirty children through it in a Monday morning lesson. */}
      <Link
        to="/ClimateTeachers"
        className="mt-3 inline-flex items-center font-mono text-[10px] uppercase tracking-[0.18em] text-record-muted underline-offset-4 hover:text-record-ink hover:underline"
      >
        Bringing a class? The ten-minute sheet
      </Link>

      {/* ── THE DOORS YOU HAVE OPENED ──────────────────────────────────────────────
          A row of eight little doors, filled in as they open. It is not a score and it
          cannot be one: every door fills, right or not, because every door opens. */}
      <div aria-hidden="true" className="mt-6 flex gap-1.5">
        {Array.from({ length: DOORS }).map((_, i) => (
          <span
            key={i}
            className={`h-6 w-4 border-2 border-record-ink/60 ${i < answers.length ? 'bg-record-ink' : i === answers.length ? 'bg-record-signal' : 'bg-transparent'}`}
          />
        ))}
      </div>

      {loading && (
        <p className="mt-8 border-2 border-record-ink/60 bg-record-bone p-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-record-muted">
          Laying the cards out…
        </p>
      )}

      {!loading && card && (
        <div className="mt-6">
          <GameCard
            key={card.id}
            card={card}
            answered={opened}
            onAnswer={answer}
            onNext={next}
            isLast={index + 1 >= deck.length}
          />
        </div>
      )}

      {!loading && !card && !done && (
        <p className="mt-8 border-2 border-record-ink/60 bg-record-bone p-6 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-record-muted">
          The record has no cards to deal yet.
        </p>
      )}

      {done && (
        <div className="mt-8 border-2 border-record-ink bg-record-signal/50 p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-record-ink/70">Your round</p>
          <p className="mt-1 text-[30px] font-bold leading-tight sm:text-[36px]">
            You opened {answers.length} doors.
          </p>
          <p className="mt-2 text-[16px] leading-relaxed text-record-ink/80">
            Every one of them was a real thing on the record — with a place, a source and a date.
            Now draw your own answer, and it goes up on the wall with your name on it.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to="/ClimateCartoons"
              className="inline-flex min-h-12 items-center border-2 border-record-ink bg-record-ink px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-record-paper hover:bg-record-mark"
            >
              Draw yours
            </Link>
            <button
              type="button"
              onClick={reload}
              className="inline-flex min-h-12 items-center border-2 border-record-ink px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-record-ink hover:bg-record-bone"
            >
              Open eight more
            </button>
            <Link
              to="/TogetherChangeClimate"
              className="inline-flex min-h-12 items-center font-body text-[14px] font-bold text-record-ink underline-offset-4 hover:underline"
            >
              See the whole record
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}