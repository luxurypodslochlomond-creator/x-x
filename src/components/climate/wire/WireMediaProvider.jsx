import React, { createContext, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { wireDrawingPairings } from '@/components/climate/wire/wireDrawingPairings';

const EMPTY = [];
const WireMedia = createContext({});
export const useWireDrawings = (entryId) => useContext(WireMedia)[entryId] || EMPTY;

export default function WireMediaProvider({ entries, children }) {
  const entryIds = entries.map(entry => entry.id).sort();
  const pairedIds = entryIds.map(id => wireDrawingPairings[id]?.drawingId).filter(Boolean);
  const { data } = useQuery({
    queryKey: ['wire-drawings', entryIds.join('|')],
    queryFn: () => base44.entities.ClimateCartoon.filter({
      status: 'published',
      $or: [{ crisis_id: { $in: entryIds } }, ...(pairedIds.length ? [{ id: { $in: pairedIds } }] : [])],
    }, { sort: '-created_date', limit: 100 }),
    enabled: entryIds.length > 0,
    staleTime: 60000,
    throwOnError: true,
  });
  const drawings = data?.items || EMPTY;
  const byEntry = Object.fromEntries(entries.map(entry => {
    const filed = drawings.filter(drawing => drawing.crisis_id === entry.id && drawing.image_url);
    if (filed.length) return [entry.id, filed];
    const pairing = wireDrawingPairings[entry.id];
    const related = pairing && drawings.find(drawing => drawing.id === pairing.drawingId && drawing.image_url);
    return [entry.id, related ? [{ ...related, wirePairing: pairing }] : EMPTY];
  }));
  return <WireMedia.Provider value={byEntry}>{children}</WireMedia.Provider>;
}