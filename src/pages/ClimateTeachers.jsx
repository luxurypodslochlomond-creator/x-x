import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';

// ── THE ROOM A TEACHER WALKS A CLASS INTO ──────────────────────────────────────
// Janine asked for the children's end to be finished, and for the record to lean on crises,
// solutions and actions. The game at /play was built for that and is whole: eight doors, every
// card a real entry, no score. What it did not have was a way in for the only person who can
// put thirty children through it — a teacher, handed one link on a Monday morning.
//
// So this is not a new room and not a new promise. It is the sheet that goes with the game:
// what it is, ten minutes, what the drawings are for, and the one thing a teacher will ask
// before a class of children touches anything — what is collected. The answer is nothing, and
// it is true rather than reassuring: the deck is read from the record, the answers live in the
// screen and are thrown away when the tab closes, and no child is ever asked for a name.
const TEN_MINUTES = [
  'Open the game on the board. One tap, no sign-in, nothing to install — it is a page like any other.',
  'Eight doors. For each one, the class sees a drawing somebody made and chooses: a problem, a fix, or something you can do.',
  'Open the door. It shows what the thing actually is, where it is, and who says so. Some doors will surprise the room.',
  'On the last one, read the source out loud. That is the lesson: not that the answer was right, but that it can be checked.',
  'Then draw. Every child draws their own answer, and the good ones go on the wall with the artist’s name and their own line.',
];

const NOTHING_COLLECTED = [
  'No accounts and no sign-in. A child never types a name to play.',
  'Nothing a child chooses is stored, sent or kept. The answers live on the screen and are gone when the tab closes.',
  'There is no score, no timer and no ranking — nothing to win, and nothing to lose.',
  'Every card is a real entry already on the record, with a place, a date and a source. Nothing is invented for children.',
];

function Label({ children }) {
  return <p className="text-[10px] font-black font-mono uppercase tracking-[0.22em] text-[#6b6258] mb-2">{children}</p>;
}

export default function ClimateTeachers() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    let alive = true;
    Promise.all([
      base44.entities.ClimateSolution.count({ status: 'published', entry_type: 'solution' }),
      base44.entities.ClimateSolution.count({ status: 'published', entry_type: 'climate_crisis' }),
      base44.entities.ClimateAction.count({ status: 'published' }),
    ])
      .then(([solutions, crises, actions]) => { if (alive) setCounts({ solutions, crises, actions }); })
      // A count that cannot be read is simply not printed. A number nobody could fetch is a
      // number the record would be making up, and a teacher deserves better than that.
      .catch(() => { if (alive) setCounts(null); });
    return () => { alive = false; };
  }, []);

  return (
    <ClimateRecordShell
      painted
      eyebrow="For a teacher"
      marker="Eight doors · ten minutes · nothing collected"
      title="Eight doors, ten minutes"
      statement="A child opens a door, sees a drawing somebody made, and finds out what is really behind it."
      returnTo="/TogetherChangeClimate"
      returnLabel="Back to the record"
      footer="Together we can change the course of climate change. Built in honour of Janine M. H. Selendy and Horizon International — and released to the world, the planet, all of us."
    >
      {/* ── WHAT IT IS ── */}
      <section className="border-2 border-[#141210] bg-[#141210] px-4 py-5 lg:px-6 lg:py-6 mb-9">
        <p className="text-[10px] font-black font-mono uppercase tracking-[0.22em] text-[#f4efe4]/60 mb-2">The whole idea</p>
        <p className="text-[#f4efe4] leading-tight" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 6vw, 34px)', letterSpacing: '-0.01em' }}>
          Somebody drew a picture. Three doors. One of them is what it really is.
        </p>
        <p className="text-[12.5px] font-mono text-[#f4efe4]/75 leading-relaxed mt-2">
          A crisis, a solution, or an action. Open the door and the record shows the thing itself — where it is,
          when it happened, and who says so. It is a game in the only sense that matters to a child: there is
          something behind the door.
        </p>
        {counts && (
          <p className="mt-3 border-t border-[#f4efe4]/20 pt-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#f4efe4]/70">
            Behind the doors today · {counts.crises} crises · {counts.solutions} solutions · {counts.actions} actions
          </p>
        )}
      </section>

      {/* ── WHY THERE IS NO SCORE ── */}
      <section className="mb-9">
        <Label>Why nothing is marked</Label>
        <p className="text-[14px] text-[#141210] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
          A quiz is what a school does to a child. This is what a record offers one. A four-year-old opens a door
          and looks at the drawing; a twelve-year-old opens the same door and reads the source underneath it. Same
          screen, same door — no ceiling and no floor. Every door fills in whether the guess was right or not,
          because the point is that it opens.
        </p>
      </section>

      {/* ── TEN MINUTES ── */}
      <section className="mb-9">
        <Label>Ten minutes, one class</Label>
        <ol className="space-y-2.5">
          {TEN_MINUTES.map((step, index) => (
            <li key={step} className="relative pl-7 text-[13.5px] text-[#141210] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
              <span className="absolute left-0 top-0 font-mono font-black text-[#b3261e]">{String(index + 1).padStart(2, '0')}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* ── WHAT IS NOT COLLECTED ── */}
      <section className="border-2 border-[#141210] bg-[#efe7d6] p-4 lg:p-5 mb-9">
        <Label>What is collected from a child</Label>
        <p className="text-[#141210] leading-tight mb-2" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 5vw, 26px)' }}>
          Nothing.
        </p>
        <ul className="space-y-2">
          {NOTHING_COLLECTED.map(line => (
            <li key={line} className="relative pl-5 text-[13px] text-[#141210] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
              <span className="absolute left-0 top-0 text-[#141210] font-black">✓</span>{line}
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-[#141210]/20 pt-3 text-[12px] text-[#6b6258] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
          A drawing that goes on the wall is the one thing that leaves the room — and it goes to a person first,
          with the artist’s name and one line in their own words, exactly as the child gave it.
        </p>
      </section>

      {/* ── THE THREE DOORS OUT ── */}
      <section className="border-t-2 border-[#141210] pt-5">
        <Label>Where to go</Label>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/play"
            className="inline-flex min-h-11 items-center border-2 border-[#141210] bg-[#141210] px-4 py-2 font-black uppercase tracking-[0.08em] text-[#f4efe4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b3261e]"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(15px, 4vw, 18px)' }}
          >
            Open the game
          </Link>
          <Link
            to="/ClimateCartoons"
            className="inline-flex min-h-11 items-center border-2 border-[#141210] px-4 py-2 font-black uppercase tracking-[0.08em] text-[#141210] hover:bg-[#efe7d6]"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(15px, 4vw, 18px)' }}
          >
            The wall of drawings
          </Link>
          <Link
            to="/ClimateAdding"
            className="inline-flex min-h-11 items-center border-2 border-[#141210] px-4 py-2 font-black uppercase tracking-[0.08em] text-[#141210] hover:bg-[#efe7d6]"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(15px, 4vw, 18px)' }}
          >
            Add a crisis or a solution
          </Link>
        </div>
        <p className="mt-4 text-[13px] text-[#141210] leading-relaxed" style={{ fontFamily: 'var(--font-reading)' }}>
          A class that finds something the record has not got — a flood defence, a repair café, a planting that
          worked — can send it in, and it goes up with the school’s name on it if they want it there.
        </p>
      </section>
    </ClimateRecordShell>
  );
}