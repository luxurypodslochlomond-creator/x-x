import React from 'react';
import useMorseSignal, { MORSE_GROUPS } from '@/hooks/useMorseSignal';

// ── THE SMALLEST SIGNAL, ON THE FRONT DOOR ───────────────────────────────────────
// Brian, 5 December: "Morse code make it coolasfuck". The code was already on the record,
// at the foot of x = x, where it has a reason: -..- -...- -..- is the mark spelled in the
// international code, and Morse is the last signal standing when everything else is gone —
// no font, no bandwidth, no power beyond a switch.
//
// It was not on the front door, which is where the argument actually starts. So it is a
// band now, above everything else the page offers: the three groups printed at a size you
// can read from across a room, in the record's signal red, and pressed to be heard once.
//
// The rules are the hook's own and are not decoration: pressed, never automatic; once,
// never on a loop; and the marks light in time whether or not the device can make a tone,
// so a deaf reader and a hearing one are watching the same event.
export default function WelcomeSignal() {
  const { playing, lit, play } = useMorseSignal();

  return (
    <section className="border-y-2 border-[#1a1612] py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#6b6258]">
          The smallest signal
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6258]">
          x = x &middot; international code
        </p>
      </div>

      <p
        translate="no"
        aria-label="x = x, in Morse code"
        className="mt-4 flex flex-wrap items-baseline gap-x-5 font-mono font-black leading-none text-[#b3261e]"
        style={{ fontSize: 'clamp(1.7rem, 9vw, 3.6rem)', letterSpacing: '0.14em' }}
      >
        {MORSE_GROUPS.map((group, i) => (
          <span
            key={i}
            className="transition-colors duration-150"
            style={{ color: lit === i ? '#1a1612' : undefined }}
          >
            {group}
          </span>
        ))}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="button"
          onClick={play}
          disabled={playing}
          aria-busy={playing}
          className="min-h-[44px] border-2 border-[#1a1612] px-5 font-mono text-[11px] font-black uppercase tracking-[0.18em] text-[#1a1612] transition-colors hover:bg-[#1a1612] hover:text-[#f4efe4] disabled:opacity-50"
        >
          {playing ? 'Sounding' : 'Hear it once'}
        </button>
        <p className="max-w-md font-mono text-[11px] leading-relaxed text-[#6b6258]">
          Three letters, nothing to install. No font, no account, no power beyond a switch —
          the last signal standing when everything else has gone.
        </p>
      </div>
    </section>
  );
}