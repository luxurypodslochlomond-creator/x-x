import React from 'react';
import RoadrunnerLettering from './RoadrunnerLettering';

// ── THE SIGN, LIT ────────────────────────────────────────────────────────────
// The name is a drawing now, not type — see RoadrunnerLettering for why: a system font
// with a glow behind it is a caption, and it changed shape on every device. This keeps
// the old call signature so nothing that places the mark has to change, and `size` still
// means the height of the letters in pixels.
export default function RoadrunnerWordmark({ size = 14, style }) {
  return <RoadrunnerLettering height={size} style={style} />;
}