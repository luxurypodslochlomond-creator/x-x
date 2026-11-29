import React from 'react';
import RecordSectionHeading from '@/components/climate/RecordSectionHeading';
import useGestureDoors from '@/components/climate/useGestureDoors';
import SmallGestureStep from '@/components/climate/SmallGestureStep';
import GestureRationale from '@/components/climate/GestureRationale';

export default function SmallGesturesBand() {
  const doors = useGestureDoors();
  return (
    <section id="small-gestures" className="record-small-gestures px-4 pb-7 pt-9 lg:px-10 lg:pt-12">
      <RecordSectionHeading title="The smallest gestures" />
      <p className="mb-5 max-w-[65ch] text-base leading-relaxed text-record-muted">
        Small enough to start today. Open one for a first step and a practical guide.
      </p>
      <div className="border-t border-record-ink/20">
        {doors.map((gesture, index) => <SmallGestureStep key={gesture.slug} gesture={gesture} index={index} />)}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-record-muted">
        From Janine Selendy’s own list for the record. Choose what is possible for you.
      </p>
      <GestureRationale />
    </section>
  );
}