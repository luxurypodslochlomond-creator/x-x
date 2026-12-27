import React from 'react';
import { RR } from '@/components/roadrunner/roadrunnerBrand';
import { condensed, mono } from '@/components/roadrunner/roadrunnerUi';

// ── ONE ROOM FALLING DOWN MUST NOT TAKE THE YARD WITH IT ──────────────────────
// Brian, 27 December: "why some menu pages get this... this page horrible". He was looking
// at a black screen with a lightning bolt on it, and the honest answer was that the book had
// no wall around a room. Every page of the record sits inside a boundary; the book, which is
// the one product a man uses at a barrier with a customer waiting, had none. So any single
// fault anywhere in a room — a library touching the page, a bad record, a date that would not
// parse — unwound all the way to the root and replaced the entire product, sign and six doors
// included, with a dead black screen. The menu went with it, which is why it felt random: the
// page that broke did not matter, only that something had.
//
// This is the wall. The sign stays, the doors stay, the motor stays: only the room that failed
// is replaced, with one plain line and two ways out. It never pretends the page worked, and it
// never hides the reason — the real message is printed underneath in the machine's own hand,
// because a screen that only says "something went wrong" cannot be fixed by anybody.
//
// It is a class because this is the one thing React still requires a class for, and the state
// resets on its own when the address changes: the shell keys this room by path, so tapping
// another door opens a fresh room and this one is thrown away.
export default class RoomBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Kept in the console rather than swallowed: the message on the card is for the man
    // holding the phone, the stack is for whoever has to put it right.
    console.error('Roadrunner room failed:', error, info);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '26px 2px 40px' }}>
        <div style={{ fontFamily: mono, fontSize: 9.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8C5A1E' }}>
          this room did not open
        </div>

        <div style={{ fontFamily: condensed, fontSize: 24, fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.01em', color: RR.ink, marginTop: 10, maxWidth: '22ch' }}>
          The rest of the book is fine.
        </div>

        <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.65, color: 'rgba(18,19,15,0.72)', maxWidth: '42ch' }}>
          Nothing you wrote is lost — every ticket, job and date is still on this phone. Try
          the room again, or go back to the yard and open a different one.
        </p>

        <div style={{ marginTop: 14, padding: '9px 11px', border: `1px solid ${RR.hair}`, borderLeft: `3px solid ${RR.birdEmber}`, background: 'rgba(255,255,255,0.7)', fontFamily: mono, fontSize: 11, lineHeight: 1.5, color: RR.muted, wordBreak: 'break-word' }}>
          {String(error?.message || error || 'unknown fault')}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
          <button
            type="button"
            onClick={() => this.setState({ error: null })}
            style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '11px 16px', border: 'none', borderRadius: 3, background: RR.ink, color: RR.paper, cursor: 'pointer' }}
          >
            try it again
          </button>
          <button
            type="button"
            onClick={() => window.location.assign('/roadrunner')}
            style={{ fontFamily: mono, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '11px 16px', border: `1px solid ${RR.hair}`, borderRadius: 3, background: 'transparent', color: RR.ink, cursor: 'pointer' }}
          >
            the yard
          </button>
        </div>
      </div>
    );
  }
}