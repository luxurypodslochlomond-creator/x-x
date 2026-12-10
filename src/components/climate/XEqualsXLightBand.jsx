import React from 'react';
import '@/components/climate/x-equals-x-light.css';

// ── THE BAND THAT WAS MISSING ──────────────────────────────────────────────────
// Brian, 10 December: "the maths don't make sense bro, no physics haha bro… made in
// Scotland from photons bro… no photon left behind". He was right, and it was the
// deepest fault on the page. The law was argued with a percentage and then never
// shown anywhere in the world. A law that only exists in a formula is a slogan.
//
// So this is the world. Real wavelengths, real elements, a real equation written by
// a man in Edinburgh in 1865. Every number on this band can be looked up by the
// reader, which is the only reason it is allowed on the page at all.
//
// And the last paragraph refuses the thing it would be easiest to claim: none of
// this proves people are equal. Physics has no such constant. What it proves is
// smaller and harder — identity is not handed out — and that is enough to say that
// nobody gets to hand out a rank.

const MIN_NM = 380;
const MAX_NM = 750;
const at = (nm) => ((nm - MIN_NM) / (MAX_NM - MIN_NM)) * 100;

// Real absorption lines, in nanometres. Sodium's pair is 589.0 and 589.6 — too close
// to separate at any size this bar will ever be, so they are cut as one. Hydrogen's
// four visible lines are the Balmer series and are exactly where the eye finds them.
const LINES = [
  { nm: 410.2, element: 'hydrogen' },
  { nm: 434.0, element: 'hydrogen' },
  { nm: 486.1, element: 'hydrogen' },
  { nm: 589.3, element: 'sodium' },
  { nm: 656.3, element: 'hydrogen' },
];

export default function XEqualsXLightBand() {
  return (
    <section id="the-light" className="covenant-light" aria-labelledby="light-heading">
      <div className="covenant-light-inner">
        <p className="covenant-kicker covenant-light-kicker">
          The physics · made in Scotland, from photons
        </p>

        <h2 id="light-heading">
          A thing is what it is.<br />
          <span className="covenant-light-head-mark">That is how you find it.</span>
        </h2>

        <p className="covenant-light-lead">
          You have never touched a star. You know what it is made of anyway, because it
          sends you light, and the light says what made it.
        </p>
        <p className="covenant-light-prose">
          Every element gives off its own set of wavelengths and nothing else’s. Sodium gives
          589 nanometres — the yellow of a streetlamp. Hydrogen gives four lines you can see
          yourself through a cheap prism. Nobody assigned those numbers. They are what those
          atoms are.
        </p>

        <figure className="covenant-spectrum">
          <div className="covenant-spectrum-bar" aria-hidden="true">
            {LINES.map((line) => (
              <span
                key={line.nm}
                className="covenant-spectrum-line"
                data-element={line.element}
                style={{ left: `${at(line.nm)}%` }}
              />
            ))}
          </div>
          <div className="covenant-spectrum-scale" aria-hidden="true">
            <span>380</span>
            <span>500</span>
            <span>600</span>
            <span>750 nm</span>
          </div>
          <figcaption className="covenant-spectrum-caption">
            The visible spectrum. The dark cuts are where sodium and hydrogen absorb.
            <strong> Sodium sits at 589.</strong> The same yellow off a streetlamp, and off a
            star you will never reach.
          </figcaption>
          <ul className="covenant-spectrum-key">
            <li><span className="covenant-spectrum-dot" data-element="sodium" /> Sodium · 589.0 and 589.6 nm</li>
            <li><span className="covenant-spectrum-dot" data-element="hydrogen" /> Hydrogen · 656.3, 486.1, 434.0, 410.2 nm</li>
          </ul>
        </figure>

        <div className="covenant-light-plate">
          <p className="covenant-light-plate-label">The Scottish hand that made light readable</p>
          <p className="covenant-light-equation" translate="no">c = 1 / √(ε₀μ₀)</p>
          <p className="covenant-light-plate-note">
            James Clerk Maxwell, Edinburgh, 1865. Light is an electric and magnetic wave, and
            its speed falls out of two constants. He did not invent that speed. He wrote it
            down, and every telescope since has been using his sentence.
          </p>
        </div>

        <p className="covenant-light-prose">
          And no photon is left behind. A photon absorbed by a leaf is not destroyed — its
          energy goes into sugar. It changed hands, and the leaf is what it is because of it.
        </p>
        <p className="covenant-light-prose">
          That is the one promise this record can keep about itself in the same terms. Nothing
          we print is quietly dropped. A dead link stays printed as dead. A correction stays
          beside the thing it corrected.
        </p>

        <p className="covenant-light-limit">
          What this does not prove: it does not prove people are equal. Physics has no such
          constant, and borrowing its authority for that would be the exact bullshit this page
          is against. It proves something smaller and harder — identity is not handed out. A
          thing is what it is before anybody agrees. Which is why nobody gets to hand out a rank.
        </p>
      </div>
    </section>
  );
}