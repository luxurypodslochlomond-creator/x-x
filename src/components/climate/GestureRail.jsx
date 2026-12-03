import React from 'react';
import { GESTURE_STEPS } from '@/components/climate/smallGestures';
import GestureMark from '@/components/climate/GestureMark';

// ── THE SEVEN, AS A RAIL YOU CAN PUT A THUMB ON ─────────────────────────────────
// Brian, 3 December: "small gestures please dont make them feel like old technology…
// visually coolasfuck and all connected."
//
// The plates below are open on purpose — the whole first move is on the face of them, so
// nobody has to press anything to read what the record is asking. But seven open plates in
// a grid is still a list you read from the top, and a list is the shape of a settings
// screen however good the words are.
//
// So the band now opens with the seven drawings themselves, in a row, at the size a thumb
// can hit: every gesture is a mark before it is a sentence. Pressing one takes you to its
// plate, so the row works as an index you can see rather than a caption you have to read.
//
// One row, one gesture of the hand — the way the record already carries its subjects on the
// Wire. No second grid, no numbered inventory.
export default function GestureRail() {
  const go = (slug) => {
    const plate = document.getElementById(`gesture-${slug}`);
    if (plate) plate.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav aria-label="The seven gestures" className="mb-5">
      <ul className="flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {GESTURE_STEPS.map((gesture) => (
          <li key={gesture.slug} className="shrink-0">
            <button
              type="button"
              onClick={() => go(gesture.slug)}
              className="flex w-[92px] flex-col items-start gap-2 border border-record-ink/25 border-t-[3px] border-t-record-mark bg-record-paper p-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-record-mark active:bg-record-ink/5"
            >
              <span aria-hidden="true"><GestureMark slug={gesture.slug} size={36} /></span>
              <span className="font-mono text-[10px] font-bold uppercase leading-tight tracking-[0.06em] text-record-ink">
                {gesture.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}