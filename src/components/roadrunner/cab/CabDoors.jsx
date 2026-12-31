import React from 'react';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';
import { CameraMark, ClockMark, TrailerMark, UnitMark } from '@/components/roadrunner/RoadrunnerMarks';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── THE FOUR THINGS A THUMB DOES, IN ONE SQUARE ───────────────────────────────
// Brian, 31 December, on the cab: "clunky still". The cause was the order of the page and
// nothing else. Snap a paper, Say a note and the bay clock were three full-width plates, and
// under them a whole hands-free block, and only then — a good screen and a half down on a
// handset — the two things a man actually does standing beside the wagon: swap the trailer and
// walk round it. The two most physical acts in the job were the two furthest away.
//
// So the four physical acts are one square, directly under the run, where a thumb lands without
// looking: snap a paper, the clock, the trailer, the walk round. They are tiles rather than
// plates because a plate is a sentence to be read and a tile is a thing to be hit, and a man at
// a bay is not reading.
//
// What is left below the square is the long tail — which kind of hold it is, and the voice —
// because those are the two that want explaining, and explaining belongs under the instruments,
// never above them.
export default function CabDoors({ ground, job, running, wait, quiet, onPaper, onClock, onTrailer, onWalk }) {
  const { t } = useRoadrunnerLanguage();

  // ── THE TILE SAYS THE STATE, THE BUTTON SAYS THE ACTION ───────────────────────
  // Brian, 31 December: "does add a run make sense to you bro?" It did not, and the reason is
  // that the phrase was doing two jobs. "add a run" is a thing you DO, and it is the amber
  // button directly above this square, and it is the title of the sheet it opens. Under three
  // tiles it read as three more ways to add a run, so a man with an empty book saw the same
  // instruction four times and none of them told him why the clock would not start.
  // "first" makes it a condition rather than a verb: the tile is not the action, it is what the
  // action needs. Nothing else changes — tapping still opens the same run form.
  const doors = [
    { key: 'paper', Mark: CameraMark, label: t('snap a paper'), detail: job ? '' : t('add a run first'), onPress: onPaper, lit: false },
    {
      key: 'clock',
      Mark: ClockMark,
      label: running ? t('off the clock') : t('bay / hold clock'),
      // The time already running is the one figure worth having on the tile itself: it is the
      // thing he is owed for, and he should not have to open anything to see it moving.
      detail: running ? wait : job ? '' : t('add a run first'),
      onPress: onClock,
      lit: Boolean(running),
    },
    {
      key: 'trailer',
      Mark: TrailerMark,
      label: t('swap trailer'),
      detail: job?.trailer_reg ? `trailer ${job.trailer_reg}` : job ? '' : t('add a run first'),
      onPress: onTrailer,
      lit: false,
    },
    { key: 'walk', Mark: UnitMark, label: t('walkaround'), detail: '', onPress: onWalk, lit: false },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {doors.map(({ key, Mark, label, detail, onPress, lit }) => (
        <button
          key={key}
          type="button"
          onClick={onPress}
          style={{
            display: 'grid',
            justifyItems: 'center',
            alignContent: 'center',
            gap: 7,
            minHeight: 88,
            padding: '12px 7px',
            border: `1px solid ${lit ? ground.accent : ground.rule}`,
            background: lit ? ground.panel : 'transparent',
            color: quiet ? ground.dim : ground.ink,
            cursor: 'pointer',
          }}
        >
          <Mark size={25} tone={quiet ? ground.faint : ground.accent} />
          <span
            style={{
              fontFamily: condensed,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              lineHeight: 1.1,
              textAlign: 'center',
            }}
          >
            {label}
          </span>
          {detail ? (
            <span
              style={{
                fontFamily: mono,
                fontSize: 9,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: lit ? ground.accent : ground.faint,
                lineHeight: 1.3,
                textAlign: 'center',
              }}
            >
              {detail}
            </span>
          ) : null}
        </button>
      ))}
    </div>
  );
}