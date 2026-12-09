import React from 'react';
import XEqualsXDoors from '@/components/climate/XEqualsXDoors';
import { MarkRoll, MarkMethod, MarkDoors, MarkSignal } from '@/components/climate/RecordFootMarks';


export default function XEqualsXCollective() {
  return (
    <section id="collective" className="covenant-collective" aria-labelledby="collective-heading">
      <div className="covenant-collective-inner">
        <div className="covenant-collective-position">
          <p className="covenant-kicker">Technology in defence of life</p>
          <h2 id="collective-heading">The planet<br />is not content.</h2>
        </div>
        <div className="covenant-collective-argument">
          <p>A burning forest is not an engagement opportunity. A community is not an audience to be sold. Evidence should not have to win an attention auction to be found.</p>
          <p>So no advertising, no paid placement, no ranking by what keeps you scrolling. Crises, solutions and actions, filed by subject. Sources to follow. Credits that stay with the work. Corrections to read.</p>
          <p className="covenant-collective-call"><strong>Not a louder feed. A stronger public record.</strong> For communities, researchers, artists and organisers to find one another’s work and put it to use.</p>
          <XEqualsXDoors
            label="Doors out of this page"
            doors={[
              { name: 'Find the people', detail: 'Groups already doing the work', to: '/TogetherChangeClimate#record-room-groups', Mark: MarkRoll },
              // ── AND THE REPORTING ────────────────────────────────────────────────
              // Brian, 9 December: "you sure commons page and the wires and x=x all connected."
              // They were not, in either direction: the record's front page had no door to the
              // wire, and this page — the one that says why the record exists — had no door to
              // it either. A principle with no reporting behind it is an opinion, so the wire
              // stands here as its own door, in the same ink as the other three.
              { name: 'Follow the wire', detail: 'What changed, and who says so', to: '/ClimateWire', Mark: MarkSignal },

              { name: 'Inspect the method', detail: 'How a claim gets on the record', to: '/ClimateMethod', Mark: MarkMethod },
              { name: 'Start a group', detail: 'Put your own work on it', to: '/TogetherChangeClimate?submit=1&type=group', Mark: MarkDoors },
            ]}
          />
        </div>
      </div>
    </section>
  );
}