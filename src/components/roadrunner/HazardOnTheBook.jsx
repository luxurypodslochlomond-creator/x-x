import React from 'react';
import { useRoadrunnerLanguage } from '@/components/roadrunner/RoadrunnerLanguage';
import { asClock } from '@/components/roadrunner/readings/readingsMaths';

// ── WHAT THE PLATE FOUND IN HIS OWN BOOK ────────────────────────────────────
// One line, under the hazard's own line, saying what this hazard has to do with the work on
// this phone. Nothing here is a badge or a score: it is the count and the sentence that makes
// the count mean something, so a man can read "2 · of your loads meet this" and go and find the
// two. Where the book has nothing to say, it says that too — an empty answer from a plate that
// did look is worth more than a number that was never checked.
export default function HazardOnTheBook({ row }) {
  const { t } = useRoadrunnerLanguage();
  if (!row) return null;

  // The hours are not a count of loads: they are the man's own figures, and the plate shows the
  // tightest of the three limits — the one that will stop him first.
  if (row.line) {
    const left = asClock(row.line.left);
    return (
      <span className="rrf-hazard-onbook">
        {row.line.over
          ? t('over the limit by {left}', { left })
          : t('{left} left {period}', { left, period: t(row.line.name) })}
      </span>
    );
  }

  return (
    <>
      <span className="rrf-hazard-onbook">
        {row.count ? (
          <>
            <span className="rrf-hazard-tally" aria-hidden="true">{row.count}</span>
            {t('of your loads meet this')}
          </>
        ) : (
          t('nothing in your book meets this')
        )}
      </span>
      {row.gap ? (
        <span className="rrf-hazard-gap">
          {t('{n} of them with no CMR against it', { n: row.gap })}
        </span>
      ) : null}
    </>
  );
}