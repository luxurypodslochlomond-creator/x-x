import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import SubjectMark from '@/components/climate/SubjectMark';
import KindMark from '@/components/climate/game/KindMark';
import DoorPlate from '@/components/climate/game/DoorPlate';
import SpeakCard from '@/components/climate/game/SpeakCard';

// ── THE PICTURE IS THE QUESTION ─────────────────────────────────────────────────
// A card that says "Mangrove restoration, Bonaire — is that a problem or a fix?" is a
// comprehension test with a picture on it. A card that shows the picture and three doors
// is a thing to open. So the drawing leads, the words stay off the card until a door has
// been swung, and there is no wrong door: every door opens, and the one that opens onto
// the truth is simply the one that tells you what you are looking at.
const DOORS = [
  { kind: 'problem', word: 'Problem', note: 'something going wrong', paint: 'bg-record-mark' },
  { kind: 'fix', word: 'Fix', note: 'something working', paint: 'bg-record-botanical' },
  { kind: 'action', word: 'You', note: 'something you can do', paint: 'bg-record-action' },
];

const NAME = { problem: 'a problem', fix: 'a fix', action: 'something you can do' };
const QUESTION = 'Which door does this belong to?';

export default function GameCard({ card, answered, onAnswer, onNext, isLast }) {
  const speechRef = useRef(null);
  const opened = answered?.kind || null;

  return (
    <article ref={speechRef} className="border-2 border-record-ink/70 bg-record-paper">
      <div>
        {card.drawing?.image_url ? (
          <div className="relative border-b-2 border-record-ink/70">
            <img
              src={card.drawing.image_url}
              alt={card.drawing.artist_name ? `A drawing by ${card.drawing.artist_name}` : 'A drawing from the wall'}
              className="block max-h-[46vh] w-full object-cover"
            />
            <p className="absolute bottom-0 left-0 bg-record-paper px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-record-ink">
              {card.drawing.artist_name ? `Drawn by ${card.drawing.artist_name}` : 'A drawing from the wall'}
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-center border-b-2 border-record-ink/70 bg-record-bone py-8">
            <SubjectMark subject={card.category || 'all'} size={96} className="text-record-ink/80" />
          </div>
        )}

        <h2 data-card-speech={QUESTION} className="px-4 pt-4 font-body text-[22px] font-bold leading-tight text-record-ink">
          {QUESTION}
        </h2>
        <SpeakCard contentRef={speechRef} />
      </div>

      <div className="grid grid-cols-3 gap-2 p-4 pt-3">
        {DOORS.map((door) => (
          <DoorPlate
            key={door.kind}
            door={door}
            open={opened === door.kind}
            quiet={!!opened && opened !== door.kind}
            onOpen={() => onAnswer(door.kind)}
          />
        ))}
      </div>

      {opened && (
        <div className="border-t-2 border-record-ink/70 px-4 py-4">
          <p className="flex items-center gap-2 font-body text-[17px] font-bold leading-snug text-record-ink">
            <KindMark kind={card.kind} className="h-5 w-5 shrink-0 text-record-ink" />
            <span>{opened === card.kind ? 'Yes — it is' : 'It is'} {NAME[card.kind]}.</span>
          </p>

          <h3 data-card-speech={card.title} className="mt-2 font-body text-[21px] font-bold leading-tight text-record-ink">
            {card.title}
          </h3>

          <dl className="mt-2 space-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-record-muted">
            {card.country && <div><dt className="inline">Where · </dt><dd className="inline text-record-ink">{card.country}</dd></div>}
            {card.source && <div><dt className="inline">Source · </dt><dd className="inline text-record-ink">{card.source}</dd></div>}
          </dl>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              to={`/ClimateDetail/${card.type}/${card.id}`}
              className="inline-flex min-h-11 items-center gap-2 font-body text-[14px] font-bold text-record-mark underline-offset-4 hover:underline"
            >
              Read it on the record
            </Link>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-11 items-center border-2 border-record-ink bg-record-ink px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-record-paper hover:bg-record-mark"
            >
              {isLast ? 'That was the last door' : 'Next door'}
            </button>
          </div>
        </div>
      )}
    </article>
  );
}