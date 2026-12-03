import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

// ── THE DRAWINGS MADE ABOUT AN ENTRY ───────────────────────────────────────────
// Brian, 2 December: "if we have no image we can use the coolasfuck cartoons instead."
//
// Right about the room, and half right about the rule. A drawing belongs on an entry only
// where somebody drew ABOUT that entry — the join the keeper already makes on the wall. A
// cartoon dropped over a crisis it was never drawn about would dress one hand's work as
// evidence of something else, which is the one thing this record will not do. Where the join
// exists, the drawing is the best picture an entry can have: it was made for it, by a named
// hand, and it says in one frame what the entry can only say in a paragraph.
//
// Brian, 3 December: "there will be many cartoons connected to the crisis." He is right, and
// the first version of this hook could not say so — it kept one drawing per entry and threw
// the rest away, so a crisis that thirty hands had answered looked like a crisis one hand had
// answered. Every drawing is kept now, in the order the wall holds them, and the wire says
// when it is showing one of several. What the entry page shows is still the first, which is
// why the default export below still answers with a single drawing and nothing else changed.
//
// One request for the whole page, not one per card: a page of thirty entries would otherwise
// ask thirty times for the same drawings. The answer is kept and shared, so the wall is read
// once and every card that needs it reads from that one answer.
let pending = null;

const loadDrawingsByEntry = () => {
  if (!pending) {
    pending = base44.entities.ClimateCartoon
      .filter({ status: 'published' }, { sort: '-created_date', limit: 200 })
      .then((page) => {
        const byEntry = {};
        (page.items || []).forEach((drawing) => {
          const entryId = String(drawing.crisis_id || '').trim();
          if (!entryId || !drawing.image_url) return;
          if (!byEntry[entryId]) byEntry[entryId] = [];
          byEntry[entryId].push(drawing);
        });
        return byEntry;
      })
      // A drawing that cannot be read is not a fault a reader should ever meet: the entry
      // simply keeps the picture it already had.
      .catch(() => ({}));
  }
  return pending;
};

const EMPTY = [];

// Every drawing made about one entry, oldest join last. Never a guess: the join is the
// keeper's, and an entry nobody drew about answers with an empty list.
export function useDrawingsForEntry(entryId) {
  const [drawings, setDrawings] = useState(EMPTY);

  useEffect(() => {
    if (!entryId) { setDrawings(EMPTY); return undefined; }
    let live = true;
    loadDrawingsByEntry().then((byEntry) => {
      if (live) setDrawings(byEntry[entryId] || EMPTY);
    });
    return () => { live = false; };
  }, [entryId]);

  return drawings;
}

// The one picture an entry page shows: the first drawing made about it, or nothing.
export default function useDrawingForEntry(entryId) {
  const drawings = useDrawingsForEntry(entryId);
  return drawings[0] || null;
}