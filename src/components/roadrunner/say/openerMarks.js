// ── ONE CUT MARK PER DOOR ─────────────────────────────────────────────────────
// Brian, 31 December: "no custom coolasfuck icons to tap". The conversation's ten openers were
// ten lines of text in a grid — a menu, when the book already owns a set of marks cut for
// exactly these things. This is the join: a key from roadrunnerIntel.js and the mark that door
// wears. Kept in its own file so the conversation stays about the conversation.
//
// The words stay under every mark. A glyph on its own is a guess, and a man at a barrier has no
// time to guess; a mark with its own words under it is a door he can hit without reading twice.
import {
  ClipMark,
  ClockMark,
  CrackMark,
  CrossingMark,
  GateMark,
  NoticeMark,
  PaperMark,
  PassportMark,
  PercentMark,
  TunnelMark,
  UnitMark,
  WayMark,
  WeightMark,
} from '@/components/roadrunner/RoadrunnerMarks';

// ── EVERY DOOR WEARS A MARK THAT SAYS ITS OWN WORD ───────────────────────────
// Checked door by door against the words under it on 31 December. The ten tiles are OPENERS in
// roadrunnerIntel.js, and three of them failed the test:
//
//   · "coming back into the UK" and "the run out through Europe" were the SAME DRAWING. Both
//     roads were one path exported twice, so two tiles side by side on one screen showed one
//     picture. That is the "seen it before" feeling Brian kept naming, and he was right — it was
//     a duplicate in the code, not a mood. Europe is the ferry now and the road belongs to home.
//   · "the tunnel" wore a flatbed trailer, which says nothing whatever about a tunnel.
//   · "USA entry" wore the tachograph disc, which ends a man's day and has never taken anybody
//     through a border. It is a passport now.
//
// The three keys below that are not tiles — the rate, overweight, a fine — are reached by
// typing rather than tapping. They had no mark at all and would have fallen through to the
// barrier; they have their own now, because a borrowed mark is a wrong answer said confidently.
// Nothing falls back to the barrier any more: a key with no mark shows no mark.
export const OPENER_MARKS = {
  gate: GateMark,
  pod: PaperMark,
  rate: PercentMark,
  customs: ClipMark,
  hours: ClockMark,
  adr: CrackMark,
  tunnel: TunnelMark,
  usa: PassportMark,
  weigh: WeightMark,
  fine: NoticeMark,
  europe: CrossingMark,
  home: WayMark,
  wagon: UnitMark,
};