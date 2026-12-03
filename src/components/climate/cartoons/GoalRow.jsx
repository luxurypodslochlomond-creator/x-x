import React, { useState } from 'react';
import { goalColour } from '@/components/climate/cartoons/goalColours';
import CartoonSendIn from '@/components/climate/cartoons/CartoonSendIn';
import GoalDrawings from '@/components/climate/cartoons/GoalDrawings';

export default function GoalRow({ goal, visible = true }) {
  const [offering, setOffering] = useState(false);
  return <li className="promise-goal"><section id={`goal-panel-${goal.n}`} aria-labelledby={`goal-title-${goal.n}`}>
    <header className="promise-goal-heading">
      <div><span className="promise-goal-number" style={{ borderLeftColor: goalColour(goal.n) }}>Goal {String(goal.n).padStart(2, '0')}</span><h3 id={`goal-title-${goal.n}`}>{goal.name}</h3></div>
      <div>
        <p className="cartoon-goal-label">In the UN’s own words</p>
        <p className="cartoon-goal-asks-text">{goal.asks}</p>
        <a className="cartoon-goal-link" href={goal.url} target="_blank" rel="noopener noreferrer">Goal {goal.n} · {goal.targets} targets · the UN’s own page ↗</a>
      </div>
    </header>
    <GoalDrawings goal={goal} visible={visible} />
    <div className="cartoon-goal-door">
      {offering ? <CartoonSendIn goal={goal.n} /> : <>
        <button type="button" className="cartoon-goal-door-open" onClick={() => setOffering(true)}>Offer a drawing for goal {goal.n} · {goal.name}</button>
        <p className="cartoon-goal-door-note">Your choice of goal stays with the drawing. A custodian checks it before publication.</p>
      </>}
    </div>
  </section></li>;
}