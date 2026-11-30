import React from 'react';
import { RoomMarkCrisis, RoomMarkSolution, RoomMarkAction, RoomMarkGroups } from '@/components/climate/RoomMarks';

const ROOMS = {
  crisis: { name: 'Crises', add: 'Add a crisis', Mark: RoomMarkCrisis },
  solution: { name: 'Solutions', add: 'Add a solution', Mark: RoomMarkSolution },
  action: { name: 'Actions', add: 'Add an action', Mark: RoomMarkAction },
  group: { name: 'Groups', add: 'Start a group', Mark: RoomMarkGroups },
};

export default function ContributionHeader({ kind, wire = false, title, step, total, onClose, returnLabel }) {
  const room = ROOMS[kind] || ROOMS.solution;
  const Mark = room.Mark;
  return (
    <header className="contribution-header">
      <div className="contribution-location">
        <span><b className="text-record-mark">x = x</b> · The Commons / {wire ? 'The Wire' : room.name}</span>
        <button type="button" onClick={onClose} className="contribution-return">{returnLabel || (wire ? 'Back to the Wire' : 'Back to the record')} <span aria-hidden="true">×</span></button>
      </div>
      <div className="contribution-heading">
        <span className="contribution-mark" aria-hidden="true"><Mark size={32} /></span>
        <div>
          <p className="contribution-room">{wire ? 'Add to the Wire' : room.add}{total ? ` · ${step} of ${total}` : ''}</p>
          <h2 id="contribution-title" tabIndex={-1}>{title}</h2>
        </div>
      </div>
      {total && <div className="contribution-progress" aria-hidden="true">{Array.from({ length: total }, (_, i) => <span key={i} data-complete={i < step} />)}</div>}
    </header>
  );
}