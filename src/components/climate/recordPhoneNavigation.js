import { MarkRecord } from '@/components/climate/RecordFootMarks';
import { RoomMarkCrisis, RoomMarkSolution, RoomMarkAction } from '@/components/climate/RoomMarks';

// Sections belong to Commons; the other destinations are ways of reading the record.
export const PHONE_SECTION_DOORS = [
  { to: '/TogetherChangeClimate?room=all', label: 'All entries', room: 'all', mark: MarkRecord },
  { to: '/TogetherChangeClimate?room=climate_crisis#record-room-climate_crisis', label: 'Crises', room: 'climate_crisis', mark: RoomMarkCrisis },
  { to: '/TogetherChangeClimate?room=solution#record-room-solution', label: 'Solutions', room: 'solution', mark: RoomMarkSolution },
  { to: '/TogetherChangeClimate?room=actions#record-room-actions', label: 'Actions', room: 'actions', mark: RoomMarkAction },
];

export const PHONE_MAIN_DOORS = [
  { to: '/ClimateWire', label: 'Wire' },
  { to: '/ClimateMap', label: 'Map' },
  { to: '/ClimateCartoons', label: 'Wall' },
  { to: '/ClimateSearch', label: 'BASE 1' },
];