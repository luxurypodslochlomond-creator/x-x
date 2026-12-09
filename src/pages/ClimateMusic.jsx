import React, { useState, useEffect, useCallback } from 'react';
import { base44 } from '@/api/base44Client';
import { createPageUrl } from '@/utils';
import { RefreshCw } from 'lucide-react';
import ClimateRecordShell from '@/components/climate/ClimateRecordShell';
import TrackPlate from '@/components/climate/music/TrackPlate';
import MusicDeck from '@/components/climate/music/MusicDeck';
import MusicFind from '@/components/climate/music/MusicFind';
import MusicTerms from '@/components/climate/music/MusicTerms';
import ThemeSignal from '@/components/climate/music/ThemeSignal';
import RoomWaiting from '@/components/climate/music/RoomWaiting';
import RoomAlive from '@/components/climate/music/RoomAlive';
import HeldPieces from '@/components/climate/music/HeldPieces';
import Transmission from '@/components/climate/Transmission';
import { givenStamp } from '@/components/climate/music/stamp';
import { clock } from '@/components/climate/music/audioSpec';
import '@/components/climate/music/living-room.css';

// ── THE RECORD'S MUSIC ──────────────────────────────────────────────────────────
// Music arrives here the same way a photograph or an entry does: someone gives it,
// and it is read at once. A track that is clean goes up the moment it is given — the
// artist should not be left waiting on a person to be able to hear what they just gave
// away — and only a flagged track waits for a keeper.
//
// Everything on this page is drawn from the record's own fields, so no track can be
// dressed better than another: the order is the order they were given, nothing is
// ranked, no play is counted, and no one pays for a place. The artist's name is on the
// track, on its card and on the page it plays from, and the master is served whole.
//
// The band at the foot of the record is the same band, not a copy of it — one
// component, drawn in both places.

// ── THE ROOM IS OPEN, AND ONLY WHAT A PERSON STOOD STANDS ────────────────────────
// Brian, 5 December: the music in this room is for Dillon's new record he is making, and
// not for the rest of the catalogue "at the moment". So the room carries what a person has
// actually stood here, and nothing else. The twenty older masters are still on the record,
// whole and untouched, as drafts — not deleted, not turned away, simply not up. Dillon's
// record is stood the same way, one piece at a time, and for now it is the only music here.
const MUSIC_HOLD = false;

// ── AND NO OLD CATALOGUE IN THE ROOM WHILE DILLON MAKES HIS ─────────────────────
// Brian, 6 December: "the sound has tunes on it bro, no tunes until Dillon gives us his".
// What he was meeting was not the shelf — the shelf is empty, because nothing is published
// — it was the custodian's own panel, which lists every master on the record so a person
// can hear one and let it through. Twenty old masters sitting in the room's own doorway.
// They are not deleted and not changed: they stay drafts, whole, exactly where they were.
// Only the panel comes off the room, so the room carries nothing at all until Dillon's
// first piece arrives. Put this back to true the day there is something to stand.
const CUSTODIAN_EAR = false;

export default function ClimateMusic() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  // ── A LINK CAN NAME ONE PIECE ────────────────────────────────────────────────
  // The seal page fingerprints one track's words, so its row should open that track and
  // not a room of twenty-one with the reader left to find it. ?track=<id> does exactly
  // that, and does nothing else: if the piece named is not standing (the record's music
  // is still held for a person to hear, so most are not), the room opens on whatever is
  // standing rather than on an empty plate. No play is counted, nothing is ranked.
  const [activeId, setActiveId] = useState(
    () => new URLSearchParams(window.location.search).get('track') || null
  );
  const [word, setWord] = useState('');
  const [kind, setKind] = useState('');
  const [kinds, setKinds] = useState([]);
  const [total, setTotal] = useState(0);
  const [themeTrack, setThemeTrack] = useState(null);
  // Everything on the record that is not already standing — read only for a keeper, so
  // the human check Janine asked for has somewhere to happen.
  const [held, setHeld] = useState([]);
  // A keeper alone decides which piece stands as the record's theme; nobody else ever sees the control.
  const [isAdmin, setIsAdmin] = useState(false);

  // A word finds a track by what the record actually holds — its title, the artist's
  // name, and the words either of them gave with it. Never by how many people played
  // it, because nothing here is counted. The asking happens on the record itself, not
  // on a copy of it kept in this browser, so a track given a minute ago is as findable
  // as one given last year.
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const query = { status: 'published' };
      // ── NOTHING GOES UP BECAUSE IT WAS GIVEN ──
      // A piece stands here when a person has stood it. So the room asks for published
      // pieces and only published pieces — which today means Dillon's new record, and
      // nothing else. The older masters stay drafts on the record, whole and untouched.
      // Turning this back on would narrow the room to the record's own theme alone.
      if (MUSIC_HOLD) query.theme = true;
      if (kind) query.kind = kind;
      const asked = word.trim();
      if (asked) {
        query.$or = [
          { title: { $regex: asked, $options: 'i' } },
          { artist_name: { $regex: asked, $options: 'i' } },
          { statement: { $regex: asked, $options: 'i' } },
          { lyric: { $regex: asked, $options: 'i' } },
          { tracklist: { $regex: asked, $options: 'i' } },
        ];
      }
      const { items } = await base44.entities.ClimateTrack.filter(query, { sort: '-created_date', limit: 50 });
      setTracks(items);
      setActiveId((current) => (current && items.some((t) => t.id === current) ? current : items[0]?.id || null));
      // The shelves offered are the kinds actually standing on the record — read off the
      // record itself, so no chip can ever promise a kind that has no music on it.
      if (!asked && !kind) {
        setKinds((prev) => (prev.length ? prev : [...new Set(items.map((t) => t.kind).filter(Boolean))]));
      }
    } finally {
      setLoading(false);
    }
  }, [word, kind]);

  // A word is not sent letter by letter: it waits a moment, then asks once.
  useEffect(() => {
    const id = setTimeout(load, word.trim() ? 300 : 0);
    return () => clearTimeout(id);
  }, [load, word]);

  useEffect(() => {
    base44.entities.ClimateTrack.count(MUSIC_HOLD ? { status: 'published', theme: true } : { status: 'published' }).then(setTotal);
  }, []);

  // ── HOW MUCH MUSIC THE RECORD IS ACTUALLY HOLDING ────────────────────────────
  // A count, never a list: nothing held is named before it stands. The empty plate needs
  // it, because a room holding twenty masters must not tell a musician the wall is empty.
  const [waiting, setWaiting] = useState(0);
  useEffect(() => {
    base44.entities.ClimateTrack.count({}).then(setWaiting).catch(() => setWaiting(0));
  }, []);

  // The theme is read off the record itself, never from a list kept here, so the day it is
  // given it is simply standing.
  useEffect(() => {
    base44.entities.ClimateTrack.filter({ status: 'published', theme: true }, { limit: 1 })
      .then((page) => setThemeTrack(page.items?.[0] || null))
      .catch(() => setThemeTrack(null));
  }, []);

  useEffect(() => {
    base44.auth.me().then((u) => setIsAdmin(u?.role === 'admin')).catch(() => setIsAdmin(false));
  }, []);

  const markTheme = async (track) => {
    if (!track) return;
    const already = themeTrack?.id === track.id;
    // A theme is a signal, not a prize: marking another piece takes it off the last.
    await base44.entities.ClimateTrack.updateMany({ theme: true }, { $set: { theme: false } });
    if (!already) await base44.entities.ClimateTrack.update(track.id, { theme: true });
    const page = await base44.entities.ClimateTrack.filter({ theme: true }, { limit: 1 });
    setThemeTrack(page.items?.[0] || null);
  };

  // ── THE PIECES THAT ARE WAITING, FOR A KEEPER ONLY ────────────────────────────
  // Read off the record itself rather than a copy kept here, so a piece given a minute
  // ago is in the list. Only a keeper is shown it, and only a keeper ever hears these.
  useEffect(() => {
    if (!isAdmin) return;
    base44.entities.ClimateTrack.filter({}, { sort: '-created_date', limit: 100 })
      .then((page) => setHeld((page.items || []).filter((t) => !(t.status === 'published' && t.theme))))
      .catch(() => setHeld([]));
  }, [isAdmin]);

  // Standing a piece is what lets it through: the check is a person hearing it, so this
  // is the only door, and it puts up the one that was heard.
  const standHeld = async (track) => {
    if (!track) return;
    await base44.entities.ClimateTrack.updateMany({ theme: true }, { $set: { theme: false } });
    await base44.entities.ClimateTrack.update(track.id, { theme: true, status: 'published' });
    const page = await base44.entities.ClimateTrack.filter({ theme: true }, { limit: 1 });
    setThemeTrack(page.items?.[0] || null);
    setHeld((prev) => prev.filter((t) => t.id !== track.id));
    load();
  };

  const active = tracks.find((t) => t.id === activeId) || null;

  // ── THE ROOM IS CALLED WHAT IT IS ─────────────────────────────────────────────
  // Brian, 3 December: "FORK is daft what's it bri". He was right, and the word was mine,
  // not his. A fork is a decision about a file; this is a room where music is put on for
  // people and nobody is charged at the door. It was the living room for two days, and
  // Brian, 5 December: "the living room sounds odd too bro" — he was right. The music room
  // was closer but explained itself instead of naming itself, and he felt that too.
  //
  // So it is THE SOUND, and the reasoning is the record's own: every other room here is one
  // plain word for the thing itself — the wire, the wall, the method, the roll, the ledger.
  // A sound is what is in the room, not a sign pointing at it. It also holds the future
  // without strain: a record, a set, a field recording, a child's first track all sit inside
  // "the sound" and none of them needs the name changed to make room for it.
  //
  // And the test every word on this record has to pass: would a person say it out loud in a
  // room without feeling daft? "Put the sound on" passes. That is the whole of the argument.
  //
  // The way in still says Music, because a cold reader has to be able to find it.
  return (
    <>
    <ClimateRecordShell
      painted
      wide
      className="living-room-page"
      eyebrow="The record's music"
      marker="Given to the record · never sold · no plays counted, no cut taken"
      title="THE SOUND"
      statement="Music put on for everybody. Free to hear, the master whole, the artist's name kept on it."
      returnTo={createPageUrl('TogetherChangeClimate')}
      returnLabel="Back to the record"
    >
      {/* ── THE ROOM ITSELF, BREATHING ──
          While nothing stands, the head of the page is the room's own quiet: dust turning
          in the light, drifting, and it stirs when a hand passes through it. It is not a
          player and never pretends to be music — the moment a master stands, the deck takes
          the head of the page and this steps aside. */}
      {!loading && tracks.length === 0 && !word.trim() && !kind && (
        <RoomAlive
          line={waiting > 0 ? `${waiting} masters are here, waiting to be heard.` : undefined}
        />
      )}

      {/* ── THE RECORD'S OWN SIGNAL, WHEN THERE IS ONE ──────────────────────────────
          Brian, 9 December: "why the sound not feel or look coolasfuck to me bri". He was
          standing in a room with no music in it, and the page was apologising three times
          before it said anything: the artwork, then a bordered box explaining that the
          record's theme did not exist yet, then a black plate explaining the room was
          empty. Three absences stacked read as a broken page, not a quiet room.
          So the theme box only stands when a theme actually stands. Nothing is lost —
          ThemeSignal still prints its plain "not yet" line the moment a theme is set and
          still being checked — and the room stops announcing what it has not got. */}
      {!active && themeTrack && <ThemeSignal track={themeTrack} />}

      {/* The sphere stands first, before anything asks for a word: you should be able to
          see and hear a piece, and feel whether it resonates, before you go looking. */}
      {active && (
        <div className="mb-4" id="music-deck">
          <MusicDeck key={active.id} track={active} />
        </div>
      )}

      {/* A field of one piece is not a shelf to search: while the theme is the only thing
          standing, asking a reader to look through it is furniture, not music. */}
      {tracks.length > 1 && (
        <MusicFind
          word={word}
          onWord={setWord}
          kind={kind}
          onKind={setKind}
          kinds={kinds}
          shown={tracks.length}
          total={total || tracks.length}
          loading={loading}
        />
      )}

      {/* Her rule, printed rather than assumed: music is heard by a person before it stands
          here, and the test is cultural — no war symbols, no unkind reference of any kind,
          only what is positive. Until a piece has passed that, it is held: nothing given is
          deleted, and only the record's own theme stands while the check is being made. */}
      {/* ── AND THE PROMISE IS NOT PRINTED A THIRD TIME ─────────────────────────────
          This line repeated the page's own marker word for word ("Given to the record ·
          never sold · no plays counted, no cut taken"), directly under a black plate that
          carried the same three promises, above a terms section that sets out all four
          again. On a phone that is the same sentence three times in one thumb-scroll,
          which is what a leaflet does, not a room.
          The promise is still on the page twice — the plate above and the terms below —
          and the marker still opens it. Nothing has been dropped but the echo. */}

      {loading ? (
        <div className="border-2 border-[#141210]/15 bg-[#efe7d6] px-4 py-10 text-center">
          <RefreshCw className="w-5 h-5 animate-spin text-[#5a5246] mx-auto mb-3" />
          <p className="text-[11px] font-mono text-[#5a5246]">Bringing the music through…</p>
        </div>
      ) : tracks.length === 0 ? (
        word.trim() || kind ? (
          <div className="border-2 border-[#141210]/15 bg-[#efe7d6] px-4 py-10 text-center">
            <p className="text-[12px] font-black font-mono uppercase text-[#141210]">Nothing on the record holds that</p>
            <p className="text-[11px] font-mono text-[#5a5246] mt-2 leading-relaxed">
              Try an artist&rsquo;s name, a word from a title, or the kind of piece it is.
            </p>
            <button
              onClick={() => { setWord(''); setKind(''); }}
              className="mt-4 px-4 min-h-[44px] border-2 border-[#141210] bg-[#efe7d6] text-[11px] font-black font-mono uppercase text-[#141210] active:bg-[#141210] active:text-[#efe7d6] transition-colors"
            >
              Show everything on the record
            </button>
          </div>
        ) : (
          /* ── THE ROOM WHEN NOTHING STANDS ──────────────────────────────────────
             It used to draw nothing here. Twenty masters sit on the record in draft
             and not one is standing, so a musician arriving at the room met a blank
             gap between the hold note and the terms — which reads as a broken page,
             not as a room waiting for the first piece. The plate says what the place
             promises before it has anything to play. */
          <>
            <RoomWaiting waiting={waiting} />
            {CUSTODIAN_EAR && isAdmin && held.length > 0 && <HeldPieces tracks={held} onStand={standHeld} />}
          </>
        )
      ) : (
        <>
          {/* ── THE SHELF ────────────────────────────────────────────────────────────
              Brian, 5 December: the room "feels flat… the visual doesn't feel coolasfuck".
              The shelf was the reason as much as anything: a bordered box of 12px mono rows,
              which is the shape of a file manager, not of a room with music in it.
              So it is a shelf of records now — a number, the title at a size you can read
              from across the room, the hand that made it, how long it runs, and one hairline
              between them. No box and no card, because nothing on this record is a card. */}
          {tracks.length > 1 && (
            <ol className="music-shelf">
              {tracks.map((track, index) => {
                const on = track.id === activeId;
                return (
                  <li key={track.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(track.id);
                        // The deck is the head of the page: choosing a track brings you back
                        // to it, so what you picked is the thing you are looking at.
                        document.getElementById('music-deck')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      aria-current={on ? 'true' : undefined}
                      className={`music-shelf-row${on ? ' is-on' : ''}`}
                    >
                      <span className="music-shelf-num">{String(index + 1).padStart(2, '0')}</span>
                      <span className="music-shelf-words">
                        <span className="music-shelf-title" translate="no">{track.title}</span>
                        <span className="music-shelf-by" translate="no">
                          {track.artist_name}
                          {givenStamp(track.created_date, 'short') ? ` · given ${givenStamp(track.created_date, 'short')}` : ''}
                        </span>
                      </span>
                      <span className="music-shelf-time">{track.seconds ? clock(track.seconds) : ''}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          )}

          <TrackPlate track={active} wordsInPlayer />

          {isAdmin && (
            <button
              onClick={() => markTheme(active)}
              className="mt-3 w-full px-3 py-3 min-h-[44px] border-2 border-[#141210]/30 text-[10px] font-black font-mono uppercase tracking-widest text-[#5a5246] active:bg-[#141210] active:text-[#efe7d6] transition-colors"
            >
              {themeTrack?.id === active?.id ? 'Standing as the theme · take it down' : 'Stand this piece as the record\u2019s theme'}
            </button>
          )}
        </>
      )}

      {/* The door for artists is closed at Janine's request, 9 November 2026: "it would be
          helpful to not distract by inviting music… it will take viewers away from the
          entries of solutions and crises." Nothing already given has been touched — the
          record's own theme still stands, and the terms below still say what the record
          promises about a master. Nothing new is invited. */}

      {/* The record's own terms, at the foot of the page: what it claims, and how any
          stranger can test each claim. Free is a condition here, not a price. */}
      <MusicTerms />
    </ClimateRecordShell>

    {/* The transmission stands here now, in the music room, where a reader has come on
        purpose to listen. It no longer crosses the record's front page, so nothing asks
        to be heard before the reading has started. Full width, under the page's column. */}
    <Transmission />
    </>
  );
}