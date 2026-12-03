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
        Seven things small enough to do today. The first five came from one list, written in the north — a wardrobe, a fridge, a bus. The sixth is the record’s own and works anywhere: teach one person one true thing. The seventh is already in your pocket. Open any of them for the first move, and if you have done it, put it on the record so someone else can copy you.
      </p>
      <p className="mb-5">
        <Link to="/play" className="font-mono text-[11px] uppercase tracking-[0.16em] text-record-mark underline-offset-4 hover:underline">
          Play the three doors →
        </Link>
      </p>
      {/* ── SEVEN PLATES, NOT SEVEN ROWS ────────────────────────────────────────
          Brian, 3 December: "why smallest gestures feel disconnected and old to me?" The
          marks had been drawn and the voice had been fixed, and the band still read as a
          list of settings, because a stack of identical rows is exactly what a settings
          screen is. Seven small things a person can do are not a menu: they are seven
          plates, so they stand beside one another on a wide screen and one at a time on a
          phone, each with its drawing at the size a drawing deserves. */}
      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
        {doors.map((gesture, index) => <SmallGestureStep key={gesture.slug} gesture={gesture} index={index} onAdd={onAdd} />)}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-record-muted">
        The first five are from Janine Selendy’s own list. The gesture where you live is the one we want next — add it and it stands beside hers.
      </p>
      <GestureRationale />
    </section>
  );
}