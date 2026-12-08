import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { entryAddress } from '@/components/climate/recordSlug';
import { cartoonSlug } from '@/components/climate/cartoons/cartoonSlug';

// ── WHAT IS ACTUALLY HAPPENING, RIGHT NOW, ON THE RECORD ───────────────────────
// Brian, 8 December: "ZAPP could be coolasfuck connected to real raw issues but also
// solutions actions and education… needs to be connected bri, not feel not thought about,
// photonic level connection… like cartoons kids get coolasfuck but not guiders… just need
// connected for the right reasons and not look bullshit."
//
// He is right, and the six builds beside this were the fault he was describing: written by
// hand, good, and not one of them connected to anything. The band above them even said
// "every one of these is a real thing happening now", which was a sentence the record had
// not earned — the bees and the ocean plastic were true in general and tied to no entry.
//
// So this is the connection, in its smallest honest form: the record's own published
// crises, solutions and actions, read live, the moment a child opens ZAPP. Not a curriculum
// and not a topic chosen for them — three real things, in the record's own words, with the
// place they are happening and the door to go and read them.
//
// Nothing is invented and nothing is written down for children. If a door has nothing
// published behind it, that card is simply not there; if there is nothing at all, this band
// does not appear rather than showing a friendly placeholder.

function placeOf(entry) {
  return [entry.region_rough, entry.country].filter(Boolean).join(', ');
}

function lineOf(entry) {
  return String(entry.summary || entry.description || entry.details || entry.for_line || entry.title || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 110);
}

// ── A BUILD ABOUT A REAL THING ────────────────────────────────────────────────
// The three rules ZAPP already keeps, said here because a real entry's own words travel
// into the prompt with them: a game first, nothing frightening, nothing losable, the true
// thing as the reward, and one move a child can make today. A crisis can be grim — that is
// what a crisis is — so the instruction is explicit that the frightening part is never the
// picture: the repair and the people doing it are.
function buildIdea(entry, door) {
  const truth = String(entry.summary || entry.description || entry.details || entry.for_line || entry.title || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 170);
  const place = placeOf(entry);
  const subject = entry.title || (entry.artist_name ? `a drawing by ${entry.artist_name}` : 'this');
  return `Build a game about a real thing on the record right now${place ? ` in ${place}` : ''}: "${subject}". The true thing it shows: ${truth} Make it a game first — something to do with your hands, nothing to lose, no timer, and never show anything frightening or any animal hurt: show the repair and the people doing it. Put the true thing on a card at the end, and one thing a child can do today. Never lecture and never scold. Door: ${door.word.toLowerCase()}.`;
}

export default function ZappRealThings({ onSubmit }) {
  const [things, setThings] = useState([]);

  useEffect(() => {
    let alive = true;
    const doors = [
      { word: 'Crisis', note: 'what is happening', colour: '#b3261e', entity: 'ClimateSolution', query: { entry_type: 'climate_crisis', status: 'published' } },
      { word: 'Action', note: 'what a person does', colour: '#2563eb', entity: 'ClimateAction', query: { status: 'published' } },
      { word: 'Solution', note: 'what works, and can be copied', colour: '#16a34a', entity: 'ClimateSolution', query: { entry_type: 'solution', status: 'published' } },
      // And the wall. Brian, 8 December: "like cartoons kids get coolasfuck" — a drawing
      // given to the record by a real hand is the one thing on it a child already trusts,
      // so the drawing is a door too: build the world of it, then go and see who drew it.
      { word: 'Drawn', note: 'by a real hand', colour: '#7c3aed', entity: 'ClimateCartoon', query: { status: 'published' } },
    ];
    // allSettled, not all: one door failing must not empty the other two. A child opening
    // ZAPP gets whatever the record honestly has, and nothing at all if it has nothing —
    // never a made-up card to fill the gap.
    Promise.allSettled(
      doors.map(async (door) => {
        const page = await base44.entities[door.entity].filter(door.query, { sort: '-created_date', limit: 4 });
        const entry = (page?.items || []).find((r) => (r.title || r.artist_name) && (r.summary || r.description || r.details || r.for_line || r.title));
        return entry ? { door, entry } : null;
      })
    )
      .then((rows) => {
        if (!alive) return;
        setThings(rows.filter((r) => r.status === 'fulfilled' && r.value).map((r) => r.value));
      })
      .catch(() => { if (alive) setThings([]); });
    return () => { alive = false; };
  }, []);

  if (!things.length) return null;

  return (
    <div className="w-full mb-5">
      <div className="flex items-baseline justify-between gap-4 flex-wrap mb-2">
        <p className="text-[#f4efe4]/80 text-sm font-black tracking-widest uppercase">happening right now</p>
        <p className="text-[#e2602a]/70 text-[10px] font-mono uppercase tracking-widest">read live from the record</p>
      </div>

      <div className="flex flex-col gap-2">
        {things.map(({ door, entry }) => (
          <div
            key={entry.id}
            style={{
              background: 'rgba(244,239,228,0.04)',
              border: '1px solid rgba(244,239,228,0.1)',
              borderLeft: '3px solid ' + door.colour,
              borderRadius: 10,
              padding: '11px 12px',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono uppercase" style={{ fontSize: 8, letterSpacing: '0.16em', color: door.colour }}>
                {door.word} · {door.note}
              </span>
              <Link to={door.entity === 'ClimateCartoon' ? `/w/${cartoonSlug(entry)}` : entryAddress(entry)} className="font-mono uppercase shrink-0" style={{ fontSize: 9, letterSpacing: '0.12em', color: 'rgba(226,96,42,0.85)' }}>
                read it →
              </Link>
            </div>
            <button type="button" onClick={() => onSubmit(buildIdea(entry, door))} className="block w-full text-left mt-1">
              <span className="block font-black leading-tight" style={{ fontSize: 13, color: '#f4efe4' }}>{entry.title || (entry.artist_name ? `A drawing by ${entry.artist_name}` : 'On the wall')}</span>
              <span className="block mt-1 leading-snug" style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.4)' }}>{lineOf(entry)}</span>
              <span className="inline-block mt-2 font-mono uppercase" style={{ fontSize: 9, letterSpacing: '0.14em', color: door.colour }}>
                build it →
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}