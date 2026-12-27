import React from 'react';
import { Link } from 'react-router-dom';
import useRecordEntryMedia from '@/components/climate/useRecordEntryMedia';
import SubjectMark from '@/components/climate/SubjectMark';
import RecordKindStamp from '@/components/climate/RecordKindStamp';
import recordKindOf from '@/components/climate/recordKinds';
import { KindMark } from '@/components/climate/RoomMarks';
import stampFor from '@/components/climate/kindStamp';
import { verificationOf, VERIFICATION } from '@/components/climate/verification';
import RecordDrawnPlate from '@/components/climate/RecordDrawnPlate';
import { useDrawingsForEntry } from '@/components/climate/cartoons/useDrawingForEntry';

export default function SolutionCard({ item, lead = false }) {
  const isSolution = item.entry_type === 'solution';
  // The card names the entry's own kind, translated from its stored id — see the note in
  // RecordEntryKind: this used to answer "solution, or else crisis", which stamped an action
  // as a crisis in red.
  const kind = recordKindOf(item.entry_type);
  // ── HOW WELL IT IS KNOWN, SAID ON THE CARD ───────────────────────────────────
  // Brian, 3 December: "why solutions single source or any source not have right coolasfuck
  // mark symbol and intelligence beyond myself?" The record already held the answer — the
  // three levels in verification.js, and the second origin's own name — and only the entry's
  // own page ever printed it. A card that shows a claim without showing what holds it up is
  // asking to be believed, which is the one thing this record never asks. So the card says
  // it in the record's own words, and the mark says it in the record's own hand: a mend made
  // by two hands is drawn as two stitches, and only where a second origin is actually named.
  const known = verificationOf(item);
  // Compared against the level itself, never against the label's own text: the words a
  // reader sees are allowed to change (Brian, 3 December: plain words, not courtroom
  // jargon), and a test on the printed string would have gone quietly wrong the day they did.
  const secondSays = known === VERIFICATION.corroborated;
  const secondOrigin = String(item.corroborating_source || '').trim();
  // The handset answers the same question as the desk and as the entry's own page, so a
  // reader who reads on a phone and then on a laptop is not shown two different records.
  // A stand-in is always named in the credit under it. See RecordEntryRow for the whole note.
  // ── A DRAWING IS THE BEST PICTURE A SOLUTION CAN HAVE ─────────────────────────
  // Brian, 27 December: "be great to see same for solutions." He was right, and the fault
  // was here: this card only ever looked for a photograph, so a solution a hand had drawn
  // about showed a drawn plate on the record below while the very same solution opened onto
  // its drawing one tap later. The card now reads the same join the entry page reads, and
  // the drawing carries the hand's name in the credit, so a reader knows whose picture it is.
  const image = useRecordEntryMedia(item);
  // ── HOW MANY HANDS ANSWERED THIS ONE ─────────────────────────────────────────
  // Brian, 3 December: "if we have more than one image that represents an entry we could
  // show more than one." The entry's own page prints every drawing made about it, one to a
  // column, each opening its own page. A card in a row cannot hold a gallery — it is one
  // tap target — so it says the count instead, and the count is the thing worth knowing on
  // a card: one entry answered by four hands is a different entry from one answered by none.
  // It is the same shared read the picture above uses, so a page of cards asks for the
  // drawings once.
  const drawings = useDrawingsForEntry(item.id);
  // ── THE CARD WEARS ITS ROOM'S PIGMENT ─────────────────────────────────────────
  // A solution card used to carry the yellow rule and the yellow badge, which is the
  // GROUPS' colour — so on one page a solution and a gathering looked like the same
  // thing, and neither matched the green plate the room is opened by. Four rooms, four
  // pigments, and now the card, the badge and the section heading all agree: solutions
  // botanical green, crises signal red. Nothing added, one colour put back where it
  // belongs.
  const borderTone = isSolution ? 'border-t-record-botanical' : 'border-t-record-red';
  const titleSize = lead ? 'lg:text-[23px]' : 'lg:text-lg';
  return (
    <Link
      to={`/ClimateDetail/${item.entry_type}/${item.id}`}
      data-has-image={Boolean(image.src)}
      className="record-entry-plate record-media-mount relative flex h-full w-full min-w-0 flex-col bg-record-paper text-left text-record-ink"
    >
      {image.src ? <span className="record-entry-image relative block aspect-[4/3] w-full shrink-0 overflow-hidden bg-record-bone">
        {/* The picture stays, and so does its credit: a picture with its source on it is the
            honest thing, and taking them away left the record blank (Brian, 18 November). */}
        {/* Whole, never cropped: the picture keeps its own proportions and the bone takes
            the room that is left. Same rule as every other picture on the record. */}
        <img src={image.src} alt="" loading={lead ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 h-full w-full object-contain" onError={image.onError} />
        {/* ── A PHOTOGRAPH GETS A SCRIM; A DRAWING DOES NOT ─────────────────────────
            The dark band under a picture is there because a photograph's own credit is
            unreadable on it. A drawing has no such problem, and laying a dark band across a
            hand's work to print a name on it is how a drawing ends up looking like stock
            imagery. So the band is for photographs only, and the hand is named underneath,
            in the record's own type, where nothing is covered. */}
        {image.credit && image.mediaType !== 'drawing' && (
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-record-ink via-record-ink/70 to-transparent px-2 pb-1.5 pt-7 font-mono text-[9px] uppercase leading-[1.4] tracking-[0.12em] text-record-paper/90">
            {image.credit}
          </span>
        )}
      </span> : (
        /* ── AND WHEN THE RECORD HAS NO PICTURE, IT DRAWS ONE ────────────────────
           Brian, 3 December: "noticed some images are blank." They were blank because this
           card printed nothing at all in that place when the entry had no photograph and no
           hand had drawn about it yet — the same fault the home mosaic had. The record's own
           plate stands here now: the subject, the place, and how well the claim is held up.
           A picture the record can stand behind, which is more than a hole in the page. */
        <span className="record-entry-image relative block w-full shrink-0 overflow-hidden bg-record-bone">
          <RecordDrawnPlate entry={item} ratio="4 / 3" />
        </span>
      )}
      <div className={['record-entry-copy w-full flex-1 border-t-4 bg-record-paper p-4', borderTone].join(' ')}>
        {/* ── THE SUBJECT'S OWN DRAWING, ON THE CARD ────────────────────────────────
            Brian, 19 November: "love icons coolasfuck coming through to relevant bits of
            pages." The card already said which room it was in; it now says what the entry
            is about, in the record's printed hand rather than a borrowed glyph — so a
            reader scanning the pictures can see two entries on the same subject before
            reading a word. */}
        <div className="mb-3 flex items-center gap-2">
          {/* The kind, drawn, before it is named: the same four marks every other room uses. */}
          <span className={stampFor(kind).tone}>
            <KindMark kind={kind} size={18} second={secondSays} className="shrink-0" />
          </span>
          <RecordKindStamp kind={kind} />
          {item.category && <SubjectMark subject={item.category} size={18} className="shrink-0" />}
        </div>
        <h3 className={['record-header-type text-[15px] uppercase leading-[1.4] sm:text-lg', titleSize].join(' ')}>
          {item.title}
        </h3>
        <span className="mt-2 block font-mono text-[9px] uppercase leading-[1.5] tracking-[0.14em] text-record-muted">
          {known.label}
          {secondSays && secondOrigin ? ` · ${secondOrigin}` : ''}
        </span>
        {/* The count of hands, where more than one answered: the entry's own page prints
            every drawing, one to a column, each opening its own page. */}
        {drawings.length > 1 && (
          <span className="mt-1 block font-mono text-[9px] uppercase leading-[1.5] tracking-[0.14em] text-record-red">
            {drawings.length} drawings about this entry
          </span>
        )}
        {/* Whose picture this is, said under it rather than printed over it. */}
        {image.mediaType === 'drawing' && image.drawnBy && (
          <span className="mt-1 block font-mono text-[9px] uppercase leading-[1.5] tracking-[0.14em] text-record-muted">
            Drawn about this by {image.drawnBy}
          </span>
        )}
      </div>
      {image.src && image.credit && <span className="record-entry-credit hidden">{image.credit}</span>}
    </Link>
  );
}