import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { RECORD_COVER_SCREEN } from '@/components/climate/categoryImages';

export default function XEqualsXOpening() {
  return (
    <section className="principle-opening principle-section" aria-labelledby="why-this-record">
      <div className="principle-inner">
        <p className="principle-eyebrow">The principle behind The Commons</p>
        <div className="principle-opening-grid">
          <div className="principle-opening-words">
            <h1 id="why-this-record" className="principle-mark" translate="no" aria-label="x equals x">x=x</h1>
            <h2 className="principle-headline">No life is<br /><span>disposable.</span></h2>
            <p className="principle-opening-line">Not you. Not someone on the other side of a border. Not the living world. Not the people still to come.</p>
            <p className="principle-opening-definition"><strong>x=x is the principle.</strong> The Commons is the public climate record where we put it to work.</p>
            <div className="principle-opening-links">
              <a href="#collective">Why this matters <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
              <Link to="/TogetherChangeClimate">Open the record <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="principle-planet">
            <img src={RECORD_COVER_SCREEN} alt="The record’s painting of Earth, its atmosphere and the light above it" width="1600" height="901" decoding="async" fetchPriority="high" />
            <figcaption>One living world. No outside to send the damage.<small>Painting made for the record with BASE 1 (AI).</small></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}