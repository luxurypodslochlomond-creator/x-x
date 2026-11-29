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
    {/* "It gets paid" was the one line on this block claiming money in the present tense,
        on a day when nothing has been paid to anybody. A cartoonist who has been promised
        payment for fourteen years reads that as the same promise again. "Should be paid for"
        is the demand, not the claim — and the sentence underneath says where it stands. */}
    <h2 id="wall-money-title" className="comic-section-title">The drawing is the work. It should be paid for.</h2>
    {/* The one line a terms list can never say, because a list has no mouth. It is short,
        it withholds the moral, and it is signed — so a cartoonist reading it is being
        spoken to by a person with something at stake, not assessed by an institution.
        Brian's to change: it is his sentence, set here in his words, not mine. */}
    <p className="wall-money-says">
      We built this so a cartoonist can name a price in the open, where anyone can check it. Nobody has been paid through it yet. Getting the money to the hands that drew these is the next thing, and it is the whole point — they deserve it and always did. Not a funder, not a middleman, not a charity: the arrangement, written down.
      <span>Brian Hughes · for all of us building it</span>
    </p>
    <p className="wall-money-lede"><strong>Free to read. Never free to make.</strong> Nobody on this wall is asking for a favour. A cartoonist quotes a price, the money reaches the hand that drew it, and the payment is printed in the open with the fee taken on the way. A commission goes straight to the hand that drew it, never through a middleman. No bought influence, and no reuse without the rights holder’s permission.</p>
    <ul className="wall-money-terms">
      <li><strong>A drawing is commissioned, not donated.</strong> The price is the drawer’s to name — never ours to set, and never a favour returned.</li>
      <li><strong>If you draw, you are not asking. You are quoting.</strong> Money here buys work — a drawing, a show, a skill, custody of the archive — and each line says which.</li>
      <li><strong>Everyone gets the same book.</strong> Every payment, every fee and every share still owed goes in the same open ledger, where a stranger can check it.</li>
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