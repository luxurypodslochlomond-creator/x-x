import React from 'react';
import RecordDeskDoors from '@/components/climate/RecordDeskDoors';
import RecordPhoneDoors from '@/components/climate/RecordPhoneDoors';
import '@/components/climate/record-navigator.css';

export default function RecordImprint({ onOpenContents, contentsOpen }) {
  return (
    <div className="record-imprint flex flex-col">
      <RecordDeskDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />
      <RecordPhoneDoors onOpenContents={onOpenContents} contentsOpen={contentsOpen} />

    </div>
  );
}