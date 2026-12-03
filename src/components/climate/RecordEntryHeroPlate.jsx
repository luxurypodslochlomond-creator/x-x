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
  single_source: 'Single source',
  corroborated: 'Corroborated',
  official_record: 'Official record',
};

export default function RecordEntryHeroPlate({ entry, isSolution }) {
  const subject = entry?.category || 'other';
  const subjectWord = (entry?.category || 'other').replaceAll('_', ' ');
  const place = [entry?.country, entry?.region_rough].filter(Boolean).join(' · ');
  const standing = STANDING[entry?.verification] || 'Single source';

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* The subject's own hand, drawn twice: enormous as the ground, so the plate has a
          picture in it rather than a blank band, and again at reading size so the mark is
          legible as a mark. */}
      {/* Brian, 3 December: an entry with no photograph "sometimes looks odd when you get
          there". The marks were set so faint that the band read as an empty beige strip with
          a line of small type at the bottom. They are drawn darker now, so the plate is a
          picture the reader can see rather than a gap with a caption. */}
      <SubjectMark
        subject={subject}
        size={520}
        className="pointer-events-none absolute -right-24 -top-32 opacity-[0.18]"
      />
      <SubjectMark
        subject={subject}
        size={240}
        className="pointer-events-none absolute -left-14 -bottom-24 opacity-[0.12]"
      />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 lg:p-10">
        <span className={`w-fit px-2 py-1 border border-[#141210] text-[10px] font-black font-mono uppercase tracking-widest ${isSolution ? 'bg-record-botanical text-record-paper' : 'bg-record-red text-record-paper'}`}>
          {isSolution ? 'Solution' : 'Crisis'}
        </span>
        <div className="flex items-center gap-2">
          <SubjectMark subject={subject} size={40} className="shrink-0" />
          <span className="text-[11px] font-black font-mono uppercase tracking-widest text-[#141210]">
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