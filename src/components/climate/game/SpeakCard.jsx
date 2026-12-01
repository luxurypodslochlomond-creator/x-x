import React from 'react';
import useCardSpeech from '@/components/climate/game/useCardSpeech';

// ── ONE BUTTON, TWO VOICES ──────────────────────────────────────────────────────
// The phone's voice if it has the tongue, the record's own voice if it does not, and the
// button says which one is working so a child is never left tapping something that looks
// broken. See useCardSpeech for why both are needed.
export default function SpeakCard({ contentRef }) {
  const { speaking, preparing, speak, stop, disabled, problem } = useCardSpeech(contentRef);

  const label = preparing ? 'Making the voice…' : speaking ? 'Stop' : 'Hear it';

  return (
    <div className="px-4 pb-1 pt-2">
      <button
        type="button"
        onClick={speaking || preparing ? stop : speak}
        disabled={disabled}
        aria-pressed={speaking}
        className="inline-flex min-h-11 items-center gap-2 border-2 border-record-ink/40 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-record-ink hover:bg-record-signal/40 disabled:opacity-40"
      >
        <svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true" fill="currentColor">
          {speaking || preparing
            ? <rect x="1" y="1" width="9" height="10" />
            : <path d="M1 1l9 5-9 5Z" />}
        </svg>
        <span>{label}</span>
      </button>
      {problem && <p role="status" className="mt-1 text-[12px] leading-relaxed text-record-muted">{problem}</p>}
    </div>
  );
}