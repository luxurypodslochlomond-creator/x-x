import React, { useEffect, useState } from 'react';

// ── A CHILD WHO CANNOT READ THE CARD YET IS NOT LEFT BEHIND ─────────────────────
// "No one child left behind" is not a slogan you put in a pitch; it is one button. A child
// who is five, or who is still learning to read, or who reads with difficulty, cannot be
// handed a card and asked a question in words alone — and the answer is not an accessibility
// framework or a licence. It is the voice already inside every phone on earth.
//
// So the card reads itself out, in the device's own voice, in the device's own tongue, with
// nothing sent anywhere and nothing stored. No model, no account, no network. If a phone has
// no voice for it, the button is simply not there rather than broken.
const CAN_SPEAK = typeof window !== 'undefined' && 'speechSynthesis' in window;

export default function SpeakCard({ text }) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => { if (CAN_SPEAK) window.speechSynthesis.cancel(); }, []);

  if (!CAN_SPEAK || !text) return null;

  const speak = () => {
    window.speechSynthesis.cancel();
    const words = new SpeechSynthesisUtterance(text);
    words.rate = 0.92;
    words.onend = () => setSpeaking(false);
    words.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(words);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <button
      type="button"
      onClick={speaking ? stop : speak}
      className="mt-2 inline-flex min-h-11 items-center gap-2 border border-record-ink/30 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-record-ink hover:bg-record-signal/40"
    >
      <svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true" fill="currentColor">
        {speaking
          ? <rect x="1" y="1" width="9" height="10" />
          : <path d="M1 1l9 5-9 5Z" />}
      </svg>
      {speaking ? 'Stop' : 'Hear it'}
    </button>
  );
}