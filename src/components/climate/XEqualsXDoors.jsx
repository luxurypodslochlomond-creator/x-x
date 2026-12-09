import React from 'react';
import { Link } from 'react-router-dom';

// ── THE DOORS, DRAWN RATHER THAN TYPED ─────────────────────────────────────────
// Brian, 9 December: "don't link normal links bro, live clickable marks symbols bro so we
// feel like us."
//
// He is right, and it is the same fault the record's foot had before the marks were drawn:
// a list of underlined words reads like a menu in a leaflet, and this page is the one place
// the record says what it is. Everywhere else on the record a door is a drawing with a name
// under it — the masthead, the rooms, the wall — so the doors on this page are drawings too,
// in the same ink, with the same hairline between them and the same tap under the thumb.
//
// Nothing about where they go has changed. Only how they are shown.
export default function XEqualsXDoors({ doors, label }) {
  return (
    <nav className="covenant-mark-doors" aria-label={label}>
      <div className="covenant-mark-doors-grid">
        {doors.map(({ name, detail, to, Mark }) => (
          <Link to={to} key={`${to}-${name}`} className="covenant-mark-door">
            <Mark size={34} className="covenant-mark-door-art" />
            <strong>{name}</strong>
            {detail ? <span>{detail}</span> : null}
          </Link>
        ))}
      </div>
    </nav>
  );
}