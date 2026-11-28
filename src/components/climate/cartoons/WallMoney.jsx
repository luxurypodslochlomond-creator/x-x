import React from 'react';
import { Link } from 'react-router-dom';

// ── PAID WORK, NOT CHARITY ─────────────────────────────────────────────────────
// Brian, 28 November: "make sure they don't feel like dobbers bro and us too". He is naming
// the one thing that spoils a support block: the moment a cartoonist reading it feels they are
// asking for a favour, and the moment the record feels like it is holding out a hat. So the
// words that framed this as support are gone. What is left is the plain arrangement — a drawing
// is commissioned, the price is the drawer's to name, the money is printed with the fee on the
// way — set as terms, because terms are what a person who works reads. The doors are the same
// doors; not one link was removed.
export default function WallMoney() {
  return <section className="wall-money" id="wall-money" aria-labelledby="wall-money-title">
    <p className="wall-support-kicker">Paid work, not charity</p>
    <h2 id="wall-money-title" className="comic-section-title">The drawing is the work. It gets paid.</h2>
    <p className="wall-money-lede"><strong>Free to read. Never free to make.</strong> Nobody on this wall is asking for a favour. A cartoonist quotes a price, the record finds the money, and the payment is printed in the open with the fee taken on the way. No bought influence, and no reuse without the rights holder’s permission.</p>
    <ul className="wall-money-terms">
      <li><strong>A drawing is commissioned, not donated.</strong> The price is the drawer’s to name — never ours to set, and never a favour returned.</li>
      <li><strong>If you draw, you are not asking. You are quoting.</strong> Money here buys work — a drawing, a show, a skill, custody of the archive — and each line says which.</li>
      <li><strong>Everyone is paid in the same open book.</strong> Every payment, every fee and every share still owed is printed where a stranger can check it.</li>
    </ul>
    {/* Francis, 28 November: cartoonists kept asking what a drawing is worth here and could
        not find the answer, because it sat behind a quiet link at the foot of sixteen
        drawings. The question a cartoonist arrives with is the first door now. */}
    <p className="wall-money-door"><Link to="/ClimateCartoons/Paid" className="wall-money-button">If you draw: what a drawing is worth</Link> <Link to="/ClimateLedger" className="wall-money-button">Who has been paid</Link> <Link to="/ClimateLedger#ledger-lines" className="wall-money-quiet">The money, in public</Link> <Link to="/ClimateCartoons/Answered" className="wall-money-quiet">Whose the idea is, whose the drawing</Link></p>
  </section>;
}