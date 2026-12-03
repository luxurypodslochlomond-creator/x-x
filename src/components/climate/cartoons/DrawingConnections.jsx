import React from 'react';
import { Link } from 'react-router-dom';
import { readingsFor, goalByNumber } from '@/components/climate/cartoons/cartoonGoals';
import { goalColour, goalNumberInk } from '@/components/climate/cartoons/goalColours';
import { recordSlug } from '@/components/climate/recordSlug';
import '@/components/climate/cartoons/drawing-connections.css';

// ── A GOAL WEARS ONE COLOUR IN THIS ROOM ───────────────────────────────────────
// The seventeen goals each have the colour the United Nations publishes for them, and the
// index further down the wall prints every one in it. A drawing's own connections did not:
// the number sat on bone paper behind the record's red rule, so goal 13 was green in the
// index and uncoloured on the drawing hanging above it. One goal, two colours, in one room —
// the kind of small disagreement a reader feels without being able to name.
// Brian named it on 3 December. The chip now takes the goal's own colour, and the ink that
// reads on that colour, exactly as the index does — so a colour means one goal wherever in
// the room it is met. A goal with no published colour keeps the bone chip rather than being
// given a colour it does not own.
const GoalNumber = ({ n }) => {
  const colour = goalColour(n);
  return <span
    className="drawing-goal-number"
    style={colour ? { background: colour, color: goalNumberInk(n), borderLeftColor: colour } : undefined}
  >
    <small>GOAL</small>{String(n).padStart(2, '0')}
  </span>;
};

export default function DrawingConnections({ cartoon, onNavigate }) {
  const offered = cartoon.goal ? goalByNumber(Number(cartoon.goal)) : null;
  const readings = readingsFor(cartoon.title).filter(goal => goal.n !== offered?.n);
  const named = cartoon.artist_name && !/not yet named/i.test(cartoon.artist_name);
  // ── ONE LINE, NOT FOUR ────────────────────────────────────────────────────────
  // This used to hand out /ClimateLedger?artist=…&work=…#offer-help, which arrived in an
  // inbox as four broken lines and could not be said out loud or typed from a printout.
  // The offer has a short door: /help/<the hand>, with the drawing after it when there is
  // one, and it opens exactly the same offer with the same two facts.
  const helpAddress = `/help/${recordSlug(cartoon.artist_name, 34)}${cartoon.title ? `/${recordSlug(cartoon.title, 34)}` : ''}`;
  return <nav className="drawing-connections" aria-label={`Follow the connections for ${cartoon.title || 'this drawing'}`}>
    {offered && <a className="drawing-goal-connection" href={`/ClimateCartoons#goal-button-${offered.n}`} onClick={onNavigate}><GoalNumber n={offered.n} /><span>{offered.name}<small>Sender’s choice</small></span></a>}
    {readings.map(goal => <a key={goal.n} className="drawing-goal-connection" href={`/ClimateCartoons#goal-button-${goal.n}`} onClick={onNavigate}><GoalNumber n={goal.n} /><span>{goal.name}<small>The record’s reading</small></span></a>)}
    {named && <Link className="drawing-support-connection" to={helpAddress} onClick={onNavigate}>Support this artist’s work · terms &amp; ledger</Link>}
  </nav>;
}