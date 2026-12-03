import React from 'react';
import LanguageStatus from '@/components/climate/LanguageStatus';
import RecordDeskDoors from '@/components/climate/RecordDeskDoors';
import RecordPhoneDoors from '@/components/climate/RecordPhoneDoors';
import '@/components/climate/record-navigator.css';

export default function RecordImprint({ onOpenContents, contentsOpen }) {
  return (
    <div className="record-imprint flex flex-col pb-1 lg:pb-2">
      <RecordDeskDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <RecordPhoneDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <LanguageStatus />
    </div>
  );
}