import React from 'react';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';

// ── THE YELLOW LINE AT THE TOP OF THE RECORD ────────────────────────────────────
// First cut was set in the reading voice at eleven pixels, italic, next to a red x = x:
// three voices in one thin strip. Second cut fixed the voice — mono, uppercase, tracked,
// the way the foot's yellow chip and every card the record hands out already set this
// line — and then left x = x in the corner, which pushed the sentence into a ragged two
// lines to make room for something the foot already says at seventy pixels.
//
// So x = x comes out of the box. It is not lost: it is the first thing in the foot, and
// it has its own page. What is left is one sentence, broken where a reader would break it
// by hand — "the time" on one line, "the record of the time" on the next — and the tongue,
// which used to sit opposite the record's name and now sits here, because the name has gone
// from the top of the page and the tongue is the one control that must never be buried.
//
// ── AND THE SENTENCE IS CENTRED ON THE GLASS, NOT ON WHAT IS LEFT OF IT ─────────
// Brian, 19 November: "this is the record of the time at very top not centred with x = x
// below, because of the tongue top right." The tongue was standing in the flow of the
// strip, so the sentence was given the width that was left over and centred inside that —
// which put it a tongue's width to the left of the middle of the band, above an x = x that
// was dead centre. Nothing was the wrong size; the line was measuring the wrong box.
//
// ── TWO MARKS FLANKING IT, BECAUSE THE ROW BELOW CANNOT HOLD SIX ───────────────
// Brian, 19 November, on a phone: "not refined coolasfuck header any more… and the tongue
// too, right, can't see it now bro." He was looking at a masthead that had grown to two
// rows of three doors with the tongue lying over the end of the sentence. Two faults, one
// cause: too many marks in too little glass, and a control drawn on top of a sentence
// instead of beside it.
//
// So the band carries the tongue at its right edge, with an empty cell of exactly the same
// width at its left, and the sentence is centred on the glass between them rather than on
// whatever the tongue left over. Every way through the record is in the one row below the
// band — six doors and Explore, x = x fourth of seven — so the band has nothing to do but
// say the sentence and hold the one control that changes the record's voice.
export default function RecordTimeBar({ onOpenContents, contentsOpen }) {
  return (
    <div className="rec-time-bar relative bg-cartoon-sun text-record-ink">
      <div className="flex items-center gap-1 px-4 py-[3px] lg:px-10 lg:py-1">
        {/* ── THE INDEX WENT BACK TO THE DOORS ─────────────────────────────────────
            It stood here for an afternoon as three rules of ink, because six doors in one
            row of a phone gave each fifty-six pixels. Brian, 19 November: "much better but
            lost explore." He was right — a door taken off the row and drawn as a glyph is a
            door the reader has to be told about. Explore is back on the row, so the band
            keeps a mark at each edge and neither of them is a control: the tongue on the
            right, and this empty cell of exactly the same width on the left, which is what
            holds the sentence in the middle of the glass instead of a tongue's width left
            of it. */}
        <span aria-hidden="true" className="rec-time-bar-flank hidden w-11 shrink-0 sm:block lg:hidden" />

        {/* ── THE SENTENCE IS SET, NOT JUST WRAPPED ────────────────────────────────
            Brian, 17 November: "centre the or justify whatever balance the sentence in
            the yellow bar." The forced break came out and the wrapping is balanced now, so
            the two lines a phone gets are of a length with each other instead of one long
            line and one short one beside a tongue. Centred, because a sentence that is a
            title for the whole record sits in the middle of its own band. */}
        <p
          className="record-header-type min-w-0 flex-1 text-center text-[9px] uppercase leading-[1.5] lg:text-[10px]"
          style={{ textWrap: 'balance' }}
        >
          This is the time. And this is the record of the time.
        </p>

        {/* The tongue, held at the right edge of the band so it costs the sentence
            nothing. It is the way through the record that changes its voice, and the only
            reader-facing control up here, so it stays where a hand goes looking for it.
            ── AND ON A PHONE IT IS BACK IN THE BAND, BECAUSE THE ROW BELOW IS NOW ONE ──
            Brian, 10 December: the whole way through the record on one line, x = x in the
            middle. The tongue's own row went with that decision, so the tongue comes back
            up here — where it started — but not as the seventeen-pixel smudge he called
            boring on 8 December. It keeps its name now, at the size the doors' own captions
            are set, and the cell opposite it is exactly the same width, so the sentence
            stays in the middle of the glass rather than a tongue's width left of it. */}
        <div className="rec-time-bar-tongue flex shrink-0 items-center justify-center lg:absolute lg:right-10 lg:top-1/2 lg:-translate-y-1/2">
          <RecordTongueDoor size={17} inline />
        </div>
      </div>
    </div>
  );
}