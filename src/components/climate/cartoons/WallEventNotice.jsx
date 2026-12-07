import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Maximize2, FileText, PenLine } from 'lucide-react';
import ShareCardButton from '@/components/climate/ShareCardButton';
import WallCoverViewer from '@/components/climate/cartoons/WallCoverViewer';
import WallPosterTitle from '@/components/climate/cartoons/WallPosterTitle';
import CaibLockup from '@/components/climate/cartoons/plain/CaibLockup';
import { CARTOON_EVENT, CARTOON_COVER } from '@/components/climate/cartoons/cartoonEvent';
import { buildWorkshopCard, WORKSHOP_CARD } from '@/components/climate/cartoons/workshopCard';
import { recordAddress } from '@/components/climate/recordAddress';

// ── THE INVITATION, SET AS A PLATE RATHER THAN A CARD ─────────────────────────
// It was a six-rem thumbnail in a cream box with a column of small grey lines beside it:
// a listing, not an invitation, and the cover — a real drawing by the man who edits the
// book — was the smallest thing in the room.
//
// So the cover is printed at the width a print deserves, the words are set as the record
// sets its own bands (red caps, a rule, then the name), and the one thing a person does
// with this — send it on — is a single line rather than a row of buttons. Nothing was
// added that the room could not already prove: the hour, the host, the place, the credit.
export default function WallEventNotice() {
  const [looking, setLooking] = useState(false);

  return <aside className="wall-event-notice" aria-label="The biennial and Janine’s climate hour">
    <div className="wall-event-plate">
      <button type="button" className="wall-event-cover" onClick={() => setLooking(true)} aria-label="Open the catalogue cover full size">
        <img src={CARTOON_COVER} alt="CartoonAFRICA’s catalogue cover, drawn by Francis Umendu Odupute" decoding="async" />
        <span className="wall-art-mark" aria-hidden="true"><Maximize2 size={19} /></span>
      </button>
      <p className="wall-event-credit">{CARTOON_EVENT.coverArt}</p>
    </div>

    <div className="wall-event-band">
      <p className="wall-event-kicker">CartoonAFRICA · National Museum, Benin City · {CARTOON_EVENT.when}</p>
      <WallPosterTitle />
      <p className="wall-event-host">Online workshop led by Janine Selendy · Horizon International, Yale</p>
      {/* ── THE HOUR HAS BEEN HELD, AND THE PLATE SAYS SO FIRST ──────────────────
          Brian, 7 December: the event has passed, and a wall still inviting people into a room
          that closed on the 29th reads as a page that has not noticed. So the plate leads with
          the fact instead of burying it — the hour was held — and hands straight on to the part
          that is still open, still free and still worth sending on: what it produced. */}
      <p className="wall-event-when">Held · Sunday 29 November · 2pm UK · 9am EST · 3pm West Africa</p>
      <p className="wall-event-note wall-event-held">The hour was held. What it produced is on this wall: every drawing with the name of the hand that made it, free to read, no account.</p>

      <div className="wall-event-actions">
        <ShareCardButton iconOnly entry={WORKSHOP_CARD} build={buildWorkshopCard} label="Share the hour" includeMessage windowTitle="Workshop invitation" link={recordAddress('/ClimateWorkshop')} description={CARTOON_EVENT.shareLine} alt={`The CartoonAFRICA workshop invitation. ${CARTOON_EVENT.coverArt}.`} />
        <Link to="/ClimateCartoons/Share"><FileText size={13} aria-hidden="true" /> Invitation text</Link>
        <Link to="/ClimateCartoons/Paid"><PenLine size={13} aria-hidden="true" /> If you draw: what a drawing is worth</Link>
      </div>

      {/* ── A DOOR THAT HAS CLOSED IS NOT A DOOR ────────────────────────────────
          This block used to print the Zoom address, the meeting ID and the passcode, so a
          stranger could walk in. That was right on the 28th and it is wrong now: the hour has
          been held, and a passcode left standing on a public page is a loose end rather than a
          welcome. Nothing is deleted from the record of what happened — the details simply stop
          being printed at a door nobody can open. */}
      <details className="wall-event-join">
        <summary>The hour, as it was</summary>
        <p className="wall-event-note"><Link to="/ClimateWorkshop#workshop-agenda">Janine’s agenda</Link> · as it was set down, printed before the fact.</p>
        <p className="wall-event-note">The hour was held on Sunday 29 November 2026. Its joining details are no longer printed here: a door that has closed is not a door.</p>
        <p className="wall-event-note">What outlived the hour is this wall, and the <Link to="/ClimateWorkshop">page that set the hour down</Link>.</p>
      </details>
    </div>

    <CaibLockup showDoor onWall />
    {looking && <WallCoverViewer onClose={() => setLooking(false)} />}
  </aside>;
}