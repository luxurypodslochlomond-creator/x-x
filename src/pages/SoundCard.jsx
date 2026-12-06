import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import SoundCardHead from '@/components/climate/music/SoundCardHead';
import MasterProof from '@/components/climate/music/MasterProof';
import MusicSubmitForm from '@/components/climate/music/MusicSubmitForm';
import cardFor from '@/components/climate/music/soundCards';
import '@/components/climate/music/living-room.css';

// ── ONE ADDRESS, ONE MUSICIAN, ONE DOOR ─────────────────────────────────────────
// Brian, 6 December: a share card for Dillon Squire to put his record on the record, in a
// way nobody has seen, with no loss anywhere in it. The pieces all existed — the door that
// takes the master itself, the reader that opens the file and prints its own truth — and
// none of them had an address a person could send to a musician. This is that address.
//
// It is deliberately not in the navigation and not linked from the room: a card names the
// person it is for. Anyone who finds it can still give a piece, and nothing is lost by
// that, because the door was always going to be open to everybody.
export default function SoundCard() {
  const slug = window.location.pathname.split('/sound/')[1] || '';
  const card = cardFor(slug);

  if (!card) {
    return (
      <ClimateRecordShell
        painted
        eyebrow="The record's music"
        title="NO CARD AT THAT ADDRESS"
        statement="This address was not given to anyone. The room itself is open, and the door for music is on it."
        returnTo="/ClimateMusic"
        returnLabel="Open THE SOUND"
      >
        <Link
          to="/ClimateMusic"
          className="inline-block mt-2 px-4 py-3 min-h-[44px] border-2 border-[#141210] text-[11px] font-black font-mono uppercase text-[#141210]"
        >
          Go to the room
        </Link>
      </ClimateRecordShell>
    );
  }

  return (
    <ClimateRecordShell
      painted
      eyebrow="The record's music"
      marker="Given to the record · never sold · no plays counted, no cut taken"
      title="THE SOUND"
      statement="Music put on for everybody. Free to hear, the master whole, the artist's name kept on it."
      returnTo={createPageUrl('TogetherChangeClimate')}
      returnLabel="Back to the record"
    >
      <div className="space-y-6">
        <SoundCardHead card={card} />
        <MasterProof />

        <section>
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-[#b3261e] mb-1">
            The door
          </p>
          <p className="mb-4 text-[12px] leading-relaxed text-[#5a5246]">
            One piece or a whole set. No account, no signature, no exclusive. Choose the file
            and the record will tell you what it read before anything is sent.
          </p>
          <MusicSubmitForm />
        </section>

        <p className="pt-2 font-mono font-black tracking-[0.3em] text-[11px] text-[#b3261e]">x = x</p>
      </div>
    </ClimateRecordShell>
  );
}