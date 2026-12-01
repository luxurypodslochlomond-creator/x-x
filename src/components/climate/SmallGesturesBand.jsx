import React from 'react';
import { Link } from 'react-router-dom';
import RecordSectionHeading from '@/components/climate/RecordSectionHeading';
import useGestureDoors from '@/components/climate/useGestureDoors';
import SmallGestureStep from '@/components/climate/SmallGestureStep';
import GestureRationale from '@/components/climate/GestureRationale';

// onAdd is the record's own form, opened with the gesture already named. Janine, 1 December:
// "ask your children to add solutions, if they can: recycling, swapping sweaters, reducing
// plastics." The five steps were already here; what was missing was a way from a step to the
// record, so a thing somebody actually did had nowhere to go. Each step carries that door now.
export default function SmallGesturesBand({ onAdd }) {
  const doors = useGestureDoors();
  return (
    <section id="small-gestures" className="record-small-gestures px-4 pb-7 pt-9 lg:px-10 lg:pt-12">
      <RecordSectionHeading title="The smallest gestures" />
      <p className="mb-5 max-w-[46ch] text-base leading-relaxed text-record-muted">
        Five things small enough to do today. Open one for the first move. If you have done it, put it on the record so someone else can copy you.
      </p>
      <p className="mb-5">
        <Link to="/play" className="font-mono text-[11px] uppercase tracking-[0.16em] text-record-mark underline-offset-4 hover:underline">
          Play the three doors →
        </Link>
      </p>
      <div className="border-t border-record-ink/20">
        {doors.map((gesture, index) => <SmallGestureStep key={gesture.slug} gesture={gesture} index={index} onAdd={onAdd} />)}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-record-muted">
        From Janine Selendy’s own list.
      </p>
      <GestureRationale />
    </section>
  );
}