import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

// ── THE WAY IN, WITH NOTHING IN FRONT OF IT ────────────────────────────────────
// "Make getting here not a problem" was the instruction, and the honest answer is that
// there is no form to fill in: one line to a custodian is the entire application. So the
// page says that plainly and puts the door for people already invited right underneath,
// rather than making everybody read three steps to discover there is nothing to sign.
export default function WitnessWayIn() {
  return (
    <section className="witness-way">
      <p className="witness-eyebrow">The way in — no form, no interview</p>
      <ol className="witness-steps">
        <li>
          <span>
            <strong>One line to a custodian:</strong> your name exactly as you want it signed,
            and the address you will sign in with.
          </span>
        </li>
        <li>
          <span>
            <strong>A custodian types both onto the list,</strong> and the record writes to you
            at that address with your way in. One custodian’s word is enough — a pair of eyes
            is not a set of keys.
          </span>
        </li>
        <li>
          <span>
            <strong>Then read the{' '}
            <Link to={createPageUrl('ClimateMethod')} className="font-bold underline decoration-2 underline-offset-4">
              method
            </Link>
            </strong>{' '}
            — it is the standard your notes will be held to. Put a line of your own on{' '}
            <Link to="/ClimateRoll" className="font-bold underline decoration-2 underline-offset-4">
              the roll
            </Link>{' '}
            whenever you like.
          </span>
        </li>
      </ol>
      <Link to="/CustodianRoom?tab=check" className="witness-door">
        Already invited? Open the witnesses’ room
      </Link>
      <p className="witness-way-note">
        If nobody has invited you yet, the one line above is the whole of the application.
        There is no waiting list behind it.
      </p>
    </section>
  );
}