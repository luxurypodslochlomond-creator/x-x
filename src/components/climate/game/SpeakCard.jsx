import React from 'react';
import useCardSpeech from '@/components/climate/game/useCardSpeech';

export default function SpeakCard({ contentRef }) {
  const { speaking, speak, stop, disabled, problem } = useCardSpeech(contentRef);

  return (
    <div>
      <button
        type="button"
        onClick={speaking ? stop : speak}
        disabled={disabled}
        aria-pressed={speaking}
        className="mt-2 inline-flex min-h-11 items-center gap-2 border border-record-ink/30 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-record-ink hover:bg-record-signal/40 disabled:cursor-wait disabled:opacity-50"
      >
        <svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true" fill="currentColor">
          {speaking
            ? <rect x="1" y="1" width="9" height="10" />
            : <path d="M1 1l9 5-9 5Z" />}
        </svg>
        <span>{speaking ? 'Stop' : 'Hear it'}</span>
      </button>
      {problem && <p role="status" className="mt-1 text-[12px] leading-relaxed text-record-muted">{problem}</p>}
    </div>
  );
}