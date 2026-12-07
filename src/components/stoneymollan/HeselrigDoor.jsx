import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageBand from '@/components/stoneymollan/PageBand';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { buildHeselrigCard } from '@/components/stoneymollan/heselrigCard';
import { HESELRIG } from '@/components/stoneymollan/heselrig';

const SHEET = 'mx-auto w-full max-w-[44rem] px-6';
const READING = { fontFamily: 'var(--font-record-reading)' };

// ── UP THE ROAD, AND SAID PLAINLY ────────────────────────────────────────────
// Brian, 7 December: "the Heselrig festival… don't you think the Stoneymollan page could be
// intelligently linked". It can, and the intelligent part is saying exactly what the link
// is and what it is not. The hill is not a festival and the festival is not the hill; one
// is a road over a loch and the other is a day at Lanark. So this band does the small,
// honest thing a record does with a neighbour: it names the day, the place and the two
// hands who have been up this road, quotes the festival's own description of itself rather
// than describing it for them, and says out loud that nothing here is ours to sell.
//
// The card that leaves this band carries the same facts and no borrowed picture: the only
// photographs of Heselrig are theirs.
export default function HeselrigDoor() {
  return (
    <div className={`${SHEET} pb-10`}>
      <PageBand label="Up the road · 10 July 2027" title="Heselrig">
        <p className="mx-auto max-w-[38ch] text-[17px] leading-[1.65] text-record-ink" style={READING}>
          A one-day festival at Lanark. Two of the hands on it &mdash; Robin Bagpipes and King Twink III
          &mdash; have both been up this road, which is the only reason it is on this sheet at all.
          It is not ours, nothing here is for sale, and the line below is the festival&rsquo;s own
          description of itself rather than ours.
        </p>

        <p className="mx-auto mt-4 max-w-[34ch] text-[19px] leading-[1.5] text-record-ink" style={READING}>
          &ldquo;{HESELRIG.line}&rdquo;
        </p>

        <p className="mt-4 font-mono text-[11.5px] uppercase leading-[1.9] tracking-[0.13em] text-record-ink">
          {HESELRIG.when} <span className="px-1.5 text-record-ink/40">/</span> {HESELRIG.where}
          <span className="px-1.5 text-record-ink/40">/</span> {HESELRIG.venue}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={HESELRIG.site}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-2 border-record-ink/30 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-record-ink"
          >
            heselrig.com <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <ShareCardButton
            entry={{
              title: HESELRIG.name,
              summary: `${HESELRIG.when} · ${HESELRIG.where}. ${HESELRIG.line}.`,
            }}
            build={buildHeselrigCard}
            link={HESELRIG.site}
            label="Pass it on"
            windowTitle="Heselrig"
            alt="Heselrig — Saturday 10 July 2027, Lanark, Scotland."
          />
        </div>
      </PageBand>
    </div>
  );
}