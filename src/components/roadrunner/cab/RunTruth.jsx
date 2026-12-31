import React from 'react';
import { Link } from 'react-router-dom';
import { condensed } from '@/components/roadrunner/roadrunnerUi';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';

// ── ONE LINE OF TRUTH, BEFORE ANYTHING ELSE ────────────────────────────────────
// Brian, 31 December: "not off putting or scary or complex, feels right without thinking."
// That is the whole brief for this line. A driver opening this at four in the morning should
// not be met by a dashboard, a count, a percentage or a red anything. He should be met by one
// sentence in plain English that says where he stands, because that is the only thing he wants
// to know and the only thing this screen is really for.
//
// It never scolds. "The pod is the only thing left" is a fact about a run, not a telling-off,
// and it is the same fact the office will read in the morning. When nothing is owed it says so
// and gets out of the way, which is the reward: a quiet line is the good outcome, and a man
// learns that in one shift without being told.
//
// And the line is the door to the reading of the whole book. "Needs you" came off the rail when
// the rail was cut to four, and this is where it lives now: the sentence says where he stands,
// and tapping it opens everything the book can see. One line, one door.
export const truthOf = (job) => {
  if (!job) return '';
  if (!job.pod_returned) return 'the pod is the only thing left on this run.';
  if (!job.invoice_paid) return "the pod's in. the invoice is the last thing.";
  return 'paid. nothing owed on this run.';
};

export default function RunTruth({ job, ground }) {
  const { t } = useRoadrunnerLanguage();
  if (!job) return null;
  const owed = !job.pod_returned || !job.invoice_paid;

  return (
    <Link
      to="/roadrunner/digestion"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 9,
        padding: '0 2px',
        textDecoration: 'none',
        color: 'inherit',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 7,
          height: 7,
          borderRadius: 9,
          flex: '0 0 auto',
          background: owed ? ground.accent : ground.rule,
        }}
      />
      <span
        style={{
          fontFamily: condensed,
          fontSize: 16.5,
          fontWeight: 700,
          letterSpacing: '0.01em',
          lineHeight: 1.3,
          color: owed ? ground.ink : ground.dim,
        }}
      >
        {t(truthOf(job))}
      </span>
    </Link>
  );
}