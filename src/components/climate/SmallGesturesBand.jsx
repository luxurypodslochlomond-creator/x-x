import React from 'react';
import RecordSectionHeading from '@/components/climate/RecordSectionHeading';
import useGestureDoors from '@/components/climate/useGestureDoors';
import SmallGestureStep from '@/components/climate/SmallGestureStep';
import GestureRail from '@/components/climate/GestureRail';
import GestureRationale from '@/components/climate/GestureRationale';
import '@/components/climate/band-thread.css';

// onAdd is the record's own form, opened with the gesture already named. Janine, 1 December:
// "ask your children to add solutions, if they can: recycling, swapping sweaters, reducing
// plastics." The steps were already here; what was missing was a way from a step to the
// record, so a thing somebody actually did had nowhere to go. Each plate carries that door now.
//
// ── A CAPTION ABOVE THE EXHIBIT IS NOT THE EXHIBIT ─────────────────────────────
// Brian, 3 December, again: "small gestures and definitions still dont feel coolafuck for
// right reasons bro and us why bro?" The answer is one sentence and it is the same answer for
// both bands: they were written *about* the record instead of being part of it.
//
// Here it was a paragraph standing above the seven plates, explaining where the gestures came
// from — a wardrobe, a fridge, a bus — before the reader had seen one of them. Provenance is
// the record's strongest habit and it was being spent as an introduction. It is a credit now,
// set at the foot where a credit belongs, and the band opens with the one thing that is
// actually cool about these: nothing here costs anything, nothing is ranked, nothing is sold.
// The plates themselves are open on the page (see SmallGestureStep) and the first one runs the
// full width, because seven identical boxes are a feature grid and a lead plate is a page.
export default function SmallGesturesBand({ onAdd }) {
  const doors = useGestureDoors();
  return (
    <section id="small-gestures" className="record-small-gestures px-4 pb-7 pt-9 lg:px-10 lg:pt-12">
      {/* ── THE NAME WAS THE LAST TWEE THING IN THE BAND ──────────────────────────
          Brian, 10 December: "small gestures must be better name". He is right, and the
          old name was doing the damage the body copy had just been fixed to undo: "The
          smallest gestures" announces smallness as the point, which reads as a pat on the
          head — the exact flattery he called twee. The band's own sentence already says
          what these are: the floor, not the ceiling. So the name says it in the record's
          voice instead of the leaflet's. Where everyone starts. Not small. First. */}
      <RecordSectionHeading title="Where everyone starts" />
      <GestureRail />
      {/* ── NOT THE WHOLE OF IT ────────────────────────────────────────────────────
          Brian, 10 December: "the small gestures feel too twee to me bro, since like don't
          have any jumpers, know what I mean — feels like we're holding back and not
          coolasfuck activist for the right reasons."
          He is right, and the twee was in one sentence. The band opened by claiming these
          seven were "the whole of it", which is the opposite of true and is exactly the
          holding-back he felt: nobody stopped a coal mine by mending a jumper, and a record
          that implies otherwise is flattering the reader instead of telling them anything.
          The gestures stay, unchanged. What changed is that the band now says out loud what
          they are: the floor. The work is above — what is breaking, what works, what you can
          turn up to. */}
      <p className="mb-5 max-w-[46ch] text-base leading-relaxed text-record-muted">
        Seven things you could do before lunch, and not one of them is the answer. Mending a
        jumper has never stopped a coal mine. This is the floor of the record, not the ceiling:
        what is breaking, what already works, and what you can turn up to is above.
      </p>
      {/* ── ONE FILAMENT, SEVEN THINGS GROWING OFF IT ──────────────────────────────
          Brian, 3 December, third time of asking: "connected like mycelium bro?" The
          cells are not separate any more — each plate's own hairline reaches into the
          gap beside it, so the row is one unbroken thread and the drawings hang from
          it. See band-thread.css; no plate changed. */}
      <div className="band-thread grid gap-x-8 gap-y-7 md:grid-cols-2 xl:grid-cols-3">
        {doors.map((gesture, index) => <SmallGestureStep key={gesture.slug} gesture={gesture} index={index} onAdd={onAdd} />)}
      </div>
      <p className="mt-4 max-w-[78ch] text-xs leading-relaxed text-record-muted">
        The first five are from Janine Selendy’s own list, written in the north — a wardrobe, a
        fridge, a bus. The sixth is already in your pocket; the seventh is the record’s own and
        works anywhere there is somebody to tell. The gesture where you live is the one we want
        next: add it and it stands beside hers.
      </p>
      <GestureRationale />
    </section>
  );
}