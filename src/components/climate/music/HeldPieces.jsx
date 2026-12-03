import React, { useState } from 'react';
import COOLASFUCKTuningFork from '@/components/shared/COOLASFUCKTuningFork';

// ── THE KEY THE ROOM WAS HOLDING ON THE INSIDE ──────────────────────────────────
// Janine's condition, 9 November 2026: every piece is heard by a person first — no war
// symbols, nothing unkind, only what is positive. So the room asks for a piece to be
// standing as the record's theme, and only one piece can stand that way at a time.
//
// But the control that stands a piece lived inside the list of standing pieces, and that
// list is empty precisely while nothing stands. The room was locked with its own key on
// the inside: twenty masters waiting on the record, and no way for a keeper to hear one
// and let it through. This is that way, and it is the whole of what it does.
//
// A machine does not judge these and never should. A person presses play, listens against
// her test, and decides. Nothing here is scored, ranked or counted.

export default function HeldPieces({ tracks, onStand }) {
  const [picked, setPicked] = useState(tracks[0]?.id || null);
  const [standing, setStanding] = useState(false);
  const pickedTrack = tracks.find((t) => t.id === picked) || null;

  const stand = async () => {
    if (!pickedTrack || standing) return;
    setStanding(true);
    try {
      await onStand(pickedTrack);
    } finally {
      setStanding(false);
    }
  };

  return (
    <section className="mt-4 border-2 border-[#141210]/25 bg-[#efe7d6]">
      <div className="px-4 py-4">
        <p className="flex items-center gap-1.5 text-[10px] font-black font-mono uppercase tracking-[0.24em] text-[#5a5246]">
          <COOLASFUCKTuningFork size={12} tone="signal" /> A custodian&rsquo;s ear only
        </p>

        <p className="mt-2 text-[12px] font-mono leading-relaxed text-[#141210]">
          {tracks.length} {tracks.length === 1 ? 'piece is' : 'pieces are'} waiting to be heard.
          Press play, listen against the test, then stand the one that passes. Nothing is
          deleted from here, and nothing is judged by a machine.
        </p>

        {pickedTrack?.audio_url && (
          <audio
            key={pickedTrack.id}
            src={pickedTrack.audio_url}
            controls
            preload="none"
            className="mt-3 w-full"
          />
        )}

        <div className="mt-3 max-h-72 overflow-y-auto border border-[#141210]/15 bg-[#f4efe4]">
          {tracks.map((track) => {
            const on = track.id === picked;
            return (
              <button
                key={track.id}
                onClick={() => setPicked(track.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 min-h-[44px] text-left border-b border-[#141210]/10 last:border-b-0 transition-colors ${
                  on ? 'bg-[#141210] text-[#efe7d6]' : 'text-[#141210] active:bg-[#141210]/10'
                }`}
              >
                <span className="flex-1 min-w-0">
                  <span className="block text-[12px] font-black font-mono uppercase truncate">
                    {track.title}
                  </span>
                  <span className={`block text-[10px] font-mono truncate ${on ? 'text-[#efe7d6]/60' : 'text-[#5a5246]'}`}>
                    {track.artist_name}
                    {track.status === 'published' ? ' · published, not standing' : ''}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={stand}
          disabled={!pickedTrack || standing}
          className="mt-3 w-full px-3 py-3 min-h-[44px] border-2 border-[#141210] bg-[#141210] text-[10px] font-black font-mono uppercase tracking-widest text-[#efe7d6] disabled:opacity-50"
        >
          {standing ? 'Standing it…' : 'I have heard it · stand this piece'}
        </button>

        <p className="mt-3 text-[10px] font-mono leading-relaxed text-[#5a5246]">
          Standing a piece takes the last one down, so the room always holds one theme. The
          rest stay on the record, whole and untouched, until someone has heard them too.
        </p>
      </div>
    </section>
  );
}