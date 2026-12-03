import React from 'react';
import { KindMark } from '@/components/climate/RoomMarks';

// ── THE WIRE'S FILTER DRAWS THE RECORD'S MARKS ─────────────────────────────────
// This used to be a warning triangle, a flag and a sprout taken from a general icon set:
// three borrowed pictures standing on the same three ideas the record already draws itself.
// Beside the record's own marks they read as a different hand, which is what Brian saw on
// 3 December when he asked why the marks change across crises.
//
// It draws the record's marks now — the same broken mass, the same mended one, the same
// riser — so the filter and the entries it filters are drawn by one hand.
export default function NewsKindIcon({ kind, size = 24 }) {
  return <KindMark kind={kind} size={size} />;
}