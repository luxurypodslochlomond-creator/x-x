import React from 'react';
import KindMark from '@/components/climate/game/KindMark';

// ── A DOOR YOU CAN ACTUALLY OPEN ────────────────────────────────────────────────
// The whole page used to be three flat buttons and a sentence. A door is not a button:
// it is a thing with a knob that swings away from you and shows you a dark room behind
// it. That one movement — a real leaf turning on its hinge — is the entire reason a
// child taps it a second time, so it is built here and nowhere else.
export default function DoorPlate({ door, open, quiet, onOpen }) {
  return (
    <div style={{ perspective: '900px' }}>
      <button
        type="button"
        onClick={onOpen}
        disabled={open}
        aria-label={`${door.word} — ${door.note}`}
        className={`relative block aspect-[3/5] w-full transition-opacity duration-300 ${quiet ? 'opacity-40' : 'opacity-100'} ${open ? 'cursor-default' : 'cursor-pointer'}`}
      >
        {/* The opening: what is behind the door once it has gone. */}
        <span aria-hidden="true" className="absolute inset-0 border-2 border-record-ink/60 bg-record-ink/85" />
        <span
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-record-ink/70 ${door.paint} transition-transform duration-500 ease-out`}
          style={{
            transformOrigin: 'left center',
            transform: open ? 'rotateY(-108deg)' : 'none',
            boxShadow: 'inset 0 0 0 5px rgba(244,239,228,0.16)',
          }}
        >
          <KindMark kind={door.kind} className="h-7 w-7 text-record-paper sm:h-9 sm:w-9" />
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-record-paper sm:text-[10px]">{door.word}</span>
          <span className="absolute right-2 top-1/2 h-1.5 w-1.5 rounded-full bg-record-paper" />
        </span>
      </button>
    </div>
  );
}