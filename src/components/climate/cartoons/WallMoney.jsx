import React from 'react';
import { Link } from 'react-router-dom';

// ── WHERE THIS STARTS ─────────────────────────────────────────────────────────
// Brian, 29 November, hours before the workshop: "im not feeling the paid work section bro
// money here buys work etc bro it sounds like we're a dick and dont like saying my name about
// in this section bro as its just the start of going cartoonists will get paid one day and
// we'd love to help them achieve that."
//
// Two things were wrong. The block was written as terms — a list of what money buys here —
// which is the voice of a body that has already paid people, on a wall where nobody has been
// paid yet. And it was signed with one man's name, which made a beginning look like a
// finished arrangement with an author.
//
// So the terms are gone. What is left is the plain position, in we: this is the start, nobody
// on this wall has been paid yet, and getting them paid is what we would love to help happen.
// The three lines underneath say what we are trying to do, not what has been done. No name is
// signed to it, because it is not one person's promise. Not one door was removed.
export default function WallMoney() {
  return <section className="wall-money" id="wall-money" aria-labelledby="wall-money-title">
    <p className="wall-support-kicker">Where this starts</p>
    <h2 id="wall-money-title" className="comic-section-title">The drawings are the work. They should be paid for.</h2>
    {/* The honest position, said plainly. It does not claim a payment, promise an amount or
        ask anybody for a favour — it says where things stand and what we want to happen. */}
    <p className="wall-money-says">
      This is the beginning, not the finished thing. Nobody on this wall has been paid yet. What we want is simple: a cartoonist says what the work costs, the money goes to them, and the payment is printed where anyone can check it. We would love to help get them paid — they have deserved it for a very long time.
    </p>
    <p className="wall-money-lede"><strong>Free to read. Never free to make.</strong> Nobody here is asking for a favour. A drawing takes hours, materials and skill, and having your name on it is a credit, not a payment — this record does not confuse the two.</p>
    <ul className="wall-money-terms">
      <li><strong>A drawing is work.</strong> What it costs is the drawer’s to say, never ours to set.</li>
      <li><strong>If you draw, you are not asking.</strong> You are telling us what the work costs, and that is a different thing.</li>
      <li><strong>Nothing hidden.</strong> When money moves it is printed with the fee taken on the way, so nobody has to take our word for it.</li>
    </ul>
    {/* Francis, 28 November: cartoonists kept asking what a drawing is worth here and could
        not find the answer, because it sat behind a quiet link at the foot of sixteen
        drawings. The question a cartoonist arrives with is the first door now. */}
    {/* The ledger was checked on 28 November before publishing: no lines in it yet, and the
        page says so in its own words rather than leaving a void. So the wall does not promise
        a haul it cannot show. It points at a page that prints its own count, zero included —
        which is the only version of this that survives a cartoonist clicking through and
        finding nothing, and it stays true the day the first line does go up. */}
    <p className="wall-money-ask">The ledger prints its own count, including when that count is zero. It is not a promise of money — it is a list of what moved, with the fee that was taken on the way.</p>
    <p className="wall-money-door"><Link to="/ClimateCartoons/Paid" className="wall-money-button">If you draw: what a drawing is worth</Link> <Link to="/ClimateLedger" className="wall-money-button">Who has been paid</Link> <Link to="/ClimateLedger#ledger-lines" className="wall-money-quiet">The money, in public</Link> <Link to="/ClimateCartoons/Answered" className="wall-money-quiet">Whose the idea is, whose the drawing</Link></p>
  </section>;
}