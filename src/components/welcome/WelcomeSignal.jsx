import React from 'react';
import { Link } from 'react-router-dom';
import useMorseSignal, { MORSE_GROUPS } from '@/hooks/useMorseSignal';

// ── THE SMALLEST SIGNAL ─────────────────────────────────────────────────────────
// Brian, 5 December: "Morse code make it coolasfuck". Then, an hour later, the honest
// verdict on what was built: "in UF51 page and not Morse coolasfuck for UF51 bro". He was
// right, and the fault was not the size of it. It was a bordered widget sitting between the
// opening and the ZAPP banner — a box interrupting the page's argument to say "look, a
// code". A page that stops to admire a flourish is not cool; it is showing off.
//
// So it is the last thing on the page now, where a sign-off belongs, and it is not a box.
// It is one line of dits and dahs at the full width of the column, in the record's signal
// red, at a size you can read from across a room — the mark spelled in the international
// code, which is the smallest possible thing that still means something. Pressed once to
// hear it, never on a loop. Then the page ends.
//
// The rules are the hook's own and are not decoration: pressed, never automatic; once,
// never a loop; and the marks light in time whether or not the device can make a tone, so
// a deaf reader and a hearing one are watching the same event.
export default function WelcomeSignal() {
  const { playing, lit, play } = useMorseSignal();

  return (
    <section className="pt-4">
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
        className="mt-3 flex flex-wrap items-baseline gap-x-4 font-mono font-black leading-none"
        style={{ fontSize: 'clamp(1.5rem, 9vw, 4.5rem)', letterSpacing: '0.04em' }}
      >
        {MORSE_GROUPS.map((group, i) => (
          <span
            key={i}
            style={{
              color: lit === i ? '#1a1612' : '#b3261e',
              transition: 'color 120ms linear',
            }}
          >
            {group}
          </span>
        ))}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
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
          No font, no account, no power beyond a switch — the last signal standing when
          everything else has gone.{' '}
          <Link to="/XEqualsX" className="underline decoration-[#b3261e]/40 underline-offset-2 hover:text-[#b3261e]">
            The same three letters open x = x.
          </Link>
        </p>
      </div>
    </section>
  );
}