import React from 'react';
import { KindMark as RecordKindMark } from '@/components/climate/RoomMarks';

// ── A CHILD'S DOOR AND A READER'S ROOM, DRAWN BY THE SAME HAND ─────────────────
// The game had its own three drawings — a cracked disc, a shoot, an arrow — because a
// five-year-old cannot read "Problem" yet and each door needed one chunky mark. The marks
// were right to be chunky. They were wrong to be a third set: the same three ideas the
// record draws as a broken mass, a mended one and a riser were being drawn again here, and
// a child who walked from the game into the record met the same words under new pictures.
//
// The record's own marks are solid masses with one part in its red, drawn to survive
// nineteen pixels on a phone — which is exactly what a door in a game needs. So the game
// draws them now: problem is the broken mass, fix is the mended one, and an action is the
// ground stepped up. One hand, from the first door to the last room.
export default function KindMark({ kind, className = '' }) {
  return <RecordKindMark kind={kind} className={className} />;
}