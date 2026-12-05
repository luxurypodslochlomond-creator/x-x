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

// ── THE MUSIC IS PUBLIC AGAIN ─────────────────────────────────────────────────────
// It was held at Janine's asking on 9 November: every piece heard by a person before it
// stood, against her test — no war symbols, nothing unkind, only what is positive. That
// check was made, and on 5 December she said the music should be public now. So it is:
// every published piece stands, and a keeper's own door (below) still lets a new one be
// heard and stood, or taken down, by a person rather than by a machine.
const MUSIC_HOLD = false;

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
      // ── HELD AT JANINE'S ASKING, 9 NOVEMBER 2026 ──
      // "Music needs to be checked for cultural sensitivity… no war symbols, no unkind
      // references of any kind, only positive." Until each piece has been heard by a
      // person against that test, only the record's own theme stands. Nothing is deleted:
      // every track given is still on the record, whole and untouched, waiting. Turn this
      // off (or set theme on the pieces that have passed) and they stand again.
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
  // people and nobody is charged at the door. So it is the living room — the one in a
  // house where the records are, where somebody puts a track on for everybody else.
  // It needs no explaining, which is the test every word on this record has to pass.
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
      title="THE MUSIC ROOM"
      statement="Music put on for everybody. Free to hear, the master whole, the artist's name kept on it."
      returnTo={createPageUrl('TogetherChangeClimate')}
      returnLabel="Back to the record"
    >
      {/* ── THE ROOM ITSELF, BREATHING ──
          While nothing stands, the head of the page is the room's own quiet: dust turning
          in the light, drifting, and it stirs when a hand passes through it. It is not a
          player and never pretends to be music — the moment a master stands, the deck takes
          the head of the page and this steps aside. */}
      {!loading && tracks.length === 0 && !word.trim() && !kind && <RoomAlive />}

      {/* The record's own signal, above the field — pressed to play, never played at anyone. */}
      {!active && <ThemeSignal track={themeTrack} />}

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
      {/* The room's promise, said once, in the record's own voice — the same three things
          the page's marker says at the top, because this is the whole of what it claims. */}
      <p className="mb-4 border-l-4 border-l-[#141210]/25 pl-3 text-[11px] font-mono leading-relaxed text-[#5a5246]">
        Free to hear · the master whole · the artist&rsquo;s name kept on it. Nothing is sold here and no play is counted.
      </p>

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
              {MUSIC_HOLD
                ? 'While the check is being made, only the record\u2019s theme stands here.'
                : 'Try an artist\u2019s name, a word from a title, or the kind of piece it is.'}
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
            {isAdmin && held.length > 0 && <HeldPieces tracks={held} onStand={standHeld} />}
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