import React from 'react';
import LanguageStatus from '@/components/climate/LanguageStatus';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordTongueDoor from '@/components/climate/RecordTongueDoor';
import RecordDeskDoors from '@/components/climate/RecordDeskDoors';
import RecordPhoneDoors from '@/components/climate/RecordPhoneDoors';
import '@/components/climate/record-navigator.css';

export default function RecordImprint({ onOpenContents, contentsOpen }) {
  return (
    <div className="record-imprint flex flex-col pb-1 lg:pb-2">
      <RecordDeskDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <RecordPhoneDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <LanguageStatus />
      {/* ── THE TWO THINGS A READER ADJUSTS ABOUT HOW THE RECORD SPEAKS ─────────────
          On a phone the tongue came down out of the yellow band (see RecordTimeBar): a
          drawn mouth at seventeen pixels with its name switched off was a smudge, and the
          band is too thin to hold the mark and the word. Here it has room to say which
          tongue it is, and it stands at the left edge with the reader's own size at the
          right — the record's voice on one side, the reader's eyes on the other, both as
          captions in the imprint rather than as widgets in the way. A desk keeps the tongue
          in the band and only the size here. */}
      <div className="mt-1 flex items-center justify-between gap-2 lg:justify-end">
        <div className="sm:hidden">
          <RecordTongueDoor size={15} inline />
        </div>
        <RecordTextSize />
      </div>
    </div>
  );
}