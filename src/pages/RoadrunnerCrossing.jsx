import React from 'react';
import RoadrunnerPageHead from '@/components/roadrunner/RoadrunnerPageHead';
import CrossingLamps from '@/components/roadrunner/papers/CrossingLamps';
import SchengenCounter from '@/components/roadrunner/booth/SchengenCounter';
import useNarrow from '@/components/roadrunner/useNarrow';
import { RR } from '@/components/roadrunner/roadrunnerBrand';

// ── THE CROSSING, WITH ITS OWN ADDRESS ────────────────────────────────────────
// The set lived inside the drawer, under a wall of words, which is the one place a man would
// never look for it at a port. It has its own door now, one word long, and the yard points at it
// from the first screen — so the papers a border asks for are found by looking, not by hunting.
export default function RoadrunnerCrossing() {
  const narrow = useNarrow(760);

  return (
    <div style={{ padding: narrow ? '14px 14px 96px' : '26px 18px 44px', color: RR.ink }}>
      <div style={{ maxWidth: 'var(--rr-page)', margin: '0 auto' }}>
        <RoadrunnerPageHead
          tone="paper"
          title="the crossing"
          standfirst="Every paper a border asks for, a lamp against each. Tap it when it is in the cab."
        />
        <CrossingLamps />
        {/* The other half of a crossing: not a paper in the cab, but whether there are any days
            left to go. Counted on the phone from the days he typed, and honest about the rules
            it cannot see. */}
        <SchengenCounter />
      </div>
    </div>
  );
}