import React from 'react';
import ActionCard from '@/components/climate/ActionCard';
import RecordSectionHeading from '@/components/climate/RecordSectionHeading';
import RecordStandfirst from '@/components/climate/RecordStandfirst';
import RecordRoomAdd from '@/components/climate/RecordRoomAdd';
import { RoomMarkAction } from '@/components/climate/RoomMarks';

// The way in stands at the head of the room, in the same line as the crises and the
// solutions carry — because until 30 November this room had no way in at all. A reader
// who came to the actions to add one found a list and nothing else, which is the same
// fault Janine hit in the other two rooms.
export default function RecordActionsSection({ actions, totalCount, copy, onAdd }) {
  return (
    <section data-record-kind="action" className="record-image-section px-4 lg:px-10 pt-9 pb-7 lg:pt-12 lg:pb-11">
      <RecordSectionHeading title={copy.actions} count={actions.length} tone="text-record-action" mark={RoomMarkAction} />
      <RecordStandfirst>{copy.actions_sub}</RecordStandfirst>
      {onAdd && (
        <RecordRoomAdd kind="action" label="Add an action" ink="text-record-action" onAdd={onAdd} />
      )}
      {actions.length > 0 ? (
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3">
          {actions.map(action => <ActionCard key={action.id} action={action} />)}
        </div>
      ) : (
        <p className="py-6 text-center font-mono text-[11px] text-record-muted">{totalCount === 0 ? copy.actions_empty : copy.empty}</p>
      )}
    </section>
  );
}