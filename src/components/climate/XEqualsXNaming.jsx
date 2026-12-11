import React from 'react';
import { MarkRecord, MarkXEqualsX } from '@/components/climate/RecordFootMarks';
import { RoomMarkGroups } from '@/components/climate/RoomMarks';
import '@/components/climate/naming-words.css';

export default function XEqualsXNaming() {
  return (
    <section id="three-words" className="covenant-identity naming-words" aria-labelledby="three-words-heading">
      <header className="naming-heading">
        {/* The same drawing the record uses for a group of people, not the three-door mark
            borrowed from another room: one thing, one picture. */}
        <RoomMarkGroups size={26} />
        <h2 id="three-words-heading">We are the Commons.</h2>
      </header>
      <p className="naming-intro">People sharing knowledge, art and action for a living planet. Anyone can read, contribute or help check the work. You do not need to belong to an institution.</p>
      <div className="naming-record">
        <MarkRecord size={22} />
        <div>
          <h3>The Record is what we share.</h3>
          <p>Crises, solutions, actions, reporting, drawings and music. Open to read, not ownerless: contributors keep their rights and credits.</p>
        </div>
      </div>
      <div id="why-the-name" className="naming-meaning">
        <h3><MarkXEqualsX size={28} /> Equal dignity. Accountable claims.</h3>
        <p>No title, money or machine makes a claim true. Sources matter. Corrections stay visible.</p>
        <p>In mathematics, x=x is an identity. Equal dignity is our commitment, not something the equation proves.</p>
      </div>
    </section>
  );
}