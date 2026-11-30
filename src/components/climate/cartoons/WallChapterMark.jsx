import React from 'react';
import { MarkWall, MarkStudio, MarkRoll, MarkRecord } from '@/components/climate/RecordFootMarks';

export default function WallChapterMark({ kind, size = 34 }) {
  if (kind === 'goals') return <span className="wall-seventeen" aria-hidden="true">17<span>UN</span></span>;
  // The door that leaves the wall for the record's own rooms wears the record's mark,
  // so it does not read as one more section of the wall.
  if (kind === 'record') return <MarkRecord size={size} />;
  const Symbol = kind === 'send' ? MarkStudio : kind === 'about' ? MarkRoll : MarkWall;
  return <Symbol size={size} />;
}