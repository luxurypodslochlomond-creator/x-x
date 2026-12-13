import React from 'react';
import SubjectMark from '@/components/climate/SubjectMark';

// ── AN ENTRY WITH NO PHOTOGRAPH OF ITS OWN IS DRAWN, NOT DECORATED ─────────────
// Brian, 3 December, standing on the coral-bleaching entry: "why no cartoons or images,
// why our painting?" Both halves of that were the same fault. The entry had no photograph
// of its own, so the page fell through to the record's cover — the same painting of the
// whole earth that every other entry without a photograph was wearing. A reader who opened
// three entries saw one picture three times, and the one thing the record knows for certain
// about that entry, what it is about, was printed nowhere.
//
// So the entry is drawn from what the record actually holds: the subject's own mark, drawn
// enormous and pale as the plate's ground and again at reading size, the place, and how well
// the claim is known. Every entry therefore opens on a different picture, because every entry
// is about a different thing and stands in a different place. Nothing is invented, nothing is
// borrowed, and the line at the foot says plainly what the reader is looking at, so a drawing
// can never be mistaken for a photograph of the place.
//
// A drawing about an entry no longer replaces this plate. Janine, 3 December: pressing a
// solution brought up a cartoon, and a drawing is somebody's answer to an entry, never a
// photograph of it. So this plate is what an entry without a photograph wears, and the
// drawings made about it are printed beside the entry further down its own page.
const STANDING = {
  single_source: 'One voice',
  corroborated: 'Two voices agree',
  official_record: 'Official record',
};

export default function RecordEntryHeroPlate({ entry, isSolution }) {
  const subject = entry?.category || 'other';
  const subjectWord = (entry?.category || 'other').replaceAll('_', ' ');
  const place = [entry?.country, entry?.region_rough].filter(Boolean).join(' · ');
  const standing = STANDING[entry?.verification] || 'One voice';

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* The mark is drawn twice: enormous as the ground, so the plate has a picture in it
          rather than a blank band, and again at reading size so the mark is legible as one. */}
      {/* ── DRAWN DARK ENOUGH TO BE A PICTURE ──────────────────────────────────
          Brian, 13 December: "sometimes images gone... not visual coolasfuck". Nineteen of the
          record's published entries have no photograph, so most of the entries a reader opens
          open on this plate — and at eighteen per cent the mark was so faint that the plate
          read as a beige strip with a caption, which is the same thing as no picture at all.
          The mark is drawn properly now: solid ink at nearly half strength, big enough to be
          the subject of the band rather than a watermark in the corner. It is the same mark
          the entry wears in the navigation, printed large — nothing invented, nothing
          borrowed, and the line at the foot still says plainly that this is a drawing. */}
      <SubjectMark
        subject={subject}
        size={640}
        className="pointer-events-none absolute -right-28 -top-40 opacity-[0.4]"
      />
      <SubjectMark
        subject={subject}
        size={320}
        className="pointer-events-none absolute -left-20 -bottom-32 opacity-[0.2]"
      />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 lg:p-10">
        <span className={`w-fit px-2 py-1 border border-[#141210] text-[10px] font-black font-mono uppercase tracking-widest ${isSolution ? 'bg-record-botanical text-record-paper' : 'bg-record-red text-record-paper'}`}>
          {isSolution ? 'Solution' : 'Crisis'}
        </span>
        {/* ── THE SUBJECT, SAID AT THE SIZE IT DESERVES ────────────────────────
            The word was set at eleven pixels in mono, the size of a label on a form, so the
            one thing the record knows for certain about this entry was the smallest thing on
            the page. It is the plate's title now, in the record's display face — the band
            reads as a printed plate with a subject, not as a gap waiting for a photograph. */}
        <div className="flex items-center gap-3">
          <SubjectMark subject={subject} size={44} className="shrink-0" />
          <span
            className="text-[24px] lg:text-[34px] font-black uppercase leading-none text-[#141210]"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
          >
            {subjectWord}
          </span>
        </div>
        {place && (
          <p className="font-mono text-[12px] font-black uppercase tracking-[0.14em] text-record-red">
            {place}
          </p>
        )}
        <p className="max-w-[52ch] font-mono text-[10px] uppercase leading-[1.6] tracking-[0.12em] text-[#5a5246]">
          No photograph given · drawn from the entry · {standing}
        </p>
      </div>
    </div>
  );
}