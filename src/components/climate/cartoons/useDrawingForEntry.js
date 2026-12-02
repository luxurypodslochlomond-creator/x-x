import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';

// ── THE DRAWING MADE ABOUT AN ENTRY ────────────────────────────────────────────
// Brian, 2 December: "if we have no image we can use the coolasfuck cartoons instead."
//
// Right about the room, and half right about the rule. A drawing belongs on an entry only
// where somebody drew ABOUT that entry — the join the keeper already makes on the wall. A
// cartoon dropped over a crisis it was never drawn about would dress one hand's work as
// evidence of something else, which is the one thing this record will not do. Where the join
// exists, the drawing is the best picture an entry can have: it was made for it, by a named
// hand, and it says in one frame what the entry can only say in a paragraph.
//
// One request for the whole page, not one per card: a page of thirty entries would otherwise
// ask thirty times for the same thirty-two drawings. The answer is kept and shared, so the
// wall is read once and every card that needs it reads from that one answer.
let pending = null;

const loadDrawingsByEntry = () => {
  if (!pending) {
    pending = base44.entities.ClimateCartoon
      .filter({ status: 'published' }, { limit: 200 })
      .then((page) => {
        const byEntry = {};
        (page.items || []).forEach((drawing) => {
          const entryId = String(drawing.crisis_id || '').trim();
          if (entryId && drawing.image_url && !byEntry[entryId]) byEntry[entryId] = drawing;
        });
        return byEntry;
      })
      // A drawing that cannot be read is not a fault a reader should ever meet: the entry
      // simply keeps the picture it already had.
      .catch(() => ({}));
  }
  return pending;
};

export default function useDrawingForEntry(entryId) {
  const [drawing, setDrawing] = useState(null);

  useEffect(() => {
    if (!entryId) return undefined;
    let live = true;
    loadDrawingsByEntry().then((byEntry) => {
      if (live) setDrawing(byEntry[entryId] || null);
    });
    return () => { live = false; };
  }, [entryId]);

  return drawing;
}