import React from 'react';
import NewsDrawingPlate from '@/components/climate/wire/NewsDrawingPlate';
import NewsSourcePlate from '@/components/climate/wire/NewsSourcePlate';

export default function NewsPlate({ entry, to, photo, drawings = [], lead = false }) {
  if (photo?.src) return <NewsSourcePlate entry={entry} to={to} photo={photo} lead={lead} />;
  if (drawings[0]) return <NewsDrawingPlate drawing={drawings[0]} lead={lead} />;
  return null;
}