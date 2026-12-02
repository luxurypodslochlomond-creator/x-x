import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import ShareCardButton from '@/components/climate/ShareCardButton';
import { handBySlug } from '@/components/climate/cartoons/hands';
import { buildHandShareCard, handCardEntry } from '@/components/climate/cartoons/handCard';
import { recordAddress } from '@/components/climate/recordAddress';
import '@/components/climate/cartoons/artist/hand-page.css';

// ── ONE HAND'S OWN ADDRESS ────────────────────────────────────────────────────
// /hand/mushi-mushi is a name a person can say out loud, print on a card, or paste into a
// WhatsApp group of cartoonists — which is where a room like this actually travels.
//
// The page holds only what the hand gave in their own words: their name, their country, the
// thing they said. Nothing is described for them, nothing is ranked, and there is no form to
// fill in. The one thing to do here is send their card on.
export default function ClimateCartoonHand() {
  const { slug } = useParams();
  const hand = handBySlug(slug);

  // A hand the room cannot name from their own words is a real not-found, not a blank page.
  useEffect(() => {
    if (hand) return undefined;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => { document.head.removeChild(meta); };
  }, [hand]);

  if (!hand) {
    return (
      <ClimateRecordShell
        compact
        eyebrow="The record · the cartoon room"
        returnTo="/ClimateCartoons"
        returnLabel="The wall"
        footer="A card is kept only for a hand the room can name from their own words."
      >
        <div className="hand-page">
          <h1 className="hand-head">No hand by that name</h1>
          <p className="hand-open-what">
            The room keeps a card only for the hands it can name from their own words.{' '}
            <Link to="/ClimateCartoons" style={{ color: 'rgb(var(--record-red))', textDecoration: 'underline' }}>
              The wall is this way
            </Link>.
          </p>
        </div>
      </ClimateRecordShell>
    );
  }

  const address = recordAddress(`/hand/${hand.slug}`);

  return (
    <ClimateRecordShell
      compact
      wide
      eyebrow="The record · the cartoon room"
      returnTo="/ClimateCartoons"
      returnLabel="The wall"
      footer="A hand's own name, their own country, their own sentence. Nothing here is sold, ranked, sponsored or signed up to."
    >
      <div className="hand-page">
        <h1 className="hand-head">{hand.name}</h1>
        <p className="hand-open-what">
          {hand.country}
          {hand.role ? ` · ${hand.role}` : ''}
        </p>

        {/* Their sentence, in quotation marks because it is theirs. */}
        <blockquote className="hand-open-what" style={{ textTransform: 'none', letterSpacing: 0, fontSize: '1.15rem', lineHeight: 1.5, borderLeft: '3px solid rgb(var(--record-red))', paddingLeft: '1rem' }}>
          {hand.words}
        </blockquote>

        {hand.note && <p className="hand-open-what">{hand.note}</p>}
        {hand.about && <p className="hand-open-what">{hand.about}</p>}
        {hand.link && (
          <p className="hand-open-what">
            <a href={hand.link} target="_blank" rel="noopener noreferrer" style={{ color: 'rgb(var(--record-red))', textDecoration: 'underline' }}>
              {hand.find}
            </a>
          </p>
        )}

        {/* The one door: their card, ready to send. */}
        <div className="hand-doors">
          <ShareCardButton
            compact
            instant
            entry={handCardEntry(hand)}
            build={buildHandShareCard}
            link={address}
            label="Send their card"
            includeMessage
            windowTitle="Share this hand"
            description={`${hand.name} · ${hand.country} · ${address}`}
          />
        </div>

        <section className="hand-section">
          <h2 className="hand-head">This address does not move.</h2>
          <p className="hand-open-what">{address}</p>
          <p className="hand-open-what">
            <Link to="/hands" style={{ color: 'rgb(var(--record-red))', textDecoration: 'underline' }}>
              Every hand in the room
            </Link>
          </p>
          <p className="hand-open-what">
            If you draw, send one in and it goes up on the wall under your own name.{' '}
            <Link to="/ClimateCartoons#cartoon-drawing-desk" style={{ color: 'rgb(var(--record-red))', textDecoration: 'underline' }}>
              Draw one
            </Link>.
          </p>
        </section>
      </div>
    </ClimateRecordShell>
  );
}