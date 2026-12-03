import React from 'react';
import WireMediaProvider from '@/components/climate/wire/WireMediaProvider';
import NewsEntryMedia from '@/components/climate/wire/NewsEntryMedia';
import '@/components/climate/wire/wire-sheet.css';

export default function NewsEntryImage({ entry, preview = false }) {
  return <WireMediaProvider entries={[entry]}><NewsEntryMedia entry={entry} preview={preview} /></WireMediaProvider>;
}