import React, { useState } from 'react';
import CartoonCloseReading from '@/components/climate/cartoons/CartoonCloseReading';
import { Loader2 } from 'lucide-react';
import useGoalDrawings from '@/components/climate/cartoons/useGoalDrawings';
import GoalDrawing from '@/components/climate/cartoons/GoalDrawing';
import GoalEntries from '@/components/climate/cartoons/GoalEntries';

export default function GoalDrawings({ goal, visible = true }) {
  const wall = useGoalDrawings(goal, visible);
  const [reading, setReading] = useState(null);
  if (wall.fetchStatus === 'paused') return <p className="cartoon-goal-empty" role="status">Connect to open this goal. Saved drawings can still be read in <a href="#press-wall">Drawings</a>.</p>;
  if (wall.isPending) return <p role="status"><Loader2 size={18} className="inline animate-spin" /> Opening the drawings for this goal…</p>;
  if (wall.isError) return <div role="alert"><p>This goal’s drawings could not be opened.</p><button type="button" className="cartoon-goal-door-open" onClick={() => wall.refetch()}>Try again</button></div>;
  return <div className="promise-goal-drawings">
    {wall.drawings.length ? <>
      <p className="promise-note">The work, its maker and the reason for the connection. Every drawing opens full size.</p>
      <ul className="promise-readings">{wall.drawings.map((piece, index) => <GoalDrawing key={piece.id} piece={piece} goal={goal} onOpen={() => setReading(index)} />)}</ul>
    </> : <p className="cartoon-goal-empty">No published drawing is connected to this goal yet. You can offer one below.</p>}
    {/* ── AND WHAT THE RECORD HAS ON THIS GOAL ─────────────────────────────────
        The drawings answer entries, and the panel used to stop at the drawings. The
        entries are read back from the join a keeper already made, published only. */}
    <GoalEntries drawings={wall.drawings} />
    {wall.hasNextPage && <button type="button" className="cartoon-goal-door-open" disabled={wall.isFetchingNextPage} onClick={() => wall.fetchNextPage()}>{wall.isFetchingNextPage ? 'Opening more…' : 'More drawings for this goal'}</button>}
    {wall.isFetchNextPageError && <p role="alert">More drawings could not be opened. Use “More drawings for this goal” to try again.</p>}
    {reading !== null && <CartoonCloseReading cartoons={wall.drawings} index={reading} onTurn={setReading} onClose={() => setReading(null)} />}
  </div>;
}