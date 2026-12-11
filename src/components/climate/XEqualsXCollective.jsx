import React from 'react';
import XEqualsXDoors from '@/components/climate/XEqualsXDoors';
import { MarkSignal, MarkSignature } from '@/components/climate/RecordFootMarks';
import { RoomMarkGroups } from '@/components/climate/RoomMarks';


export default function XEqualsXCollective() {
  return (
    <section id="collective" className="covenant-collective" aria-labelledby="collective-heading">
      <div className="covenant-collective-inner">
        <div className="covenant-collective-position">
          <h2 id="collective-heading">Connected by the work.</h2>
        </div>
        <div className="covenant-collective-argument">
          <p>A drawing can answer an entry. A Wire report can follow that same entry. A group connects through the subject it chooses. These are links you can follow, not a claim that one thing proves another.</p>
          <p className="covenant-collective-call"><strong>Care is something we do.</strong> Keep the credit. Show the source. Help someone act. No advertising or paid placement.</p>
          <XEqualsXDoors
            label="Doors out of this page"
            doors={[
              { name: 'Find the people', detail: 'Groups already doing the work', to: '/TogetherChangeClimate?room=all#record-room-groups', Mark: RoomMarkGroups },
              // ── AND THE REPORTING ────────────────────────────────────────────────
              // Brian, 9 December: "you sure commons page and the wires and x=x all connected."
              // They were not, in either direction: the record's front page had no door to the
              // wire, and this page — the one that says why the record exists — had no door to
              // it either. A principle with no reporting behind it is an opinion, so the wire
              // stands here as its own door, in the same ink as the other three.
              { name: 'Follow the wire', detail: 'What changed, and who says so', to: '/ClimateWire', Mark: MarkSignal },

              // The method had a door here and another at the foot of the page, both to the
              // same room. Two doors to one room is not twice the way through; it is one
              // door drawn twice. It stays at the foot, where "how the record works" is the
              // question a reader actually has by then.
              { name: 'Start a group', detail: 'Put your name to it', to: '/TogetherChangeClimate?submit=1&type=group', Mark: MarkSignature },
            ]}
          />
        </div>
      </div>
    </section>
  );
}