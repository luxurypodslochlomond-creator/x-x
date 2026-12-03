import React from 'react';
import SubjectMark from '@/components/climate/SubjectMark';
import { KindMark } from '@/components/climate/RoomMarks';
import recordKindOf from '@/components/climate/recordKinds';
import '@/components/climate/record-drawn-plate.css';

// ── WHEN THE RECORD HAS NO PICTURE OF ITS OWN, IT DRAWS ONE ─────────────────────
// Brian, 18 November: "on mobile images look fake bri, not sure why."
//
// He was right, and the reason was not the crop or the frame. It was that most entries had
// no photograph of their own and were being given a stock one: a generic ocean for a named
// coastal defence, a generic field for a named farm. The card then printed "Illustrative
// photograph" underneath, so the record was announcing the stand-in in small grey type —
// honest, and still a photograph pretending to be a place it had never been. A record that
// exists to refuse invention cannot open with a borrowed picture of somewhere else.
//
// So a stock photograph is never printed on an entry again. Where the record holds no
// photograph of the place itself, the entry is drawn instead, from what it does know: the
// subject's own mark, the place, how well the claim is known. Nothing is invented and
// nothing is borrowed — and the reader can tell at a glance which entries carry a real
// photograph and which carry the record's own drawing of the facts.
//
// ── AND IT IS PRINTED, NOT WHISPERED ───────────────────────────────────────────
// Brian, 3 December, on the room of crises: "why no images in places?" The plate was being
// drawn and nobody could see it: an eight-per-cent mark in the corner, a thirty-four-pixel
// kind, and the place set at ten pixels of mono. A reader met a pale rectangle and read a
// hole in the page. The plate is ruled, engraved and stamped now — see its stylesheet for
// what changed — because the record's own drawing of the facts is a picture it can stand
// behind, and it should not look like the absence of one.
const VERIFICATION = {
  single_source: 'Single source',
  corroborated: 'Corroborated',
  official_record: 'Official record',
};

// The plate's shape follows the frame it is standing in: a card in the record's mosaic holds
// its pictures at 16:10 and its lead at 4:3, so a drawn plate that always drew itself at 4:3
// stood taller than every photograph beside it and broke the row. The shape is given in, and
// 4:3 stays the default so the card that has always used it is unchanged.
export default function RecordDrawnPlate({ entry, ratio = '4 / 3' }) {
  const subject = entry?.category || 'other';
  const place = entry?.region_rough || entry?.country || '';
  const verification = VERIFICATION[entry?.verification] || 'Single source';
  const kind = recordKindOf(entry?.entry_type);

  return (
    <span className="record-drawn-plate" style={{ aspectRatio: ratio }}>
      {/* The subject, engraved as the plate's own ground: the card still looks like the
          thing it is about, without a second mark competing with the room's mark. */}
      <span className="record-drawn-plate-ground" aria-hidden="true">
        <SubjectMark subject={subject} size={220} className="record-drawn-plate-subject" />
      </span>
      <span className="record-drawn-plate-inner">
        <span className="record-drawn-plate-top">
          {/* ── THE ROOM'S OWN MARK, DRAWN BY THE ONE HAND THAT DRAWS IT ──────────
              Brian, 3 December: "why our marks change from image to image?" Because this
              plate carried the SUBJECT's mark and nothing else, so a crisis and a solution
              about the same subject — mangroves, say — were the same picture twice, and no
              reader could tell from the picture which room the entry stood in. The kind is
              drawn here by the same hand that draws it on the doors, the filters and the
              game, so a solution wears the mended mass on every card it appears on and a
              crisis wears the broken one. */}
          <KindMark kind={kind} size={40} />
          <span className="record-drawn-plate-verification">{verification}</span>
        </span>
        <span className="record-drawn-plate-foot">
          {place && <span className="record-drawn-plate-place">{place}</span>}
          <span className="record-drawn-plate-note">No photograph given · drawn from the entry</span>
        </span>
      </span>
    </span>
  );
}