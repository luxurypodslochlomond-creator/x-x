import React from 'react';
import LanguageStatus from '@/components/climate/LanguageStatus';
import RecordTextSize from '@/components/climate/RecordTextSize';
import RecordDeskDoors from '@/components/climate/RecordDeskDoors';
import RecordPhoneDoors from '@/components/climate/RecordPhoneDoors';
import '@/components/climate/record-navigator.css';

export default function RecordImprint({ onOpenContents, contentsOpen }) {
  return (
    <div className="record-imprint flex flex-col pb-1 lg:pb-2">
      <RecordDeskDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <RecordPhoneDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <LanguageStatus />
      {/* Beside the record's name line on every page that is read: the reader's own size. */}
      <div className="mt-1 flex items-center justify-end gap-2">
        <RecordTextSize />
      </div>
    </div>
  );
}