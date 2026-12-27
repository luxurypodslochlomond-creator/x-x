import { GOALS } from '@/components/climate/cartoons/cartoonGoals';
import { goalColour } from '@/components/climate/cartoons/goalColours';

// ── WHAT A DRAWING WAS READ AGAINST, CARRIED BACK TO THE ENTRY ────────────────
// Brian, 27 December: "goals colour right and connected coolasfuck". The record already
// reads every drawing against the seventeen goals, in the goal's own words, with the
// record's reason printed under each placement — that is what cartoonGoals.js holds, and
// every one of the reasons there is argued from the drawing itself rather than from the
// goal's importance.
//
// What was missing was the other direction. An entry never said which goals the drawings
// about it had been read against, so a reader could meet Goal 7 in the room of cartoons and
// never learn that the Uruguayan entry carries four drawings read onto it — or meet the
// entry and never learn that anybody had read it against a goal at all.
//
// This file invents nothing. It takes the readings the record has already published, the
// goal and the reason written for that placement, and hands them to the entry whose drawing
// earned them. A drawing the record has not read onto any goal contributes nothing here,
// which is the honest answer rather than a guess dressed up in a colour.
const READINGS_BY_TITLE = (() => {
  const map = new Map();
  GOALS.forEach((goal) => goal.drawings.forEach(({ title, why }) => {
    const list = map.get(title) || [];
    list.push({ n: goal.n, name: goal.name, why });
    map.set(title, list);
  }));
  return map;
})();

// One row per goal, in goal order, whichever drawing earned it first. The drawing's own
// title travels with the reading so a reader can see which picture the reason belongs to.
export default function readingsForDrawings(drawings = []) {
  const found = new Map();
  drawings.forEach((drawing) => {
    const title = (drawing.title || '').trim();
    if (!title) return;
    (READINGS_BY_TITLE.get(title) || []).forEach((reading) => {
      if (found.has(reading.n)) return;
      found.set(reading.n, {
        ...reading,
        colour: goalColour(reading.n),
        drawingTitle: title,
      });
    });
  });
  return [...found.values()].sort((a, b) => a.n - b.n);
}