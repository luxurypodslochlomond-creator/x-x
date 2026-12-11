import React from 'react';
import { MarkDoors, MarkRecord, MarkXEqualsX } from '@/components/climate/RecordFootMarks';
import '@/components/climate/naming-words.css';

export default function XEqualsXNaming() {
  return (
    <section id="three-words" className="covenant-identity naming-words" aria-labelledby="three-words-heading">
      <header className="naming-heading">
        <MarkDoors size={38} />
        <h2 id="three-words-heading">We are the Commons.</h2>
      </header>
      <p className="naming-intro">People contributing evidence, art and practical responses to climate change. Anyone can read the record. Anyone can add to it. Nobody owns it.</p>
      <div className="naming-record">
        <MarkRecord size={34} />
        <div>
          <h3>The Record is our shared work.</h3>
          <p>Crises, solutions, actions and reporting, with their sources. Drawings and music, with the people who made them named. Corrections stay visible.</p>
        </div>
      </div>
      <div id="why-the-name" className="naming-meaning">
        <MarkXEqualsX size={36} />
        <h3>Equal standing. Accountable claims.</h3>
        <p>No one above anyone. Not the founder, a funder or the machine.</p>
        <p>In mathematics, x=x says a value equals itself. Here it is our mark for equal dignity, not a law of nature or proof of it.</p>
        <p><strong>People have equal worth. Claims still need evidence.</strong></p>
      </div>
    </section>
  );
}